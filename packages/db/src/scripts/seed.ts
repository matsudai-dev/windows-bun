import { closeDbClient, getDbClient } from "@/client";
import { birds } from "@/schema";
import { birdsSeed } from "@/seeds/birds";

export async function seed() {
	const db = getDbClient();

	await db
		.insert(birds)
		.values(birdsSeed)
		.onConflictDoUpdate({
			target: birds.latinName,
			set: {
				nameJa: birds.nameJa,
				nameEn: birds.nameEn,
			},
		});

	await closeDbClient();
}

await seed();
