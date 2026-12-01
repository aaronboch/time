<script lang="ts">
	import Timer from '#lib/components/Timer.svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1>Welcome to SvelteKit</h1>
<div>
	{#each data.running as entry (entry.id)}
		<Timer
			running={true}
			activity={entry.activity}
			startedAt={entry.startedAt}
			pausedAt={entry.pausedAt}
			pausedMs={entry.pausedMs}
		></Timer>
	{/each}
</div>

<form method="POST" action="?/start" use:enhance>
	<label>
		Activity:
		<input type="text" name="activity" placeholder="Type your activity here" />
	</label>
	<button type="submit">Submit</button>
</form>

{#if form?.error}
	<p>{form.error}</p>
{/if}
