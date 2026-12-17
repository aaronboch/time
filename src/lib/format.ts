export function msToHMS(ms: number) {
	const seconds = Math.max(0, Math.floor((ms / 1000) % 60));
	const minutes = Math.max(0, Math.floor((ms / (1000 * 60)) % 60));
	const hours = Math.max(0, Math.floor(ms / (1000 * 60 * 60)));
	return [hours, minutes, seconds].map((v) => String(v).padStart(2, '0')).join(':');
}

const TIME_ZONE = 'Europe/Berlin';

export function toDateAndTime(val: number) {
	const date = new Date(val);
	return (
		date.toLocaleDateString('de-DE', { timeZone: TIME_ZONE }) +
		' ' +
		date.toLocaleTimeString('de-DE', { timeZone: TIME_ZONE })
	);
}
