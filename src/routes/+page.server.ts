import { env } from 'cloudflare:workers';
import { eq, isNull } from 'drizzle-orm';
import { getDb } from '#lib/server/db/index.ts';
import { entries } from '#lib/server/db/schema.ts';
import {fail} from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const running = await getDb(env.DB).select().from(entries).where(isNull(entries.endedAt));

	return { running };
};

export const actions = {
    start: async ({ request }) => {
        const formData = await request.formData();
        const activity = formData.get('activity');
        console.log('activity', activity);
        if (typeof activity !== 'string' || activity.trim() === '') {
            return fail(400, { error: 'Activity is required' });
        }

        await getDb(env.DB).insert(entries).values({
            userId: 'PLACEHOLDER',
            activity: activity.trim(),
            startedAt: Date.now()
        });

        return { success: true };
    },
    stop: async ({ request }) => {
        const formData = await request.formData();
        const id = formData.get('id')
        console.log('id', id);
        if (typeof id !== 'string' || id.trim() === '') {
            return fail(400, { error: 'id is null' });
        }
        const entry = (await getDb(env.DB).select().from(entries).where(eq(entries.id, Number(id)))).at(0)
        if (entry === undefined) {
            return fail(404, {error: 'rescource not found'})
        }
        const {pausedAt} = entry
        const running = pausedAt === null

        if (!running) {
            await getDb(env.DB).update(entries).set({pausedAt: null, pausedMs: entry.pausedMs + (Date.now() - pausedAt )}).where(eq(entries.id, Number(id)))
        }

        await getDb(env.DB).update(entries).set({ endedAt: Date.now() }).where(eq(entries.id, Number(id)))
    },
    pause: async ({ request }) => {
        const formData = await request.formData()
        const id = formData.get('id')

        console.log('id', id)
        if (typeof id !== 'string' || id.trim() === '') {
            return fail(400, { error: 'id is null' });
        }
        const entry = (await getDb(env.DB).select().from(entries).where(eq(entries.id, Number(id)))).at(0)
        if (entry === undefined) {
            return fail(404, {error: 'rescource not found'})
        }

        const {pausedAt} = entry
        const running = pausedAt === null

        if (running) {
            await getDb(env.DB).update(entries).set({ pausedAt: Date.now() }).where(eq(entries.id, Number(id)))
        }
        else {
            await getDb(env.DB).update(entries).set({ pausedAt: null, pausedMs: entry.pausedMs + (Date.now() - pausedAt )}).where(eq(entries.id, Number(id)))
        }
    }
} satisfies Actions;
