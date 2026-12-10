<script lang="ts">
	import { onDestroy } from 'svelte';
	import Icon from './Icon.svelte';

	interface Props {
		code: string;
		label?: string;
		class?: string;
	}

	let { code, label, class: className = '' }: Props = $props();

	let copied = $state(false);
	let copiedTimeout: ReturnType<typeof setTimeout> | undefined;

	async function onCopy() {
		await navigator.clipboard.writeText(code);
		copied = true;
		clearTimeout(copiedTimeout);
		copiedTimeout = setTimeout(() => (copied = false), 1500);
	}

	onDestroy(() => clearTimeout(copiedTimeout));
</script>

<div class="border-line bg-subtle min-w-0 rounded-lg border {className}">
	<div
		class="border-line text-muted flex items-center justify-between gap-2 border-b px-3 py-1.5 text-xs"
	>
		<span class="truncate">{label ?? ''}</span>
		<button
			type="button"
			class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon h-6"
			aria-label={copied ? 'Copied' : 'Copy'}
			title={copied ? 'Copied' : 'Copy'}
			onclick={onCopy}
		>
			<Icon name={copied ? 'check' : 'copy'} class="size-3.5" />
		</button>
	</div>
	<pre class="max-h-80 overflow-auto p-3 font-mono text-xs leading-relaxed"><code>{code}</code
		></pre>
</div>
