import { NODE_ENV } from "@/consts";

export const birdsSeedDevelopment = [
	{
		latinName: "Passer montanus",
		nameJa: "スズメ",
		nameEn: "Eurasian Tree Sparrow",
	},
	{
		latinName: "Columba livia",
		nameJa: "カワラバト",
		nameEn: "Rock Pigeon",
	},
];

export const birdsSeedStaging = [
	{
		latinName: "Passer montanus",
		nameJa: "スズメ",
		nameEn: "Eurasian Tree Sparrow",
	},
	{
		latinName: "Columba livia",
		nameJa: "カワラバト",
		nameEn: "Rock Pigeon",
	},
];

export const birdsSeedProduction = [
	{
		latinName: "Passer montanus",
		nameJa: "スズメ",
		nameEn: "Eurasian Tree Sparrow",
	},
	{
		latinName: "Columba livia",
		nameJa: "カワラバト",
		nameEn: "Rock Pigeon",
	},
];

export const birdsSeed =
	NODE_ENV === "production"
		? birdsSeedProduction
		: NODE_ENV === "staging"
			? birdsSeedStaging
			: birdsSeedDevelopment;
