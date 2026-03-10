import { describe, it, expect } from "vitest";
import { formatMessage } from "./tgUtils";

describe("formatMessage", () => {
  it("returns text unchanged when no flags set", () => {
    expect(formatMessage("hello")).toBe("hello");
  });

  it("wraps text in asterisks when bold=true", () => {
    expect(formatMessage("hello", true)).toBe("*hello*");
  });

  it("wraps text in underscores when italic=true", () => {
    expect(formatMessage("hello", false, true)).toBe("_hello_");
  });

  it("wraps text in both when bold=true and italic=true", () => {
    expect(formatMessage("hello", true, true)).toBe("*_hello_*");
  });

  it("wraps text in backticks when code=true", () => {
    expect(formatMessage("hello", false, false, true)).toBe("`hello`");
  });

  it("wraps text in backticks and asterisks when code=true and bold=true", () => {
    expect(formatMessage("hello", true, false, true)).toBe("*`hello`*");
  });

  it("applies all three flags: code innermost, then italic, then bold", () => {
    expect(formatMessage("hello", true, true, true)).toBe("*_`hello`_*");
  });
});
