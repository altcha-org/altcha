<script lang="ts">
	import { onMount } from 'svelte';
	import { createChallenge } from '../../pow';
	import * as argon2id from '../../algorithms/argon2id';
	import * as pbkdf2 from '../../algorithms/pbkdf2';
	import * as sha from '../../algorithms/sha';
	import * as scrypt from '../../algorithms/scrypt';
	import {
		State,
		type Challenge,
		type CreateChallengeOptions,
		type CodeChallenge,
		type Solution
	} from '../../types/';
	import Options from '../components/Options.svelte';
	import { log } from '../helpers';
	import { ALGOS } from '../tests';
	import { getDefaultWidgetOptions, widgetOptions, submitUrl } from '../stores';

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

	const languages = [
		'en',
		'ar',
		'bg',
		'be',
		'bs',
		'ca',
		'cs',
		'da',
		'de',
		'el',
		'es-es',
		'es-419',
		'et',
		'eu',
		'fa',
		'lb',
		'fi',
		'fr-ca',
		'fr-fr',
		'ga',
		'hr',
		'hu',
		'is',
		'it',
		'lt',
		'lv',
		'mt',
		'nb',
		'nl',
		'pl',
		'pt-pt',
		'pt-br',
		'ro',
		'ru',
		'sk',
		'sl',
		'sq',
		'sr',
		'sv',
		'tr',
		'uk',
		'af',
		'am',
		'sw',
		'yo',
		'bn',
		'he',
		'hi',
		'id',
		'ja',
		'ko',
		'kk',
		'mr',
		'ta',
		'te',
		'th',
		'ur',
		'uz',
		'vi',
		'zh-cn',
		'zh-tw'
	].sort();
	const themes = ['aqua', 'business', 'caramel', 'cupcake', 'cyberpunk', 'lime', 'wireframe'];

	let challenge = $state<Challenge | string>();
	let codeChallenge = $state<CodeChallenge>();
	let payload = $state<string | null>(null);
	let solution = $state<Solution | null>(null);
	let tab = $state<string>('widget');
	let widgetState = $state<State>(State.UNVERIFIED);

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

	function getAlgorithmOptions(alg: string): Partial<CreateChallengeOptions> {
		switch (alg) {
			case 'ARGON2ID':
				return {
					deriveKey: argon2id.deriveKey
				};
			case 'SHA-256':
			case 'SHA-384':
			case 'SHA-512':
				return {
					deriveKey: sha.deriveKey
				};
			case 'PBKDF2/SHA-256':
			case 'PBKDF2/SHA-384':
			case 'PBKDF2/SHA-512':
				return {
					deriveKey: pbkdf2.deriveKey
				};
			case 'SCRYPT':
				return {
					deriveKey: scrypt.deriveKey
				};
			default:
				throw new Error(`Unsupported algorithm ${alg}.`);
		}
	}

	const onAlgorithmChange = () => {
		switch ($widgetOptions.algorithm) {
			case 'ARGON2ID':
				$widgetOptions.cost = 2;
				$widgetOptions.keyLength = 32;
				$widgetOptions.memoryCost = 65_536;
				$widgetOptions.counter = 100;
				$widgetOptions.parallelism = 1;
				break;
			case 'SCRYPT':
				$widgetOptions.cost = 65_536;
				$widgetOptions.keyLength = 32;
				$widgetOptions.memoryCost = 8;
				$widgetOptions.counter = 100;
				$widgetOptions.parallelism = 1;
				break;
			case 'SHA-256':
			case 'SHA-384':
			case 'SHA-512':
				$widgetOptions.cost = 1_000;
				$widgetOptions.memoryCost = undefined;
				$widgetOptions.parallelism = undefined;
				$widgetOptions.counter = 1_000;
				if ($widgetOptions.algorithm.endsWith('SHA-256')) {
					$widgetOptions.keyLength = 32;
				} else if ($widgetOptions.algorithm.endsWith('SHA-384')) {
					$widgetOptions.keyLength = 48;
				} else if ($widgetOptions.algorithm.endsWith('SHA-512')) {
					$widgetOptions.keyLength = 64;
				}
				break;
			default:
				$widgetOptions.cost = 5_000;
				$widgetOptions.keyLength = 32;
				$widgetOptions.memoryCost = undefined;
				$widgetOptions.parallelism = undefined;
				$widgetOptions.counter = 5_000;
				break;
		}
	};

	async function onChallengeOptionsChange() {
		if (!$widgetOptions.mockChallenge) {
			challenge = $widgetOptions.challenge;
		} else {
			challenge = await createChallenge({
				...$widgetOptions,
				...getAlgorithmOptions($widgetOptions.algorithm),
				counter: $widgetOptions.randomEffort ? undefined : $widgetOptions.counter,
				hmacKeySignatureSecret: $widgetOptions.hmacKeySignatureSecret,
				hmacSignatureSecret: $widgetOptions.hmacSignatureSecret
			} as CreateChallengeOptions);
			if ($widgetOptions.mockCodeChallenge) {
				codeChallenge = {
					image:
						'data:image/jpeg;base64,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',
					audio: '/code-challenge-en.wav',
					length: 5
				};
			} else {
				codeChallenge = undefined;
			}
		}
	}

	function onResetOptions() {
		if (confirm('Reset settings?')) {
			$widgetOptions = getDefaultWidgetOptions();
			onChallengeOptionsChange();
		}
	}
</script>

<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
	<div class="bg-base-200 border-base-content/20 flex flex-col gap-3 rounded-lg border p-3 lg:p-12">
		<form class="flex flex-col gap-3" method="post" action={$submitUrl}>
			<div class="font-medium">Example Form</div>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">Submit URL</legend>
				<label class="input w-full">
					<input
						type="text"
						class="grow"
						name="url"
						aria-label="Submit URL"
						placeholder="https://..."
						bind:value={$submitUrl}
						defaultValue={'https://httpbin.org/post'}
					/>
					<span class="badge badge-neutral badge-xs">POST</span>
				</label>
			</fieldset>

			<altcha-widget
				onstatechange={(ev: CustomEvent<any>) => {
					payload = ev.detail.payload;
					solution = ev.detail.solution;
					widgetState = ev.detail.state;
				}}
			></altcha-widget>

			<div class="flex gap-3">
				<button type="submit" class="btn btn-primary">Submit</button>
				<button type="reset" class="btn btn-ghost">Reset</button>
			</div>

			<div class="text-sm opacity-70">
				State: <span class="font-bold">{widgetState}</span>
			</div>
		</form>
	</div>

	<div class="border-base-content/20 flex flex-col gap-3 rounded-lg border p-3">
		<div class="bg-base-200 flex flex-wrap items-center gap-3 rounded-md">
			<div role="tablist" class="tabs tabs-border grow">
				<button
					type="button"
					role="tab"
					class="tab"
					class:tab-active={tab === 'widget'}
					onclick={() => (tab = 'widget')}>Widget</button
				>
				<button
					type="button"
					role="tab"
					class="tab"
					class:tab-active={tab === 'challenge'}
					onclick={() => (tab = 'challenge')}>Challenge</button
				>
				<button
					type="button"
					role="tab"
					class="tab"
					class:tab-active={tab === 'customization'}
					onclick={() => (tab = 'customization')}>Customization</button
				>
			</div>

			<div>
				<button type="button" class="btn btn-ghost btn-sm" onclick={() => onResetOptions()}>
					<span class="lg:hidden">R</span>
					<span class="hidden lg:inline-block">Reset options</span>
				</button>
			</div>
		</div>

		{#if tab === 'widget'}
			<Options
				title="Basic Options"
				options={{
					type: {
						label: 'type',
						type: 'string',
						options: ['checkbox', 'native', 'switch']
					},
					display: {
						label: 'display',
						type: 'string',
						options: ['standard', 'bar', 'floating', 'overlay', 'invisible'],
						onChange: () => {
							if ($widgetOptions.display !== 'standard') {
								$widgetOptions.auto = 'onsubmit';
								$widgetOptions.codeChallengeDisplay = 'bottomsheet';
							} else {
								$widgetOptions.auto = 'off';
							}
						}
					},
					codeChallengeDisplay: {
						label: 'codeChallengeDisplay',
						type: 'string',
						options: ['standard', 'bottomsheet', 'overlay']
					},
					auto: {
						label: 'auto',
						type: 'string',
						options: ['off', 'onfocus', 'onload', 'onsubmit']
					}
				}}
				bind:value={$widgetOptions}
			/>

			<Options
				title="Testing"
				options={{
					debug: {
						label: 'debug',
						type: 'boolean'
					},
					mockError: {
						label: 'mockError',
						type: 'boolean'
					}
				}}
				bind:value={$widgetOptions}
			/>
		{:else if tab === 'customization'}
			<Options
				title="Language & Theme"
				options={{
					language: {
						label: 'language',
						type: 'string',
						options: languages
					},
					theme: {
						label: 'theme',
						type: 'string',
						options: ['default', ...themes]
					}
				}}
				bind:value={$widgetOptions}
			/>

			<Options
				title="Branding"
				options={{
					hideFooter: {
						label: 'hideFooter',
						type: 'boolean'
					},
					hideLogo: {
						label: 'hideLogo',
						type: 'boolean'
					}
				}}
				bind:value={$widgetOptions}
			/>
		{:else if tab === 'challenge'}
			<Options
				onChange={onChallengeOptionsChange}
				options={{
					challenge: {
						label: `challenge`,
						isDisabled: ({ mockChallenge }) => mockChallenge,
						type: 'string'
					},
					mockChallenge: {
						label: 'mockChallenge',
						type: 'boolean'
					},
					algorithm: {
						default: 'PBKDF2/SHA-256',
						label: `algorithm`,
						type: 'string',
						isDisabled: ({ mockChallenge }) => !mockChallenge,
						onChange: onAlgorithmChange,
						options: ALGOS
					},
					cost: {
						default: 5_000,
						isDisabled: ({ mockChallenge }) => !mockChallenge,
						label: `cost`,
						type: 'number'
					},
					memoryCost: {
						default: 0,
						isDisabled: ({ algorithm, mockChallenge }) =>
							!mockChallenge || !['ARGON2ID', 'SCRYPT'].includes(algorithm),
						label: `memoryCost`,
						type: 'number'
					},
					parallelism: {
						default: 1,
						isDisabled: ({ algorithm, mockChallenge }) =>
							!mockChallenge || !['ARGON2ID', 'SCRYPT'].includes(algorithm),
						label: `parallelism`,
						type: 'number'
					},
					counter: {
						default: 5_000,
						isDisabled: ({ mockChallenge, randomEffort }) => !mockChallenge || !!randomEffort,
						label: `counter`,
						type: 'number'
					},
					hmacKey: {
						default: 'secret.key',
						label: 'hmacKey',
						isDisabled: ({ mockChallenge }) => !mockChallenge,
						onChange: onChallengeOptionsChange,
						type: 'string'
					},
					randomEffort: {
						label: 'randomEffort',
						isDisabled: ({ mockChallenge }) => !mockChallenge,
						onChange: onChallengeOptionsChange,
						type: 'boolean'
					},
					mockCodeChallenge: {
						label: 'mockCodeChallenge',
						isDisabled: ({ mockChallenge }) => !mockChallenge,
						onChange: onChallengeOptionsChange,
						type: 'boolean'
					}
				}}
				bind:value={$widgetOptions}
			/>
		{/if}
	</div>
</div>
