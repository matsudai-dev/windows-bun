import { isNonEmptyString } from "@windows-bun/shared/validators/string";

const VITE_TEST = import.meta.env.VITE_TEST;

if (!isNonEmptyString(VITE_TEST)) {
	throw new Error("Environment variable is not set");
}

export const ENV_TEST = VITE_TEST;
