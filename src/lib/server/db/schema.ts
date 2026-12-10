import { sql } from 'drizzle-orm';
import {
	sqliteTable,
	integer,
	text,
	primaryKey,
	index,
	unique,
	check
} from 'drizzle-orm/sqlite-core';

export const entries = sqliteTable(
	'entries',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		userId: text('user_id').notNull(),
		activity: text('activity').notNull(),
		note: text('note'),
		startedAt: integer('started_at').notNull(),
		endedAt: integer('ended_at'),
		pausedAt: integer('paused_at'),
		pausedMs: integer('paused_ms').notNull().default(0)
	},
	(t) => [
		index('idx_entries_user_started').on(t.userId, t.startedAt),
		check('ended_after_start', sql`${t.endedAt} IS NULL OR ${t.endedAt} >= ${t.startedAt}`)
	]
);

export const tags = sqliteTable(
	'tags',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		userId: text('user_id').notNull(),
		name: text('name').notNull()
	},
	(t) => [unique().on(t.userId, t.name)]
);

export const entryTags = sqliteTable(
	'entry_tags',
	{
		entryId: integer('entry_id')
			.notNull()
			.references(() => entries.id, { onDelete: 'cascade' }),
		tagId: integer('tag_id')
			.notNull()
			.references(() => tags.id, { onDelete: 'cascade' })
	},
	(t) => [primaryKey({ columns: [t.entryId, t.tagId] }), index('idx_entry_tags_tag').on(t.tagId)]
);

export type Entry = typeof entries.$inferSelect;
