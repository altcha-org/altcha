<script lang="ts">
	import { buildSnippet } from '../snippet';
	import type { WidgetOptions } from '../types';
	import CodeBlock from './ui/CodeBlock.svelte';
	import Segmented from './ui/Segmented.svelte';

	interface Props {
		options: WidgetOptions;
	}

	let { options }: Props = $props();

	let lang = $state('html');

	const snippet = $derived(buildSnippet(options));
</script>

<div class="flex flex-col gap-3">
	<Segmented
		size="sm"
		label="Snippet language"
		items={[
			{ value: 'html', label: 'HTML' },
			{ value: 'js', label: 'JavaScript' }
		]}
		bind:value={lang}
	/>
	{#if lang === 'html'}
		<CodeBlock label="index.html" code={snippet.html} />
	{:else}
		<CodeBlock label="main.js" code={snippet.js} />
	{/if}
	<p class="text-muted text-xs">Generated from the current configuration.</p>
</div>
