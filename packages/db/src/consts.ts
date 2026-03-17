import { isNonEmptyString } from "@windows-bun/shared/validators/string";

const VITE_DATABASE_URL = process.env.VITE_DATABASE_URL;

if (!isNonEmptyString(VITE_DATABASE_URL)) {
	throw new Error("Environment variable is not set");
}

export const NODE_ENV =
	process.env.NODE_ENV === "production"
		? "production"
		: process.env.NODE_ENV === "staging"
			? "staging"
			: "development";
export const ENV_DATABASE_URL = VITE_DATABASE_URL;
