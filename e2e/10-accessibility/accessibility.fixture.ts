import { beforeAll, describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import axe from 'axe-core';
import '../../dist/main/altcha.js';
import { renderWidget, waitForSelector } from '../helpers';
import { State, type Challenge, type Configuration } from '../../src/types';

const challenge: Challenge = {
	codeChallenge: {
		image: 'data:image/gif;base64,R0lGODdhAQABAIABAAAAAN0N4ywAAAAAAQABAAACAkwBADs=',
		length: 5
	},
	parameters: {
		algorithm: 'PBKDF2/SHA-256',
		nonce: '770a108004cbe8fa42e58f26c6675677',
		salt: 'd1389cd1d38c46fa26d40f5450c085ee',
		cost: 10,
		keyLength: 32,
		keyPrefix: '20921c1047202fabbe131f35b27101f0'
	}
};

const audioChallenge: Challenge = {
	...challenge,
	codeChallenge: { ...challenge.codeChallenge!, audio: '/audio.wav' }
};

const themes = import.meta.glob<string>('../../src/themes/*.css', {
	query: '?inline',
	import: 'default',
	eager: true
});

const strings = () => $altcha.i18n.get('en');

async function openCodeChallenge(config: Partial<Configuration> = {}, audio = true) {
	const el = await renderWidget({
		config: { challenge: audio ? audioChallenge : challenge, ...config }
	});
	await userEvent.click(await waitForSelector('.altcha-checkbox input'));
	const elInput = await waitForSelector<HTMLInputElement>('.altcha-code-challenge input');
	const elPopover = elInput.closest<HTMLElement>('.altcha-popover')!;
	return { el, elInput, elPopover };
}

/** Elements reachable with Tab inside `container`, in DOM order */
function getTabbable(container: HTMLElement) {
	return [
		...container.querySelectorAll<HTMLElement>(
			'a[href], button, input, select, textarea, [tabindex]'
		)
	].filter(
		(item) => item.tabIndex >= 0 && !item.matches(':disabled') && item.getClientRects().length > 0
	);
}

async function expectFocus(el: Element) {
	await vi.waitFor(() => expect(document.activeElement).toBe(el));
}

/** Waits for entrance animations (overlay slide-in) so axe sees final colors; spinners never finish */
async function settleAnimations() {
	await Promise.all(
		document
			.getAnimations()
			.filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
			.map((animation) => animation.finished)
	);
}

/**
 * axe-core violations on the whole document: WCAG 2.2 A/AA and best practices,
 * minus rules about the host page (main landmark, h1, content outside landmarks) rather than the widget.
 */
async function axeViolations(rules?: string[]) {
	await settleAnimations();
	const { violations } = await axe.run(document, {
		runOnly: rules
			? { type: 'rule', values: rules }
			: {
					type: 'tag',
					values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
				},
		rules: {
			'landmark-one-main': { enabled: false },
			'page-has-heading-one': { enabled: false },
			region: { enabled: false }
		}
	});
	return violations.flatMap(({ id, nodes }) =>
		nodes.map((node) => `${id}: ${node.target.join(' ')}: ${node.failureSummary}`)
	);
}

describe('Accessibility', () => {
	describe('code challenge', () => {
		test('should expose the instruction as a paragraph and name the controls', async () => {
			const { elInput, elPopover } = await openCodeChallenge();
			const { codeImageAlt, enterCodeAria, enterCodeFromImage, getAudioChallenge, reload } =
				strings();
			expect(elPopover.querySelector('p.altcha-code-challenge-text')?.textContent?.trim()).toBe(
				enterCodeFromImage
			);
			expect(elPopover.querySelector('[role="heading"]')).toBeNull();
			expect(elPopover.querySelector('img')?.alt).toBe(codeImageAlt);
			expect(elInput.getAttribute('aria-label')).toBe(enterCodeAria);
			const labels = [...elPopover.querySelectorAll('.altcha-code-challenge-row button')].map(
				(button) => button.getAttribute('aria-label')
			);
			expect(labels).toEqual([getAudioChallenge, reload]);
		});

		test('should not announce the Space shortcut without an audio challenge', async () => {
			const { elInput, elPopover } = await openCodeChallenge({}, false);
			expect(elInput.hasAttribute('aria-label')).toBe(false);
			expect(elInput.placeholder).toBe(strings().enterCode);
			const labels = [...elPopover.querySelectorAll('.altcha-code-challenge-row button')].map(
				(button) => button.getAttribute('aria-label')
			);
			expect(labels).toEqual([strings().reload]);
		});

		test('should announce audio loading in a status region and keep the audio button focused', async () => {
			const { elInput, elPopover } = await openCodeChallenge({
				challenge: {
					...challenge,
					codeChallenge: { ...challenge.codeChallenge!, audio: '/code-challenge-en.wav' }
				},
				codeChallengeButtonsPlacement: 'start'
			});
			const elAudioButton = elPopover.querySelector<HTMLButtonElement>(
				`button[aria-label="${strings().getAudioChallenge}"]`
			)!;
			const elStatus = elPopover.querySelector('[role="status"]')!;
			// Status text with the audio button state at each announcement
			const announced: string[] = [];
			const observer = new MutationObserver(() =>
				announced.push(
					[
						elStatus.textContent!.trim(),
						String(elAudioButton.getAttribute('aria-disabled')),
						document.activeElement === elAudioButton
					].join('|')
				)
			);
			observer.observe(elStatus, { characterData: true, childList: true, subtree: true });
			await expectFocus(elAudioButton);
			await userEvent.keyboard('{Enter}');
			// Loading, then playing: the announcement is cleared so it does not talk over the audio
			await vi.waitFor(() => expect(announced.at(-1)).toBe('|null|true'));
			observer.disconnect();
			expect(announced[0]).toBe(`${strings().loading}|true|true`);
			expect(elAudioButton.disabled).toBe(false);
			expect(elAudioButton.getAttribute('aria-label')).toBe(strings().getAudioChallenge);
			expect(elInput.getAttribute('aria-label')).toBe(strings().enterCodeAria);
			expect(elInput.hasAttribute('aria-live')).toBe(false);
		});

		test('should announce an audio error and keep the inert audio button focused', async () => {
			// `/audio.wav` does not exist
			const { elPopover } = await openCodeChallenge({ codeChallengeButtonsPlacement: 'start' });
			const elAudioButton = elPopover.querySelector<HTMLButtonElement>(
				`button[aria-label="${strings().getAudioChallenge}"]`
			)!;
			const elStatus = elPopover.querySelector('[role="status"]')!;
			await expectFocus(elAudioButton);
			await userEvent.keyboard('{Enter}');
			await vi.waitFor(() => expect(elStatus.textContent!.trim()).toBe(strings().audioError));
			expect(elAudioButton.getAttribute('aria-disabled')).toBe('true');
			expect(document.activeElement).toBe(elAudioButton);
			// Inert: activating it again keeps the error
			await userEvent.keyboard('{Enter}');
			expect(elStatus.textContent!.trim()).toBe(strings().audioError);
		});

		test('should keep the instruction paragraph styled against host page rules', async () => {
			const style = document.createElement('style');
			style.textContent =
				'.content p { margin: 40px; padding: 20px; font-size: 40px; line-height: 3; color: rgb(255, 0, 0); }';
			document.head.append(style);
			document.body.classList.add('content');
			try {
				const { elPopover } = await openCodeChallenge();
				const elText = elPopover.querySelector<HTMLElement>('.altcha-code-challenge-text')!;
				const computed = getComputedStyle(elText);
				expect({
					color: computed.color,
					margin: computed.margin,
					padding: computed.padding,
					fontSize: computed.fontSize === '40px',
					lineHeight: computed.lineHeight === '120px'
				}).toEqual({
					color: getComputedStyle(elPopover).color,
					margin: '0px',
					padding: '0px',
					fontSize: false,
					lineHeight: false
				});
			} finally {
				style.remove();
				document.body.classList.remove('content');
			}
		});
	});

	describe('popover', () => {
		test('should close the standard popover with Escape from inside, without aria-modal', async () => {
			const { elInput, elPopover } = await openCodeChallenge();
			expect(elPopover.hasAttribute('aria-modal')).toBe(false);
			expect(elPopover.getAttribute('aria-label')).toBe(strings().verificationRequired);
			expect(elPopover.querySelector('.altcha-popover-close')).toBeNull();
			await expectFocus(elInput);
			await userEvent.keyboard('{Escape}');
			await vi.waitFor(() => expect(elPopover.isConnected).toBe(false));
			await expectFocus(document.querySelector('.altcha-checkbox input')!);
		});

		describe.each(['overlay', 'bottomsheet'] as const)('%s', (codeChallengeDisplay) => {
			test('should be a labelled modal dialog with a named close button', async () => {
				const { elPopover } = await openCodeChallenge({ codeChallengeDisplay });
				expect(elPopover.getAttribute('aria-modal')).toBe('true');
				const elHeading = elPopover.querySelector('[role="heading"]')!;
				expect(elHeading.getAttribute('aria-level')).toBe('2');
				expect(elHeading.textContent?.trim()).toBe(strings().verificationRequired);
				expect(elHeading.id).not.toBe('');
				expect(elPopover.getAttribute('aria-labelledby')).toBe(elHeading.id);
				expect(elPopover.hasAttribute('aria-label')).toBe(false);
				const elClose = elPopover.querySelector('.altcha-popover-close')!;
				expect(elClose.tagName).toBe('BUTTON');
				expect(elClose.getAttribute('aria-label')).toBe(strings().close);
			});

			test('should keep Tab and Shift+Tab inside the dialog', async () => {
				const { elInput, elPopover } = await openCodeChallenge({ codeChallengeDisplay });
				await expectFocus(elInput);
				const tabbable = getTabbable(elPopover);
				const first = tabbable[0];
				const last = tabbable[tabbable.length - 1];
				expect(first).toBe(elPopover.querySelector('.altcha-popover-close'));
				last.focus();
				await userEvent.keyboard('{Tab}');
				await expectFocus(first);
				await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
				await expectFocus(last);
			});

			test('should close with Escape and return focus to the checkbox', async () => {
				const { elInput, elPopover } = await openCodeChallenge({ codeChallengeDisplay });
				await expectFocus(elInput);
				await userEvent.keyboard('{Escape}');
				await vi.waitFor(() => expect(elPopover.isConnected).toBe(false));
				await expectFocus(document.querySelector('.altcha-checkbox input')!);
			});

			test('should close from the close button with the keyboard', async () => {
				const { elPopover } = await openCodeChallenge({ codeChallengeDisplay });
				elPopover.querySelector<HTMLElement>('.altcha-popover-close')!.focus();
				await userEvent.keyboard('{Enter}');
				await vi.waitFor(() => expect(elPopover.isConnected).toBe(false));
			});
		});
	});

	describe('codeChallengeButtonsPlacement', () => {
		test("'start' should place the buttons before the input and focus the audio button", async () => {
			const { elInput, elPopover } = await openCodeChallenge({
				codeChallengeButtonsPlacement: 'start'
			});
			const row = [...elPopover.querySelector('.altcha-code-challenge-row')!.children];
			expect(row.indexOf(elInput)).toBe(row.length - 1);
			await expectFocus(
				elPopover.querySelector(`button[aria-label="${strings().getAudioChallenge}"]`)!
			);
		});

		test("'start' should focus the input without an audio challenge", async () => {
			const { elInput } = await openCodeChallenge(
				{ codeChallengeButtonsPlacement: 'start' },
				false
			);
			await expectFocus(elInput);
		});

		test("'end' should place the buttons after the input and focus the input", async () => {
			const { elInput, elPopover } = await openCodeChallenge({
				codeChallengeButtonsPlacement: 'end'
			});
			const row = [...elPopover.querySelector('.altcha-code-challenge-row')!.children];
			expect(row.indexOf(elInput)).toBe(0);
			await expectFocus(elInput);
		});
	});

	describe('logo', () => {
		test('should be a decorative icon next to the footer link', async () => {
			await renderWidget();
			const elLogo = await waitForSelector('.altcha-logo');
			expect(elLogo.tagName).toBe('SPAN');
			expect(elLogo.getAttribute('aria-hidden')).toBe('true');
			expect(document.querySelector('a.altcha-logo')).toBeNull();
		});

		test('should be a labelled link opening a new tab when the footer is hidden', async () => {
			await renderWidget({ config: { hideFooter: true } });
			const elLogo = await waitForSelector('a.altcha-logo');
			expect(elLogo.getAttribute('aria-label')).toBe(strings().ariaLinkLabel);
			expect(elLogo.getAttribute('target')).toBe('_blank');
		});
	});

	describe('axe', () => {
		test.each<[string, Partial<Configuration>]>([
			['checkbox', {}],
			['switch', { type: 'switch' }],
			['checkbox without footer', { hideFooter: true }],
			['bar', { display: 'bar' }],
			['floating', { display: 'floating' }]
		])('%s widget should have no violations', async (_, config) => {
			await renderWidget({ config });
			await waitForSelector('.altcha');
			expect(await axeViolations()).toEqual([]);
		});

		test('overlay widget should have no violations', async () => {
			const el = await renderWidget({ config: { display: 'overlay' } });
			el.show();
			await waitForSelector('.altcha-overlay-close');
			expect(await axeViolations()).toEqual([]);
		});

		test.each(['standard', 'overlay', 'bottomsheet'] as const)(
			'%s code challenge should have no violations',
			async (codeChallengeDisplay) => {
				await openCodeChallenge({ codeChallengeDisplay });
				expect(await axeViolations()).toEqual([]);
			}
		);

		test.each([State.VERIFYING, State.VERIFIED, State.EXPIRED, State.ERROR])(
			'%s state should have no violations',
			async (state) => {
				const el = await renderWidget();
				el.setState(state, state === State.ERROR ? 'Verification failed' : null);
				await waitForSelector(`.altcha[data-state="${state}"]`);
				expect(await axeViolations()).toEqual([]);
			}
		);
	});

	describe('theme contrast', () => {
		const canvas = document.createElement('canvas');
		canvas.width = canvas.height = 1;
		const ctx = canvas.getContext('2d', { willReadFrequently: true })!;

		type Rgb = [number, number, number];

		/** Paints `color` over `background` with `alpha` and reads back sRGB */
		function paint(color: string, background: string, alpha = 1): Rgb {
			ctx.globalAlpha = 1;
			ctx.fillStyle = background;
			ctx.fillRect(0, 0, 1, 1);
			ctx.globalAlpha = alpha;
			ctx.fillStyle = color;
			ctx.fillRect(0, 0, 1, 1);
			const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
			return [r, g, b];
		}

		function isTransparent(color: string) {
			ctx.clearRect(0, 0, 1, 1);
			ctx.globalAlpha = 1;
			ctx.fillStyle = color;
			ctx.fillRect(0, 0, 1, 1);
			return ctx.getImageData(0, 0, 1, 1).data[3] === 0;
		}

		function luminance(rgb: Rgb) {
			const [r, g, b] = rgb.map((c) => {
				c /= 255;
				return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
			});
			return 0.2126 * r + 0.7152 * g + 0.0722 * b;
		}

		function contrast(a: Rgb, b: Rgb) {
			const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
			return (hi + 0.05) / (lo + 0.05);
		}

		/** Nearest opaque background behind `el` (including its own) and the opacity in between */
		function backdrop(el: Element) {
			let opacity = 1;
			for (let node: Element | null = el; node; node = node.parentElement) {
				const computed = getComputedStyle(node);
				if (!isTransparent(computed.backgroundColor)) {
					return { color: `rgb(${paint(computed.backgroundColor, 'white').join(' ')})`, opacity };
				}
				opacity *= Number(computed.opacity);
			}
			return { color: 'white', opacity };
		}

		function textContrast(el: Element, color = getComputedStyle(el).color) {
			const { color: background, opacity } = backdrop(el);
			return contrast(paint(color, background, opacity), paint(background, 'white'));
		}

		/** Control boundary: its border or its fill must stand out from the surrounding background */
		function boundaryContrast(el: Element) {
			const computed = getComputedStyle(el);
			const outside = paint(backdrop(el.parentElement!).color, 'white');
			const fill = isTransparent(computed.backgroundColor)
				? outside
				: paint(computed.backgroundColor, 'white');
			return Math.max(
				contrast(paint(computed.borderTopColor, 'white'), outside),
				contrast(fill, outside)
			);
		}

		function measure(popover: HTMLElement): [string, number, number][] {
			const input = popover.querySelector<HTMLInputElement>('.altcha-code-challenge input')!;
			const inputBackground = paint(getComputedStyle(input).backgroundColor, 'white');
			const placeholder = paint(getComputedStyle(input, '::placeholder').color, 'white');
			return [
				[
					'instruction text',
					textContrast(popover.querySelector('.altcha-code-challenge-text')!),
					4.5
				],
				['input text', textContrast(input), 4.5],
				['input placeholder', contrast(placeholder, inputBackground), 4.5],
				['input boundary', boundaryContrast(input), 3],
				[
					'audio and reload icons',
					textContrast(popover.querySelector('.altcha-code-challenge-row button')!),
					3
				],
				['Verify button text', textContrast(popover.querySelector('button[type="submit"]')!), 4.5],
				[
					'Cancel button text',
					textContrast(
						popover.querySelector('.altcha-code-challenge-buttons .altcha-button-secondary')!
					),
					4.5
				],
				[
					'checkbox label',
					textContrast(document.querySelector('.altcha-checkbox-wrap label')!),
					4.5
				],
				[
					'checkbox boundary',
					boundaryContrast(document.querySelector('.altcha-checkbox input')!),
					3
				],
				['footer text', textContrast(document.querySelector('.altcha-footer')!), 4.5]
			];
		}

		beforeAll(() => {
			const style = document.createElement('style');
			style.textContent = Object.values(themes).join('\n');
			document.head.append(style);
		});

		const themeNames = [
			undefined,
			...Object.keys(themes).map((path) => path.replace(/^.*\/(.+)\.css$/, '$1'))
		];

		test.each(themeNames)(
			'%s theme should meet WCAG AA contrast in both color schemes',
			async (theme) => {
				const attributes = theme ? { theme } : undefined;
				const failures: string[] = [];
				const collect = (scheme: string, results: [string, number, number][]) => {
					for (const [name, ratio, min] of results) {
						if (ratio < min) {
							failures.push(`${scheme}: ${name} ${ratio.toFixed(2)} < ${min}`);
						}
					}
				};

				const elSwitch = await renderWidget({ attributes, config: { type: 'switch' } });
				for (const scheme of ['light', 'dark']) {
					elSwitch.style.colorScheme = scheme;
					const toggle = await waitForSelector('.altcha-switch-toggle');
					const knob = paint(getComputedStyle(toggle).backgroundColor, 'white');
					const track = paint(backdrop(toggle.parentElement!).color, 'white');
					collect(scheme, [['switch toggle', contrast(knob, track), 3]]);
				}

				// Resting state: focus styles (primary border, focus ring) are not under test
				const el = await renderWidget({
					attributes,
					config: { challenge: audioChallenge, disableAutoFocus: true }
				});
				await userEvent.click(await waitForSelector('.altcha-checkbox input'));
				const elInput = await waitForSelector('.altcha-code-challenge input');
				const elPopover = elInput.closest<HTMLElement>('.altcha-popover')!;
				(document.activeElement as HTMLElement | null)?.blur();
				const scanSchemes = async (label: string) => {
					for (const scheme of ['light', 'dark']) {
						el.style.colorScheme = scheme;
						if (label === 'code challenge') {
							collect(scheme, measure(elPopover));
						}
						for (const violation of await axeViolations(['color-contrast'])) {
							failures.push(`${scheme} ${label}: ${violation}`);
						}
					}
				};
				await scanSchemes('code challenge');
				// Status texts use their own colors (error, success)
				for (const state of [State.ERROR, State.VERIFIED]) {
					el.setState(state, state === State.ERROR ? 'Verification failed' : null);
					await waitForSelector(`.altcha[data-state="${state}"]`);
					await scanSchemes(state);
				}

				expect(failures).toEqual([]);
			}
		);
	});
});
