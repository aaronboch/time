<script lang="ts">
    import { enhance } from '$app/forms';
    let { id, activity, startedAt, pausedAt, pausedMs, now }: { id: number; activity: string; startedAt: number, pausedAt: number | null, pausedMs: number, now: number} = $props();
    let running = $derived(pausedAt === null)
    let timer: number = $derived((pausedAt ?? now) - startedAt - pausedMs);
    let pausedFor: number = $derived(pausedAt === null ?  (pausedMs) : (now - pausedAt + pausedMs))


    function msToHMS(ms: number) {
        const seconds = Math.max(0, Math.floor((ms / 1000) % 60));
        const minutes = Math.max(0, Math.floor((ms / (1000 * 60)) % 60));
        const hours = Math.max(0, Math.floor((ms / (1000 * 60 * 60))));
        return [hours, minutes, seconds].map(v => String(v).padStart(2, '0')).join(':');
    }
</script>

<div>
    <p>{activity} {msToHMS(timer)} paused for: {msToHMS(pausedFor)}</p>
    <form method="POST" action="?/pause" use:enhance>
        <button type="submit" name="id" value={id}>{running ? "Pause": "Resume"}</button>
    </form>

    <form method="POST" action="?/stop" use:enhance>
        <button type="submit" name="id" value={id}>Stop</button>
    </form>
</div>
