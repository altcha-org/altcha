<script lang="ts" module>
	export type BadgeTone = 'neutral' | 'accent' | 'success' | 'danger' | 'warning';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		tone?: BadgeTone;
		dot?: boolean;
		pulse?: boolean;
		children: Snippet;
	}

	let { tone = 'neutral', dot = false, pulse = false, children }: Props = $props();

	const TONES: Record<BadgeTone, string> = {
		neutral: 'border border-line bg-subtle text-muted',
		accent: 'bg-accent/12 text-accent',
		success: 'bg-success/12 text-success',
		danger: 'bg-danger/12 text-danger',
		warning: 'bg-warning/15 text-warning'
	};
</script>

<span
	class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap {TONES[
		tone
	]}"
>
	{#if dot}
		<span class="size-1.5 rounded-full bg-current" class:animate-pulse={pulse}></span>
	{/if}
	{@render children()}
</span>
