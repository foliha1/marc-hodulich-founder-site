import { describe, test, expect } from "bun:test";
import { displayDateOverride } from "./letterDates";

describe("Letter display dates", () => {
  test("founding letter is shown as Dec. 9", () => {
    expect(displayDateOverride("the-founding-letter")).toBe("Dec. 9");
  });

  test("letters without an override fall back to the CMS date", () => {
    expect(displayDateOverride("some-future-letter")).toBeNull();
    expect(displayDateOverride(undefined)).toBeNull();
    expect(displayDateOverride(null)).toBeNull();
  });
});
