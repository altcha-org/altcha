<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title?: string;
		description?: string;
		actions?: Snippet;
		children: Snippet;
		class?: string;
		padded?: boolean;
	}

	let {
		title,
		description,
		actions,
		children,
		class: className = '',
		padded = true
	}: Props = $props();
</script>

<section class="border-line bg-surface rounded-xl border shadow-xs {className}">
	{#if title || actions}
		<div class="border-line flex flex-wrap items-start justify-between gap-3 border-b px-4 py-3">
			<div class="min-w-0">
				{#if title}
					<h2 class="text-sm font-semibold">{title}</h2>
				{/if}
				{#if description}
					<p class="text-muted mt-0.5 text-xs">{description}</p>
				{/if}
			</div>
			{#if actions}
				<div class="flex shrink-0 flex-wrap items-center gap-2">
					{@render actions()}
				</div>
			{/if}
		</div>
	{/if}
	<div class:p-4={padded}>
		{@render children()}
	</div>
</section>
