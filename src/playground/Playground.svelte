<script lang="ts">
	import '../global';
	import { onMount } from 'svelte';
	import PowView from './views/Pow.svelte';
	import WidgetView from './views/Widget.svelte';
	import AboutView from './views/About.svelte';
	import PluginsView from './views/Plugins.svelte';
	import Console from './components/Console.svelte';
	import Badge from './components/ui/Badge.svelte';
	import Icon, { type IconName } from './components/ui/Icon.svelte';
	import { ALGOS, getWorkerClass } from './algorithms';
	import { hookConsoleLog, log } from './helpers';
	import { theme } from './stores';
	import { injectCss } from '../helpers';
	import css from '../widget.scss?inline';
	import './playground.css';
	import '../i18n/en';
	import '../plugins/obfuscation.plugin';
	import '../Widget.svelte';

	const routes = ['widget', 'pow', 'plugins', 'about'];
	const navLinks = [
		{ route: 'widget', label: 'Widget' },
		{ route: 'pow', label: 'PoW Lab' },
		{ route: 'plugins', label: 'Plugins' },
		{ route: 'about', label: 'How it works' }
	];
	const themeOrder = ['system', 'light', 'dark'] as const;
	const themeIcons: Record<(typeof themeOrder)[number], IconName> = {
		system: 'monitor',
		light: 'sun',
		dark: 'moon'
	};
	const themeLabels = { system: 'System', light: 'Light', dark: 'Dark' };

	let tab = $state('');
	let elMain = $state<HTMLElement>();

	$effect(() => {
		if ($theme === 'system') {
			delete document.documentElement.dataset.theme;
		} else {
			document.documentElement.dataset.theme = $theme;
		}
	});

	onMount(() => {
		hookConsoleLog();
		injectCss(css);

		for (const alg of ALGOS) {
			globalThis.$altcha.algorithms.set(alg, () => new (getWorkerClass(alg))());
		}

		onHashChange();

		log(`User Agent: ${navigator.userAgent}`);
		log(`Hardware Concurrency: ${navigator.hardwareConcurrency}`);
	});

	function onHashChange() {
		const route = location.hash.substring(1).replace(/^\//, '').split('?')[0];
		if (!routes.includes(route)) {
			location.hash = '/widget';
			return;
		}
		tab = route;
		elMain?.scrollTo({ top: 0 });
	}

	function cycleTheme() {
		$theme = themeOrder[(themeOrder.indexOf($theme) + 1) % themeOrder.length];
	}
</script>

<svelte:window onhashchange={onHashChange} />

{#snippet nav(cls: string)}
	<nav aria-label="Main" class={cls}>
		{#each navLinks as link (link.route)}
			{@const active = tab === link.route}
			<a
				href="#/{link.route}"
				aria-current={active ? 'page' : undefined}
				class="hover:bg-subtle hover:text-fg shrink-0 rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors {active
					? 'bg-subtle text-fg font-medium'
					: 'text-muted'}"
			>
				{link.label}
			</a>
		{/each}
	</nav>
{/snippet}

<div class="flex h-dvh flex-col">
	<header class="border-line bg-surface/80 z-40 shrink-0 border-b backdrop-blur">
		<div class="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 lg:px-6">
			<a href="#/widget" class="flex shrink-0 items-center gap-2">
				<svg
					class="size-7"
					viewBox="0 0 249 249"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					aria-hidden="true"
				>
					<rect width="249" height="249" rx="124.5" fill="#1D1DC9" />
					<path
						d="M44.6127 192.313C81.9557 236.946 148.306 242.768 192.81 205.316C214.291 187.239 226.755 162.386 229.705 136.489L209.228 129.015C208.02 151.533 197.871 173.513 179.287 189.153C143.684 219.114 90.6038 214.457 60.729 178.75C30.8544 143.043 35.4983 89.8088 71.1015 59.8473C106.705 29.8856 159.785 34.5432 189.66 70.2499C198.584 80.9159 204.428 93.1458 207.286 105.852L229.884 114.101C227.884 93.6669 219.929 73.6035 205.776 56.6874C168.433 12.054 102.082 6.23255 57.5783 43.6841C13.0743 81.136 7.26936 147.679 44.6127 192.313Z"
						fill="white"
					/>
					<path
						d="M57.5783 43.6841C37.4385 60.6325 25.2241 83.5385 21.347 107.676L41.5288 115.423C43.7807 94.5209 53.775 74.4282 71.1015 59.8473C106.705 29.8856 159.785 34.5432 189.66 70.2499L165.485 90.5937L230 115.36C228.208 94.4917 220.22 73.9505 205.776 56.6874C168.433 12.054 102.082 6.23255 57.5783 43.6841Z"
						fill="white"
					/>
					<path
						d="M93.6368 124.5H72.5984C72.5984 153.632 96.1465 177.249 125.194 177.249C154.242 177.249 177.79 153.632 177.79 124.5H156.752C156.752 141.98 142.624 156.149 125.194 156.149C107.765 156.149 93.6368 141.98 93.6368 124.5Z"
						fill="white"
					/>
				</svg>
				<span class="font-semibold">ALTCHA</span>
				<span class="text-muted hidden sm:inline">Playground</span>
				{#if ALTCHA_VERSION}
					<span class="hidden sm:inline-flex"><Badge>v{ALTCHA_VERSION}</Badge></span>
				{/if}
			</a>

			{@render nav('mx-auto hidden items-center gap-1 md:flex')}

			<div class="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
				<a
					href="https://altcha.org/docs/integration/widget/"
					target="_blank"
					rel="noopener"
					class="ui-btn ui-btn-ghost ui-btn-sm"
				>
					Docs
					<Icon name="external-link" class="size-3.5" />
				</a>
				<a
					href="https://github.com/altcha-org/altcha"
					target="_blank"
					rel="noopener"
					class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
					aria-label="GitHub"
					title="GitHub"
				>
					<Icon name="github" />
				</a>
				<button
					type="button"
					class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
					aria-label="Theme: {themeLabels[$theme]}"
					title="Theme: {themeLabels[$theme]}"
					onclick={cycleTheme}
				>
					<Icon name={themeIcons[$theme]} />
				</button>
			</div>
		</div>

		{@render nav('flex items-center gap-1 overflow-x-auto px-4 pb-2 md:hidden')}
	</header>

	<main bind:this={elMain} class="grow overflow-auto">
		<div class="mx-auto max-w-7xl px-4 py-6 lg:px-6 lg:py-8">
			{#if tab === 'widget'}
				<WidgetView />
			{:else if tab === 'plugins'}
				<PluginsView />
			{:else if tab === 'pow'}
				<PowView />
			{:else if tab === 'about'}
				<AboutView />
			{/if}
		</div>
	</main>

	{#if tab !== 'about'}
		<Console />
	{/if}
</div>
