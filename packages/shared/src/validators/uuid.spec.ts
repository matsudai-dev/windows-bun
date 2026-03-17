import { describe, expect, it } from "bun:test";
import { isUUID, isUUIDv7 } from "./uuid";

const VALID_UUID_V4 = "550e8400-e29b-41d4-a716-446655440000";
const VALID_UUID_V7 = "0195d0b5-3b0b-7c1a-8a2b-4f6e8d9c0a1b";

describe("isUUID", () => {
	it("returns true for a valid UUID v4", () => {
		expect(isUUID(VALID_UUID_V4)).toBe(true);
	});

	it("returns true for a valid UUID v7", () => {
		expect(isUUID(VALID_UUID_V7)).toBe(true);
	});

	it("returns true for uppercase UUID", () => {
		expect(isUUID(VALID_UUID_V4.toUpperCase())).toBe(true);
	});

	it("returns false for a string with missing hyphens", () => {
		expect(isUUID("550e8400e29b41d4a716446655440000")).toBe(false);
	});

	it("returns false for a string with wrong length", () => {
		expect(isUUID("550e8400-e29b-41d4-a716-44665544000")).toBe(false);
	});

	it("returns false for a non-string", () => {
		expect(isUUID(123)).toBe(false);
	});

	it("returns false for null", () => {
		expect(isUUID(null)).toBe(false);
	});
});

describe("isUUIDv7", () => {
	it("returns true for a valid UUID v7", () => {
		expect(isUUIDv7(VALID_UUID_V7)).toBe(true);
	});

	it("returns false for a UUID v4", () => {
		expect(isUUIDv7(VALID_UUID_V4)).toBe(false);
	});

	it("returns false for an invalid variant bit", () => {
		expect(isUUIDv7("0195d0b5-3b0b-7c1a-0a2b-4f6e8d9c0a1b")).toBe(false);
	});

	it("returns false for a non-string", () => {
		expect(isUUIDv7(null)).toBe(false);
	});
});
