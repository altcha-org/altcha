import { writable } from 'svelte/store';
import type { LogEntry, WidgetEvent, WidgetOptions } from './types';

export const logs = writable<LogEntry[]>([]);
export const events = writable<WidgetEvent[]>([]);
export const logsOpen = persistentWritable<boolean>('logsOpen', true);
export const theme = persistentWritable<'system' | 'light' | 'dark'>('theme', 'system');
export const widgetOptions = persistentWritable<WidgetOptions>(
	'widgetOptions',
	getDefaultWidgetOptions()
);
export const submitUrl = persistentWritable<string>('submitUrl', 'https://httpbin.org/post');

export function getDefaultWidgetOptions(): WidgetOptions {
	return {
		challenge: '',
		debug: true,
		display: 'standard',
		codeChallengeDisplay: 'standard',
		codeChallengeButtonsPlacement: 'end',
		barPlacement: 'bottom',
		floatingPlacement: 'auto',
		language: 'en',
		minDuration: 500,
		mockError: false,
		test: false,
		hideFooter: false,
		hideLogo: false,
		theme: 'default',
		type: 'checkbox',
		algorithm: 'PBKDF2/SHA-256',
		cost: 5_000,
		counter: 5_000,
		keyPrefix: '00',
		expireSeconds: 0,
		memoryCost: undefined,
		workers: Math.min(8, navigator.hardwareConcurrency || 4),
		mockChallenge: true,
		mockCodeChallenge: false,
		randomEffort: true,
		hmacKeySignatureSecret: 'key.secret',
		hmacSignatureSecret: 'signature.secret',
		auto: 'off'
	};
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function persistentWritable<T>(name: string, value: T) {
	const w = writable<T>(
		(() => {
			try {
				const item = localStorage.getItem(name);
				if (item !== null) {
					const stored = JSON.parse(item);
					// Merge so keys added after the value was saved get their defaults.
					return isPlainObject(value) && isPlainObject(stored)
						? ({ ...value, ...stored } as T)
						: (stored as T);
				}
			} catch {}
			return value;
		})()
	);
	w.subscribe((v) => {
		try {
			localStorage.setItem(name, JSON.stringify(v));
		} catch {}
	});
	return w;
}
