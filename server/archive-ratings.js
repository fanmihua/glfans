import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { DEFAULT_CALENDAR_SUBSCRIPTION_PATH } from "./calendar-subscription.js";
import { AppError } from "./errors.js";

// Read through the current release symlink on every request. A calendar update
// must take effect without an API restart, even on a previously open page.
export async function ratingWindow(seriesId, calendarPath = DEFAULT_CALENDAR_SUBSCRIPTION_PATH) {
  if (!/^[a-z0-9][a-z0-9-]{0,127}$/.test(seriesId)) {
    throw new AppError(404, "series_unknown", "未找到这部剧。");
  }
  try {
    const file = join(dirname(calendarPath), "rating-windows.json");
    const { version, openings } = JSON.parse(await readFile(file, "utf8"));
    if (version !== 1 || !openings || typeof openings !== "object" || Array.isArray(openings)) throw Error();
    if (!Object.hasOwn(openings, seriesId)) throw new AppError(404, "series_unknown", "未找到这部剧。");
    const opensAt = openings[seriesId];
    if (opensAt !== null && (typeof opensAt !== "string" || new Date(opensAt).toISOString() !== opensAt)) throw Error();
    return { opensAt, eligible: opensAt !== null && Date.parse(opensAt) <= Date.now() };
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(503, "ratings_unavailable", "暂时无法读取首播时间。");
  }
}

export function summarizeRatings(rows) {
  const distribution = [0, 0, 0, 0, 0];
  let count = 0;
  let total = 0;
  let mine = null;
  for (const row of rows) {
    const votes = Number(row.votes);
    distribution[row.stars - 1] = votes;
    count += votes;
    total += row.stars * votes;
    if (Number(row.mine)) mine = row.stars;
  }
  const published = count >= 5;
  return {
    count, mine,
    average: published ? Math.round(total * 20 / count) / 10 : null,
    distribution: published ? distribution : null,
  };
}
