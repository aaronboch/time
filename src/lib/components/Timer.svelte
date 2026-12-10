<script lang="ts">
	import { enhance } from '$app/forms';
	import { msToHMS } from '#lib/format.ts';
	import type { Entry } from '#lib/server/db/schema.ts';
	let {
		entry,
		now
	}: {
		entry: Entry;
		now: number;
	} = $props();
	let paused = $derived(entry.pausedAt !== null);
	let timer: number = $derived((entry.pausedAt ?? now) - entry.startedAt - entry.pausedMs);
	let pausedFor: number = $derived(
		entry.pausedAt === null ? entry.pausedMs : now - entry.pausedAt + entry.pausedMs
	);
</script>

<div class="flex justify-between gap-4">
	<div class="flex flex-col p-2">
		<span class="text-2xl">{entry.activity}</span>
		<div>
			<span class="text-2xl tabular-nums">{msToHMS(timer)}</span>
			<span class="text-sm text-gray-500 tabular-nums">{msToHMS(pausedFor)}</span>
		</div>
	</div>
	<div class="flex gap-3">
		<form method="POST" action="?/pause" use:enhance class="flex">
			<button
				type="submit"
				name="id"
				value={entry.id}
				class="cursor-pointer border px-8 py-1 hover:bg-gray-100 hover:text-black"
			>
				{paused ? 'Resume' : 'Pause'}
			</button>
		</form>

		<form method="POST" action="?/stop" use:enhance class="flex">
			<button
				type="submit"
				name="id"
				value={entry.id}
				class="cursor-pointer border px-8 py-1 hover:bg-gray-100 hover:text-black"
			>
				Stop
			</button>
		</form>
	</div>
</div>
