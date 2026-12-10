import { describe, expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../../dist/main/altcha.js';
import { renderWidget, waitForSelector, waitForVerified } from '../helpers';
import { Challenge, State } from '../../src/types';

const challenge: Challenge = {
	parameters: {
		algorithm: 'PBKDF2/SHA-256',
		nonce: '770a108004cbe8fa42e58f26c6675677',
		salt: 'd1389cd1d38c46fa26d40f5450c085ee',
		cost: 10,
		keyLength: 32,
		keyPrefix: '20921c1047202fabbe131f35b27101f0'
	}
};

function submitForm() {
	document.querySelector<HTMLFormElement>('form[data-test-form]')?.requestSubmit();
}

describe('Auto Attribute', () => {
	test('should verify on render when auto is "onload" (attribute)', async () => {
		await renderWidget({
			attributes: {
				auto: 'onload'
			},
			config: {
				challenge
			}
		});
		await waitForVerified();
	});

	test('should verify on render when auto is "onload" (config)', async () => {
		await renderWidget({
			config: {
				auto: 'onload',
				challenge
			}
		});
		await waitForVerified();
	});

	test('should verify on form focus when auto is "onfocus" (attribute)', async () => {
		await renderWidget({
			attributes: {
				auto: 'onfocus'
			},
			config: {
				challenge
			},
			form: true
		});
		await userEvent.fill(
			await waitForSelector<HTMLInputElement>('input[data-test-input]'),
			'abcdef'
		);
		await waitForVerified();
	});

	test('should verify on form focus when auto is "onfocus" (config)', async () => {
		await renderWidget({
			config: {
				auto: 'onfocus',
				challenge
			},
			form: true
		});
		await userEvent.fill(
			await waitForSelector<HTMLInputElement>('input[data-test-input]'),
			'abcdef'
		);
		await waitForVerified();
	});

	test('should verify on form submit when auto is "onsubmit" (attribute)', async () => {
		await renderWidget({
			attributes: {
				auto: 'onsubmit'
			},
			config: {
				challenge
			},
			form: true
		});
		submitForm();
		await waitForVerified();
	});

	test('should verify on form submit when auto is "onsubmit" (config)', async () => {
		await renderWidget({
			config: {
				auto: 'onsubmit',
				challenge
			},
			form: true
		});
		submitForm();
		await waitForVerified();
	});

	/** Renders a widget with auto="onsubmit" and verifyUrl; counts submissions of the form once verified */
	async function renderWithServerVerification() {
		const el = await renderWidget({
			config: {
				auto: 'onsubmit',
				challenge,
				fetch: async () => Response.json({ verified: true, payload: 'x' }),
				verifyUrl: '/verify'
			},
			form: true
		});
		const elForm = el.closest('form')!;
		const counter = { submits: 0 };
		elForm.addEventListener('submit', (ev) => {
			if (ev.target === elForm && el.getState() === State.VERIFIED) {
				counter.submits += 1;
			}
			ev.preventDefault();
		});
		return counter;
	}

	test('should re-submit the form once after server verification started by form submit', async () => {
		const counter = await renderWithServerVerification();
		await userEvent.click(await waitForSelector('button[data-test-button]'));
		await waitForVerified();
		await new Promise((resolve) => setTimeout(resolve, 100));
		expect(counter.submits).toBe(1);
	});

	test('should not submit the form after server verification started by a checkbox click', async () => {
		const counter = await renderWithServerVerification();
		await userEvent.click(await waitForSelector('.altcha-checkbox'));
		await waitForVerified();
		await new Promise((resolve) => setTimeout(resolve, 100));
		expect(counter.submits).toBe(0);
	});
});
