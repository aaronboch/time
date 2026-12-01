<script lang="ts">
    let { running, activity, startedAt, pausedAt, pausedMs, now }: { running: boolean; activity: string; startedAt: number, pausedAt: number | null, pausedMs: number, now: number} = $props();



    let timer: number = $derived((pausedAt ?? now) - startedAt - pausedMs);

    function msToHMS(ms: number) {
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / (1000 * 60)) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)));
        return [hours, minutes, seconds].map(v => String(v).padStart(2, '0')).join(':');
    }
</script>

<div>
    <p>{running} {activity} {msToHMS(timer)}</p>
</div>
