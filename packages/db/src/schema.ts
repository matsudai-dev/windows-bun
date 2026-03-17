import { sql } from "drizzle-orm";
import {
	pgTable,
	primaryKey,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

/** ユーザーテーブル */
export const users = pgTable("users", {
	/** UUIDv7 (PK) */
	id: uuid("id").primaryKey().default(sql`uuidv7()`),
	/** 作成日時 */
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
});

/** セッションテーブル */
export const sessions = pgTable("sessions", {
	/** UUIDv7 (PK) */
	id: uuid("id").primaryKey().default(sql`uuidv7()`),
	/** ユーザーID (FK) */
	userId: uuid("user_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
	/** セッション有効期限 */
	expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
	/** 作成日時 */
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
});

/** OAuth アカウントテーブル (複合PK: `provider` + `providerUserId` ) */
export const oauthAccounts = pgTable(
	"oauth_accounts",
	{
		/** ユーザーID (FK) */
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		/** OAuthプロバイダー名 (例: `"github"` , `"google"` ) */
		provider: text("provider").notNull(),
		/** プロバイダー側のユーザーID */
		providerUserId: text("provider_user_id").notNull(),
		/** 作成日時 */
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [primaryKey({ columns: [table.provider, table.providerUserId] })],
);

/** 鳥類データテーブル */
export const birds = pgTable("birds", {
	/** UUIDv7 (PK) */
	id: uuid("id").primaryKey().default(sql`uuidv7()`),
	/** 学名 */
	latinName: text("latin_name").notNull().unique(),
	/** 和名 */
	nameJa: text("name_ja").notNull(),
	/** 英名 */
	nameEn: text("name_en").notNull(),
});
