<script lang="ts">
	import History from '#lib/components/History.svelte';
	import Timer from '#lib/components/Timer.svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let now = $state(Date.now());
	$effect(() => {
		const interval = setInterval(() => {
			now = Date.now();
		}, 1000);

		return () => clearInterval(interval);
	});

	let { data }: PageProps = $props();
</script>

<div class="flex flex-col gap-8 border p-4">
	<div class="flex flex-col border">
		<form method="POST" action="?/start" use:enhance class="flex gap-4 border p-4">
			<label>
				Activity:
				<input type="text" name="activity" placeholder="Type your activity here" required />
			</label>
			<button
				type="submit"
				class="cursor-pointer border px-3 py-1 hover:bg-gray-100 hover:text-black"
			>
				Start
			</button>
		</form>
		{#each data.running as entry (entry.id)}
			<Timer
				id={entry.id}
				activity={entry.activity}
				startedAt={entry.startedAt}
				pausedAt={entry.pausedAt}
				pausedMs={entry.pausedMs}
				{now}
			></Timer>
		{:else}
			<p>No timers running</p>
		{/each}
	</div>
	<section class="flex flex-col gap-8 border">
		<h2>History</h2>
		<History finished={data.finished}></History>
	</section>
</div>
