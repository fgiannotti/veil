import { describe, expect, it } from "vitest";
import {
  calendarMonthKey,
  salaryCreateBlocked,
} from "../src/server/salaries/create-cooldown";

describe("calendarMonthKey", () => {
  it("uses Argentina calendar month", () => {
    // 2026-08-01 03:00 UTC is still 2026-07-31 evening in AR (UTC-3)
    expect(calendarMonthKey(new Date("2026-08-01T02:00:00.000Z"))).toBe("2026-07");
    expect(calendarMonthKey(new Date("2026-08-01T04:00:00.000Z"))).toBe("2026-08");
  });
});

describe("salaryCreateBlocked", () => {
  const now = new Date("2026-08-15T15:00:00.000Z");

  it("blocks same calendar month", () => {
    const last = new Date("2026-08-01T18:00:00.000Z");
    expect(salaryCreateBlocked(last, now)).toEqual({
      blocked: true,
      reason: "calendar_month",
    });
  });

  it("blocks within 30 days even across months", () => {
    const last = new Date("2026-07-20T15:00:00.000Z"); // 26 days before
    expect(salaryCreateBlocked(last, now)).toEqual({
      blocked: true,
      reason: "cooldown_30d",
    });
  });

  it("allows after 30 days and a different calendar month", () => {
    const last = new Date("2026-07-10T15:00:00.000Z"); // 36 days before
    expect(salaryCreateBlocked(last, now)).toEqual({ blocked: false });
  });
});
