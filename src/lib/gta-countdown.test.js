import { describe, expect, it } from "bun:test";
import { gtaCountdown, GTA_VI_RELEASE_DATE, GTA_VI_RELEASE_AT } from "./gta-countdown";

describe("GTA VI release countdown", () => {
  it("targets Rockstar's announced November 19, 2026 release date", () => {
    expect(GTA_VI_RELEASE_DATE).toBe("2026-11-19T00:00:00Z");
    expect(gtaCountdown(Date.parse("2026-11-01T00:00:00Z"))).toEqual({ days: 18, hours: 0, minutes: 0, seconds: 0, reached: false });
  });
  it("ticks through seconds and day boundaries", () => {
    expect(gtaCountdown(GTA_VI_RELEASE_AT - 90061000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1, reached: false });
    expect(gtaCountdown(GTA_VI_RELEASE_AT - 1000).seconds).toBe(1);
  });
  it("never becomes negative after the release date", () => {
    expect(gtaCountdown(GTA_VI_RELEASE_AT + 86400000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, reached: true });
  });
});