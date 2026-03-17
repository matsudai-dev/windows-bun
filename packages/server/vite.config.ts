import devServer from "@hono/vite-dev-server";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		devServer({
			entry: "./src/server-vite.ts",
		}),
	],
	resolve: {
		alias: {
			"@": `${import.meta.dirname}/src`,
		},
	},
	envDir: `${import.meta.dirname}/../..`,
	server: {
		host: true,
		port: 5000,
	},
	build: {
		ssr: "src/server-node.ts",
		rollupOptions: {
			external: [/^node:/],
			output: {
				entryFileNames: "serve.js",
				inlineDynamicImports: true,
			},
		},
		minify: "esbuild",
	},
	ssr: {
		noExternal: true,
	},
});
