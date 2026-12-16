import test from "node:test";
import assert from "node:assert/strict";
import { initialMemes, memeCaptureDeck, pickUncapturedMeme } from "../src/features/memes/meme-data.js";

const latestBatch = memeCaptureDeck.map((meme) => meme.addedBatch).filter(Boolean).sort().at(-1);
const latestMemes = memeCaptureDeck.filter((meme) => meme.addedBatch === latestBatch);

test("the starting filmstrip shows four different memes in newest-first order", () => {
  assert.equal(initialMemes.length, 4);
  assert.equal(new Set(initialMemes.map((meme) => meme.id)).size, 4);
  assert.ok(initialMemes.every((meme) => meme.addedBatch === latestBatch));

  const latestTimestamps = latestMemes.map((meme) => meme.addedAt).sort().reverse().slice(0, 4);
  assert.deepEqual(initialMemes.map((meme) => meme.addedAt), latestTimestamps);
});

test("the shutter draws randomly from the newest remaining batch and collects every meme once", (t) => {
  const captured = [...initialMemes];
  const random = t.mock.method(Math, "random", () => 0);
  const firstChoice = pickUncapturedMeme(captured);
  random.mock.mockImplementation(() => 0.999999);
  assert.notEqual(pickUncapturedMeme(captured).id, firstChoice.id);

  while (captured.length < memeCaptureDeck.length) {
    const next = pickUncapturedMeme(captured);
    assert.ok(next);
    captured.push(next);
  }

  assert.equal(new Set(captured.map((meme) => meme.id)).size, memeCaptureDeck.length);
  const capturedBatches = captured.map((meme) => meme.addedBatch ?? meme.sourceCollection ?? "");
  const transitions = capturedBatches.filter((batch, index) => batch !== capturedBatches[index - 1]);
  const datedBatches = [...new Set(memeCaptureDeck.map((meme) => meme.addedBatch).filter(Boolean))];
  assert.deepEqual(transitions, [...datedBatches.sort().reverse(), "11月新增（用户提供）", ""]);
  assert.equal(pickUncapturedMeme(captured), undefined);
});
