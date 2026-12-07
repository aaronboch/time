<script lang="ts">
    import { enhance } from '$app/forms';
    let { running, id, activity, startedAt, pausedAt, pausedMs, now }: { running: boolean; id: number; activity: string; startedAt: number, pausedAt: number | null, pausedMs: number, now: number} = $props();

    let timer: number = $derived((pausedAt ?? now) - startedAt - pausedMs);

    function msToHMS(ms: number) {
        const seconds = Math.max(0, Math.floor((ms / 1000) % 60));
        const minutes = Math.max(0, Math.floor((ms / (1000 * 60)) % 60));
        const hours = Math.max(0, Math.floor((ms / (1000 * 60 * 60))));
        return [hours, minutes, seconds].map(v => String(v).padStart(2, '0')).join(':');
    }
</script>

<div>
    <p>{running} {activity} {msToHMS(timer)}</p>
    <form method="POST" action="?/stop" use:enhance>
        <button type="submit" name="id" value={id}>Stop</button>
    </form>
</div>
