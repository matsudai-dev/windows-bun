import { $ } from "bun";

for (const dir of ["packages/client", "packages/db", "packages/server", "packages/shared"]) {
	await $`bun update --latest`.cwd(dir);
}
await $`bun update --latest`;
await $`bun install`;
