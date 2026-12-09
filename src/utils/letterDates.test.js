import { describe, test, expect } from "bun:test";
import { isDateHidden } from "./letterDates";

describe("Letter display dates", () => {
  test("founding letter is shown without a date", () => {
    expect(isDateHidden("the-founding-letter")).toBe(true);
    expect(isDateHidden("the-founding-letter-launch")).toBe(true);
  });

  test("other letters keep the date from the CMS", () => {
    expect(isDateHidden("some-future-letter")).toBe(false);
    expect(isDateHidden(undefined)).toBe(false);
    expect(isDateHidden(null)).toBe(false);
  });
});
