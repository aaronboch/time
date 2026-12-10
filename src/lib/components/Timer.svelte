<script lang="ts">
	import { enhance } from '$app/forms';
	import { msToHMS } from '#lib/format.ts';
	let {
		id,
		activity,
		startedAt,
		pausedAt,
		pausedMs,
		now
	}: {
		id: number;
		activity: string;
		startedAt: number;
		pausedAt: number | null;
		pausedMs: number;
		now: number;
	} = $props();
	let paused = $derived(pausedAt !== null);
	let timer: number = $derived((pausedAt ?? now) - startedAt - pausedMs);
	let pausedFor: number = $derived(pausedAt === null ? pausedMs : now - pausedAt + pausedMs);
</script>

<div class="flex justify-between gap-4">
	<div class="flex flex-col p-2">
		<span class="text-2xl">{activity}</span>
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
				value={id}
				class="cursor-pointer border px-8 py-1 hover:bg-gray-100 hover:text-black"
			>
				{paused ? 'Resume' : 'Pause'}
			</button>
		</form>

		<form method="POST" action="?/stop" use:enhance class="flex">
			<button
				type="submit"
				name="id"
				value={id}
				class="cursor-pointer border px-8 py-1 hover:bg-gray-100 hover:text-black"
			>
				Stop
			</button>
		</form>
	</div>
</div>
