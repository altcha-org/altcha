import { get } from 'svelte/store';
import { events, logs } from './stores';
import type { BadgeTone } from './components/ui/Badge.svelte';
import type { LogLevel } from './types';

export function log(message: string, data?: unknown, level: LogLevel = 'info') {
	logs.set([...get(logs), { time: currentTime(), level, message, data }].slice(-1_000));
}

export function logEvent(name: string, detail?: unknown) {
	events.set([...get(events), { time: currentTime(), name, detail }].slice(-200));
}

export function hookConsoleLog() {
	const hook = (method: 'log' | 'warn' | 'error', level: LogLevel) => {
		const orig = console[method];
		console[method] = (...args: unknown[]) => {
			const [first, ...rest] = args;
			const message = typeof first === 'string' ? first : 'console';
			const remaining = typeof first === 'string' ? rest : args;
			log(
				message,
				remaining.length === 0 ? undefined : remaining.length === 1 ? remaining[0] : remaining,
				level
			);
			orig(...args);
		};
	};
	hook('log', 'info');
	hook('warn', 'warn');
	hook('error', 'error');
}

export function currentTime() {
	const date = new Date();
	return (
		[
			date.getHours().toString().padStart(2, '0'),
			date.getMinutes().toString().padStart(2, '0'),
			date.getSeconds().toString().padStart(2, '0')
		].join(':') +
		'.' +
		date.getMilliseconds().toString().padStart(3, '0')
	);
}

export function formatData(data: unknown): string {
	if (typeof data === 'string') {
		return data;
	}
	if (data instanceof Error) {
		return `${data.name}: ${data.message}`;
	}
	try {
		return JSON.stringify(data, null, 2) ?? String(data);
	} catch {
		return String(data);
	}
}

export function formatMs(ms: number): string {
	return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`;
}

export function stateTone(state: string): BadgeTone {
	switch (state) {
		case 'verifying':
		case 'code':
			return 'accent';
		case 'verified':
			return 'success';
		case 'error':
			return 'danger';
		case 'expired':
			return 'warning';
		default:
			return 'neutral';
	}
}
