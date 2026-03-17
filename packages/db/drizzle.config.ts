import { defineConfig } from "drizzle-kit";
import { ENV_DATABASE_URL } from "@/consts";

export default defineConfig({
	schema: "./src/schema.ts",
	out: "./drizzle",
	dialect: "postgresql",
	dbCredentials: {
		url: ENV_DATABASE_URL,
	},
});
