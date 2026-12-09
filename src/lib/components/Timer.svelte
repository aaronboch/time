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

<div>
	<p>{activity} {msToHMS(timer)} paused for: {msToHMS(pausedFor)}</p>
	<form method="POST" action="?/pause" use:enhance>
		<button type="submit" name="id" value={id}>{paused ? 'Resume' : 'Pause'}</button>
	</form>

	<form method="POST" action="?/stop" use:enhance>
		<button type="submit" name="id" value={id}>Stop</button>
	</form>
</div>
