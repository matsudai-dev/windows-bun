const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!VITE_API_BASE_URL) {
	throw new Error("Environment variable is not set");
}

export const ENV_API_BASE_URL = VITE_API_BASE_URL;
