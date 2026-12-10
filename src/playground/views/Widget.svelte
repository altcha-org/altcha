<script lang="ts">
	import { onMount } from 'svelte';
	import { get } from 'svelte/store';
	import { createChallenge } from '../../pow';
	import {
		State,
		type Challenge,
		type CreateChallengeOptions,
		type CodeChallenge,
		type Solution,
		type WidgetMethods
	} from '../../types/';
	import Options from '../components/Options.svelte';
	import PayloadInspector from '../components/PayloadInspector.svelte';
	import SnippetPanel from '../components/SnippetPanel.svelte';
	import Badge from '../components/ui/Badge.svelte';
	import Card from '../components/ui/Card.svelte';
	import Icon from '../components/ui/Icon.svelte';
	import Segmented from '../components/ui/Segmented.svelte';
	import { log, logEvent, stateTone } from '../helpers';
	import {
		ALGOS,
		MEMORY_HARD_ALGOS,
		applyAlgorithmDefaults,
		getDeriveKeyFunction
	} from '../algorithms';
	import { MOCK_CODE_CHALLENGE } from '../mock-code-challenge';
	import { getDefaultWidgetOptions, widgetOptions, submitUrl } from '../stores';
	import type { WidgetOptions } from '../types';

	// I18n
	import '../../i18n/all';

	// Themes
	import '../../themes/aqua.css';
	import '../../themes/business.css';
	import '../../themes/caramel.css';
	import '../../themes/cupcake.css';
	import '../../themes/cyberpunk.css';
	import '../../themes/lime.css';
	import '../../themes/wireframe.css';

	const languages = Object.keys(get(globalThis.$altcha.i18n.store)).sort();
	const themes = ['aqua', 'business', 'caramel', 'cupcake', 'cyberpunk', 'lime', 'wireframe'];

	let challenge = $state<Challenge | string>();
	let codeChallenge = $state<CodeChallenge>();
	let elWidget = $state<HTMLElement & WidgetMethods>();
	let payload = $state<string | null>(null);
	let solution = $state<Solution | null>(null);
	let tab = $state<string>('widget');
	let inspectorTab = $state<string>('payload');
	let widgetState = $state<State>(State.UNVERIFIED);

	const isMock = (o: WidgetOptions) => o.mockChallenge;
	const isMemoryHard = (o: WidgetOptions) => MEMORY_HARD_ALGOS.includes(o.algorithm);

	$effect(() => {
		if (challenge) {
			log('Challenge', challenge);
		}
	});

	$effect(() => {
		if (solution) {
			log('Solution', solution);
		}
	});

	$effect(() => {
		if (payload) {
			log('Payload', payload);
		}
	});

	$effect(() => {
		globalThis.$altcha.defaults.set({
			...$widgetOptions,
			challenge: challenge || null,
			codeChallenge: codeChallenge || null
		});
	});

	$effect(() => {
		document.body.setAttribute('data-altcha-theme', $widgetOptions.theme);
	});

	// The playground scrolls inside <main>, not the document, so the widget's document scroll
	// listener never fires; forward the container's scrolls to reposition floating UI and popovers
	$effect(() => {
		const widget = elWidget;
		const elScroll = widget?.closest('main');
		if (!widget || !elScroll) {
			return;
		}
		const onScroll = () => widget.updateUI();
		elScroll.addEventListener('scroll', onScroll, { passive: true });
		return () => elScroll.removeEventListener('scroll', onScroll);
	});

	onMount(() => {
		globalThis.$altcha.defaults.set('verifyFunction', async (payload, code) => {
			await new Promise((resolve) => setTimeout(resolve, 300));
			if (code && code.toLowerCase() !== '74539') {
				return {
					reason: 'Wrong verification code entered.'
				};
			}
			console.warn('Calling mock server verification (verifyFunction)');
			return {
				payload: '',
				signature: '',
				verified: true,
				algorithm: '',
				verificationData: ''
			};
		});
		onChallengeOptionsChange();
	});

	async function onChallengeOptionsChange() {
		const o = $widgetOptions;
		if (!o.mockChallenge) {
			challenge = o.challenge;
			return;
		}
		try {
			challenge = await createChallenge({
				...o,
				deriveKey: getDeriveKeyFunction(o.algorithm),
				counter: o.randomEffort ? undefined : o.counter,
				keyPrefix: o.randomEffort ? o.keyPrefix : undefined,
				expiresAt:
					o.expireSeconds > 0 ? Math.floor(Date.now() / 1000) + o.expireSeconds : undefined,
				hmacKeySignatureSecret: o.hmacKeySignatureSecret,
				hmacSignatureSecret: o.hmacSignatureSecret
			} as CreateChallengeOptions);
			codeChallenge = o.mockCodeChallenge ? MOCK_CODE_CHALLENGE : undefined;
		} catch (err) {
			log(String(err), undefined, 'error');
		}
	}

	function onResetOptions() {
		if (confirm('Reset settings?')) {
			$widgetOptions = getDefaultWidgetOptions();
			onChallengeOptionsChange();
		}
	}
</script>

<div class="flex flex-col gap-6">
	<div>
		<h1 class="text-2xl font-semibold tracking-tight">Widget</h1>
		<p class="text-muted mt-1">
			Configure the widget and watch it solve a locally generated challenge in real time.
		</p>
	</div>

	<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
		<div class="flex min-w-0 flex-col gap-6 lg:col-span-7">
			<Card title="Preview" padded={false}>
				{#snippet actions()}
					<Badge tone={stateTone(widgetState)} dot pulse={widgetState === State.VERIFYING}>
						{widgetState}
					</Badge>
					<button
						type="button"
						class="ui-btn ui-btn-sm ui-btn-ghost"
						onclick={(ev) => {
							// Keep the click from reaching the widget's outside-click handler, which would
							// hide the floating UI right after `show()`
							ev.stopPropagation();
							// `verify()` doesn't change visibility; bar/floating/overlay start hidden
							elWidget?.show();
							elWidget?.verify().catch((err) => log(String(err), undefined, 'error'));
						}}
					>
						<Icon name="play" class="size-3.5" />
						Verify
					</button>
					<button
						type="button"
						class="ui-btn ui-btn-sm ui-btn-ghost"
						onclick={() => elWidget?.reset()}
					>
						<Icon name="rotate-ccw" class="size-3.5" />
						Reset
					</button>
				{/snippet}

				<div class="ui-stage flex min-h-[22rem] items-center justify-center p-6 lg:p-10">
					<form
						class="border-line bg-surface flex w-full max-w-sm flex-col gap-4 rounded-xl border p-5 shadow-sm"
						method="post"
						action={$submitUrl}
						target="_blank"
					>
						<label class="flex flex-col gap-1.5">
							<span class="text-sm font-medium">Email</span>
							<input type="email" name="email" class="ui-input" placeholder="you@example.com" />
						</label>

						<label class="flex flex-col gap-1.5">
							<span class="text-sm font-medium">Message</span>
							<textarea name="message" class="ui-input" rows="3"></textarea>
						</label>

						<altcha-widget
							bind:this={elWidget}
							style:--altcha-max-width={$widgetOptions.display === 'standard' ? '100%' : undefined}
							onload={() => logEvent('load')}
							onstatechange={(ev) => {
								logEvent('statechange', ev.detail);
								payload = ev.detail.payload ?? null;
								solution = (ev.detail as { solution?: Solution }).solution ?? null;
								widgetState = ev.detail.state;
							}}
							onverified={(ev) => logEvent('verified', ev.detail)}
							oncodechallenge={(ev) => logEvent('codechallenge', ev.detail)}
							onexpired={(ev) => {
								logEvent('expired', ev.detail);
								onChallengeOptionsChange();
							}}
							onserververification={(ev) => logEvent('serververification', ev.detail)}
							onoutofmemory={(ev) => logEvent('outofmemory', ev.detail)}
						></altcha-widget>

						<div class="flex gap-2">
							<button type="submit" class="ui-btn ui-btn-primary">Submit</button>
							<button type="reset" class="ui-btn ui-btn-ghost">Reset</button>
						</div>
					</form>
				</div>

				<div class="border-line text-muted flex items-center gap-2 border-t px-4 py-2 text-xs">
					<span class="shrink-0">Form action</span>
					<Badge>POST</Badge>
					<input
						type="text"
						class="ui-input h-8 text-xs"
						aria-label="Form action URL"
						placeholder="https://..."
						bind:value={$submitUrl}
					/>
				</div>
			</Card>

			<Card title="Inspector">
				{#snippet actions()}
					<Segmented
						size="sm"
						label="Inspector view"
						items={[
							{ value: 'payload', label: 'Payload' },
							{ value: 'code', label: 'Code' }
						]}
						bind:value={inspectorTab}
					/>
				{/snippet}

				{#if inspectorTab === 'payload'}
					<PayloadInspector {payload} options={$widgetOptions} />
				{:else}
					<SnippetPanel options={$widgetOptions} />
				{/if}
			</Card>
		</div>

		<div class="min-w-0 self-start lg:sticky lg:top-0 lg:col-span-5">
			<Card title="Configuration">
				{#snippet actions()}
					<button
						type="button"
						class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
						aria-label="Reset options"
						title="Reset options"
						onclick={onResetOptions}
					>
						<Icon name="rotate-ccw" />
					</button>
				{/snippet}

				<div class="flex flex-col gap-4">
					<Segmented
						label="Configuration section"
						items={[
							{ value: 'widget', label: 'Widget' },
							{ value: 'challenge', label: 'Challenge' },
							{ value: 'appearance', label: 'Appearance' }
						]}
						bind:value={tab}
					/>

					{#if tab === 'widget'}
						<div class="border-line border-t pt-4">
							<Options
								title="Behavior"
								options={{
									type: {
										label: 'type',
										type: 'string',
										options: ['checkbox', 'native', 'switch'],
										description: 'The visual style of the interaction element.'
									},
									display: {
										label: 'display',
										type: 'string',
										options: ['standard', 'bar', 'floating', 'overlay', 'invisible'],
										description: 'The visual layout mode of the widget.',
										onChange: () => {
											if ($widgetOptions.display !== 'standard') {
												$widgetOptions.auto = 'onsubmit';
												$widgetOptions.codeChallengeDisplay = 'bottomsheet';
											} else {
												$widgetOptions.auto = 'off';
											}
										}
									},
									auto: {
										label: 'auto',
										type: 'string',
										options: ['off', 'onfocus', 'onload', 'onsubmit'],
										description: 'Determines when verification triggers automatically.'
									},
									codeChallengeDisplay: {
										label: 'codeChallengeDisplay',
										type: 'string',
										options: ['standard', 'bottomsheet', 'overlay'],
										description: 'The UI layout used for the code-challenge modal.'
									},
									codeChallengeButtonsPlacement: {
										label: 'codeChallengeButtonsPlacement',
										type: 'string',
										options: ['end', 'start'],
										description:
											'Position of the audio and reload buttons relative to the code input in the code-challenge modal.'
									},
									barPlacement: {
										label: 'barPlacement',
										type: 'string',
										options: ['bottom', 'top'],
										isDisabled: ({ display }) => display !== 'bar',
										description: 'Vertical position of the widget when display is set to bar.'
									},
									floatingPlacement: {
										label: 'floatingPlacement',
										type: 'string',
										options: ['auto', 'bottom', 'top'],
										isDisabled: ({ display }) => display !== 'floating',
										description: 'Preferred position of the floating widget relative to the anchor.'
									},
									minDuration: {
										label: 'minDuration',
										type: 'number',
										description:
											'The minimum verification time in milliseconds (adds an artificial delay if the PoW is faster).'
									},
									workers: {
										label: 'workers',
										type: 'number',
										description:
											'The number of Web Workers to spawn for proof-of-work calculations.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>

						<div class="border-line border-t pt-4">
							<Options
								title="Testing"
								options={{
									debug: {
										label: 'debug',
										type: 'boolean',
										description: 'Enables verbose logging in the browser console for debugging.'
									},
									test: {
										label: 'test',
										type: 'boolean',
										description: 'Mocks a successful verification.'
									},
									mockError: {
										label: 'mockError',
										type: 'boolean',
										description:
											'Forces the widget into a failed state with a mock error for UI testing.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>
					{:else if tab === 'challenge'}
						<div class="border-line border-t pt-4">
							<Options
								title="Source"
								onChange={onChallengeOptionsChange}
								options={{
									mockChallenge: {
										label: 'mockChallenge',
										type: 'boolean',
										description:
											'Generate challenges locally in the browser instead of fetching from a server.'
									},
									challenge: {
										label: 'challenge',
										type: 'string',
										placeholder: 'https://example.com/altcha/challenge',
										isDisabled: isMock,
										description: 'Challenge endpoint URL, used when mockChallenge is off.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>

						<div class="border-line border-t pt-4">
							<Options
								title="Proof of work"
								onChange={onChallengeOptionsChange}
								disabled={!$widgetOptions.mockChallenge}
								options={{
									algorithm: {
										label: 'algorithm',
										type: 'string',
										options: ALGOS,
										description: 'Key derivation function.',
										onChange: () => {
											applyAlgorithmDefaults($widgetOptions);
											$widgetOptions = $widgetOptions;
										}
									},
									cost: {
										label: 'cost',
										type: 'number',
										description: 'KDF iterations / cost factor.'
									},
									memoryCost: {
										label: 'memoryCost',
										type: 'number',
										isDisabled: (o) => !isMemoryHard(o),
										description: 'Memory parameter (Argon2id: KiB, Scrypt: block size r).'
									},
									parallelism: {
										label: 'parallelism',
										type: 'number',
										isDisabled: (o) => !isMemoryHard(o),
										description: 'Parallelism lanes (Argon2id/Scrypt).'
									},
									randomEffort: {
										label: 'randomEffort',
										type: 'boolean',
										description:
											'Probabilistic mode: search for keyPrefix instead of a secret counter.'
									},
									counter: {
										label: 'counter',
										type: 'number',
										isDisabled: ({ randomEffort }) => !!randomEffort,
										description: 'Deterministic mode: the secret counter the client must reach.'
									},
									keyPrefix: {
										label: 'keyPrefix',
										type: 'string',
										isDisabled: ({ randomEffort }) => !randomEffort,
										description: 'Hex prefix the derived key must start with (probabilistic mode).'
									},
									expireSeconds: {
										label: 'expireSeconds',
										type: 'number',
										description: 'Challenge lifetime in seconds; 0 disables expiration.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>

						<div class="border-line border-t pt-4">
							<Options
								title="Signing"
								onChange={onChallengeOptionsChange}
								disabled={!$widgetOptions.mockChallenge}
								options={{
									hmacSignatureSecret: {
										label: 'hmacSignatureSecret',
										type: 'string',
										description: 'Secret used to sign the challenge parameters.'
									},
									hmacKeySignatureSecret: {
										label: 'hmacKeySignatureSecret',
										type: 'string',
										description: 'Secret used to sign the derived key (deterministic mode).'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>

						<div class="border-line border-t pt-4">
							<Options
								title="Code challenge"
								onChange={onChallengeOptionsChange}
								disabled={!$widgetOptions.mockChallenge}
								options={{
									mockCodeChallenge: {
										label: 'mockCodeChallenge',
										type: 'boolean',
										description:
											'Show an image/audio code challenge after PoW. Correct code: 74539.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>
					{:else if tab === 'appearance'}
						<div class="border-line border-t pt-4">
							<Options
								title="Language & theme"
								options={{
									language: {
										label: 'language',
										type: 'string',
										options: languages,
										description:
											'The ISO alpha-2 language code for localization (requires corresponding i18n file).'
									},
									theme: {
										label: 'theme',
										type: 'string',
										options: ['default', ...themes],
										description: 'Built-in widget theme (altcha/themes/<theme>.css).'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>

						<div class="border-line border-t pt-4">
							<Options
								title="Branding"
								options={{
									hideLogo: {
										label: 'hideLogo',
										type: 'boolean',
										description: 'Hides the ALTCHA logo icon.'
									},
									hideFooter: {
										label: 'hideFooter',
										type: 'boolean',
										description: 'Hides the "ALTCHA" attribution link.'
									}
								}}
								bind:value={$widgetOptions}
							/>
						</div>
					{/if}
				</div>
			</Card>
		</div>
	</div>
</div>
