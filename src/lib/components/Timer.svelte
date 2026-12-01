<script lang="ts">
    let { running, activity, startedAt, pausedAt, pausedMs }: { running: boolean; activity: string; startedAt: number, pausedAt: number | null, pausedMs: number} = $props();

    let now = $state(Date.now())
    $effect(() => {
        const interval = setInterval(() => {
            now = Date.now();
        }, 1000);

        return () => clearInterval(interval)
    })

    let timer: number = $derived((pausedAt ?? now) - startedAt - pausedMs);
</script>

<div>
    <p>{running} {activity} {timer}</p>
</div>
