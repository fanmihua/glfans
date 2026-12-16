import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import mysql from "mysql2/promise";
import { createApp } from "../app.js";
import { createMysqlPool, MysqlCommunityStore } from "../mysql-store.js";
import { migrateGlfansDatabase } from "../../scripts/migrate-glfans-db.mjs";
import { ratingWindow, summarizeRatings } from "../archive-ratings.js";

test("ratings use the current release and fail closed on missing or malformed metadata", async t => {
  const dir = await mkdtemp(join(tmpdir(), "rating-calendar-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const read = () => ratingWindow("test", join(dir, "subscription.json"));
  await assert.rejects(read(), { status: 503 });
  const write = time => writeFile(join(dir, "rating-windows.json"), JSON.stringify({ version: 1, openings: { test: time } }));
  await write("invalid");
  await assert.rejects(read(), { status: 503 });
  await write(null);
  assert.deepEqual(await read(), { eligible: false, opensAt: null });
  await write(new Date(0).toISOString());
  assert.ok((await read()).eligible);
  assert.equal(summarizeRatings([{ stars: 1, votes: 1 }, { stars: 5, votes: 5 }]).average, 8.7);
});

test("MySQL archive votes require a premiere and a session, deduplicate, open at five and survive pruning", {
  skip: !process.env.GLFANS_TEST_DB_PORT && "Set GLFANS_TEST_DB_PORT to an isolated MySQL instance",
}, async t => {
  const database = "glfans_ratings_test_" + randomUUID().replaceAll("-", "");
  const db = {
    host: "127.0.0.1", port: Number(process.env.GLFANS_TEST_DB_PORT),
    user: process.env.GLFANS_TEST_DB_USER || "root", password: process.env.GLFANS_TEST_DB_PASSWORD || "",
    database, connectionLimit: 8,
  };
  const env = { GLFANS_DB_HOST: db.host, GLFANS_DB_PORT: String(db.port), GLFANS_DB_USER: db.user,
    GLFANS_DB_PASSWORD: db.password, GLFANS_DB_NAME: database };
  const dir = await mkdtemp(join(tmpdir(), "archive-rating-"));
  const past = new Date(0).toISOString();
  const future = new Date(Date.now() + 86400000).toISOString();
  await writeFile(join(dir, "rating-windows.json"), JSON.stringify({ version: 1, openings: { show: past, other: past, next: future } }));
  await migrateGlfansDatabase(env);
  const pool = createMysqlPool(db);
  const store = new MysqlCommunityStore(pool);
  const server = createServer(createApp({ store, config: {
    securitySecret: randomUUID(), allowedOrigins: new Set(), sessionCookieName: "glfans_session",
    cookieSecure: false, visitorSessionSeconds: 3600, adminSessionSeconds: 1800,
    calendarSubscriptionPath: join(dir, "subscription.json"),
  } }));
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await store.close();
    await rm(dir, { recursive: true, force: true });
    const cleanup = await mysql.createConnection({ host: db.host, port: db.port, user: db.user, password: db.password });
    try { await cleanup.query("DROP DATABASE " + database); } finally { await cleanup.end(); }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const headers = { origin: base, "content-type": "application/json" };
  async function visitor() {
    const res = await fetch(base + "/api/session", { method: "POST", headers, body: "{}" });
    return { ...headers, cookie: res.headers.get("set-cookie").split(";", 1)[0], "x-csrf-token": (await res.json()).data.csrfToken };
  }
  async function request(headers = {}, method = "GET", stars, id = "show") {
    const res = await fetch(base + "/api/archive/" + id + "/rating", {
      method, headers, body: method === "PUT" ? JSON.stringify({ stars }) : undefined,
    });
    return { status: res.status, ...await res.json() };
  }
  const empty = { eligible: true, opensAt: past, count: 0, average: null, distribution: null, mine: null };
  assert.deepEqual((await request()).data, empty);
  const first = await visitor();
  assert.equal((await request(headers, "PUT", 3)).status, 401);
  assert.equal((await request({ ...first, "x-csrf-token": "bad" }, "PUT", 2)).status, 403);
  assert.equal((await request({ ...first, origin: "https://example.org" }, "DELETE")).status, 403);
  assert.equal((await request(first, "GET", null, "missing")).status, 404);
  assert.equal((await request(first, "PUT", 5, "missing")).status, 404);
  assert.deepEqual((await request(first, "GET", null, "next")).data, { eligible: false, opensAt: future });
  assert.equal((await request(first, "PUT", 5, "next")).status, 409);
  for (const value of [0, 6, 1.5, "3", true, null, undefined]) {
    assert.equal((await request(first, "PUT", value)).status, 400);
  }
  for (const result of await Promise.all(Array.from({ length: 8 }, () => request(first, "PUT", 5)))) {
    assert.deepEqual(result.data, { ...empty, mine: 5, count: 1 });
  }
  for (const stars of [5, 4, 4]) await request(await visitor(), "PUT", stars);
  assert.deepEqual((await request(first)).data, { ...empty, mine: 5, count: 4 });
  const fifth = await visitor();
  const published = { ...empty, average: 8.4, count: 5, distribution: [0, 0, 1, 2, 2] };
  assert.deepEqual((await request(fifth, "PUT", 3)).data, { ...published, mine: 3 });
  assert.deepEqual((await request()).data, published);
  assert.deepEqual((await request(first, "GET", null, "other")).data, empty);
  assert.deepEqual((await request(fifth, "PUT", 1)).data, { ...published, mine: 1, average: 7.6, distribution: [1, 0, 0, 2, 2] });
  for (let i = 0; i < 2; i++) assert.deepEqual((await request(fifth, "DELETE")).data, { ...empty, count: 4 });
  await migrateGlfansDatabase(env);
  await pool.execute("UPDATE community_identities SET created_at = NOW() - INTERVAL 40 DAY WHERE kind = 'visitor'");
  await pool.execute("DELETE FROM community_sessions");
  await store.pruneExpiredData();
  assert.deepEqual((await request()).data, { ...empty, count: 4 });
});
