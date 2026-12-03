import { describe, expect, it } from "vitest";
import { cleanUrl, editions } from "@/config/links";

describe("cleanUrl", () => {
  it("removes utm, fbclid and ltsid but keeps other params", () => {
    expect(cleanUrl("https://x.com/a?utm_source=ig&fbclid=1&ltsid=2&keep=3")).toBe(
      "https://x.com/a?keep=3",
    );
  });
  it("configured link carries no tracking params", () => {
    expect(editions.url).not.toMatch(/utm_|fbclid|ltsid/);
  });
});
