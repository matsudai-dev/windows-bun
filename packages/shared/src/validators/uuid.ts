const UUID_REGEX =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Version bits: 7xxx, Variant bits: [89ab]xxx
const UUID_V7_REGEX =
	/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUUID(value: unknown): value is string {
	return typeof value === "string" && UUID_REGEX.test(value);
}

export function isUUIDv7(value: unknown): value is string {
	return typeof value === "string" && UUID_V7_REGEX.test(value);
}
