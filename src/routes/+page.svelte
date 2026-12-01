<script lang="ts">
    import {enhance} from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1>Welcome to SvelteKit</h1>
<p>{JSON.stringify(data.running)}</p>

<form method="POST" action="?/start" use:enhance>
    <label>Activity:
    <input type="text" name="activity" placeholder="Type your activity here" />
    </label>
    <button type="submit">Submit</button>
</form>

{#if form?.error}
        <p>{form.error}</p>
{/if}
