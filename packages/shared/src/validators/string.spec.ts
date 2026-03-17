import { describe, expect, it } from "bun:test";
import { hasMaxLength, hasMinLength, isNonEmptyString } from "./string";

describe("isNonEmptyString", () => {
	it("returns true for a non-empty string", () => {
		expect(isNonEmptyString("hello")).toBe(true);
	});

	it("returns false for an empty string", () => {
		expect(isNonEmptyString("")).toBe(false);
	});

	it("returns false for a whitespace-only string", () => {
		expect(isNonEmptyString("   ")).toBe(false);
	});

	it("returns false for a number", () => {
		expect(isNonEmptyString(1)).toBe(false);
	});

	it("returns false for null", () => {
		expect(isNonEmptyString(null)).toBe(false);
	});

	it("returns false for undefined", () => {
		expect(isNonEmptyString(undefined)).toBe(false);
	});
});

describe("hasMinLength", () => {
	it("returns true when length equals min", () => {
		expect(hasMinLength("abc", 3)).toBe(true);
	});

	it("returns true when length exceeds min", () => {
		expect(hasMinLength("abcd", 3)).toBe(true);
	});

	it("returns false when length is below min", () => {
		expect(hasMinLength("ab", 3)).toBe(false);
	});
});

describe("hasMaxLength", () => {
	it("returns true when length equals max", () => {
		expect(hasMaxLength("abc", 3)).toBe(true);
	});

	it("returns true when length is below max", () => {
		expect(hasMaxLength("ab", 3)).toBe(true);
	});

	it("returns false when length exceeds max", () => {
		expect(hasMaxLength("abcd", 3)).toBe(false);
	});
});
