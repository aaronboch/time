<script lang="ts">
	import Timer from '#lib/components/Timer.svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let now = $state(Date.now())
    $effect(() => {
        const interval = setInterval(() => {
            now = Date.now();
        }, 1000);

        return () => clearInterval(interval)
    })

	let { data, form }: PageProps = $props();
</script>

<h1>Welcome to SvelteKit</h1>
<div>
	{#each data.running as entry (entry.id)}
		<Timer
			running={true}
			id={entry.id}
			activity={entry.activity}
			startedAt={entry.startedAt}
			pausedAt={entry.pausedAt}
			pausedMs={entry.pausedMs}
			{now}
		></Timer>
	{/each}
</div>

<form method="POST" action="?/start" use:enhance>
	<label>
		Activity:
		<input type="text" name="activity" placeholder="Type your activity here" />
	</label>
	<button type="submit">Start</button>
</form>

{#if form?.error}
	<p>{form.error}</p>
{/if}
