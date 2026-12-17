<script lang="ts">
	import { enhance } from '$app/forms';
	import { msToHMS, toDateAndTime } from '#lib/format.ts';
	import type { Entry } from '#lib/server/db/schema.ts';

	let { finished }: { finished: Entry[] } = $props();
</script>

<table class="w-full">
	<thead>
		<tr>
			<th>Activity</th>
			<th>Started</th>
			<th>Ended</th>
			<th>Total</th>
			<th>Control</th>
		</tr>
	</thead>
	<tbody class="border text-center">
		{#each finished as entry (entry.id)}
			<tr class="border-b">
				<td><div class="max-w-60 wrap-break-word">{entry.activity}</div></td>
				<td>{toDateAndTime(entry.startedAt)}</td>
				<td>
					{#if entry.endedAt !== null}{toDateAndTime(entry.endedAt)}
					{:else}
						endedAt null
					{/if}
				</td>
				<td>
					{#if entry.endedAt !== null}{msToHMS(entry.endedAt - entry.startedAt - entry.pausedMs)}
					{:else}
						endedAt null
					{/if}
				</td>
				<td>
					<form
						method="POST"
						action="?/delete"
						use:enhance={({ cancel }) => {
							if (confirm('Really Delete?') === false) {
								cancel();
							}
						}}
						class="flex"
					>
						<button
							type="submit"
							name="id"
							value={entry.id}
							class="cursor-pointer border px-4 py-2 hover:bg-gray-100 hover:text-black"
						>
							Delete
						</button>
					</form>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
