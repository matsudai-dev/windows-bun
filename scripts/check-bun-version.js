const currentVersion = Bun.version;

let latestVersion;
let publishedAt;
try {
	const res = await fetch("https://api.github.com/repos/oven-sh/bun/releases/latest");
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const data = await res.json();
	latestVersion = data.tag_name.replace("bun-v", "");
	publishedAt = new Date(data.published_at);
} catch (error) {
	const errorMessage = error instanceof Error ? error.message : String(error);
	console.warn(`⚠ Failed to fetch latest Bun version: ${errorMessage}`);
	process.exit(0);
}

const toTuple = (v) => v.split(".").map(Number);

const isOlderThan = (current, expected) => {
	const c = toTuple(current);
	const e = toTuple(expected);
	for (let i = 0; i < 3; i++) {
		if (c[i] > e[i]) return false;
		if (c[i] < e[i]) return true;
	}
	return false;
};

const daysSinceRelease = (Date.now() - publishedAt.getTime()) / (1000 * 60 * 60 * 24);
const isRecent = daysSinceRelease < 7;

if (isOlderThan(currentVersion, latestVersion)) {
	if (isRecent) {
		console.warn(`\x1b[33m`
			+ `⚠ Bun version is outdated\n`
			+ `   Current: ${currentVersion}\n`
			+ `   Latest:  ${latestVersion} (released ${Math.floor(daysSinceRelease)} day(s) ago)\n`
			+ `   ⚠ This release is recent — verify it before upgrading to reduce supply chain risk.\n`
			+ `   -> Run: \x1b[1mbun upgrade\x1b[22m`
			+ `\x1b[0m`
		);
	} else {
		console.warn(`\x1b[33m`
			+ `⚠ Bun version is outdated\n`
			+ `   Current: ${currentVersion}\n`
			+ `   Latest:  ${latestVersion}\n`
			+ `   -> Run: \x1b[1mbun upgrade\x1b[22m`
			+ `\x1b[0m`
		);
	}
	process.exit(1);
} else {
	if (isRecent) {
		console.log(`\x1b[32m✓ Bun ${currentVersion} (latest: ${latestVersion}, released ${Math.floor(daysSinceRelease)} day(s) ago — monitor for any security advisories)\x1b[0m`);
	} else {
		console.log(`\x1b[32m✓ Bun ${currentVersion} (latest: ${latestVersion})\x1b[0m`);
	}
}
