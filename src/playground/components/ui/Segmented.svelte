<script lang="ts">
	interface Item {
		value: string;
		label: string;
		count?: number;
	}

	interface Props {
		items: Item[];
		value: string;
		label: string;
		size?: 'sm' | 'md';
	}

	let { items, value = $bindable(), label, size = 'md' }: Props = $props();

	const SIZES = {
		sm: 'h-7 px-2.5 text-xs',
		md: 'h-8 px-3 text-sm'
	};

	function onKeydown(ev: KeyboardEvent, index: number) {
		if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') {
			return;
		}
		ev.preventDefault();
		const next = (index + (ev.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
		value = items[next].value;
		const buttons = (ev.currentTarget as HTMLElement).parentElement?.children;
		(buttons?.[next] as HTMLElement | undefined)?.focus();
	}
</script>

<div
	role="tablist"
	aria-label={label}
	class="border-line bg-subtle inline-flex shrink-0 rounded-lg border p-0.5"
>
	{#each items as item, i (item.value)}
		{@const selected = item.value === value}
		<button
			type="button"
			role="tab"
			aria-selected={selected}
			tabindex={selected ? 0 : -1}
			class="inline-flex cursor-pointer items-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-colors {SIZES[
				size
			]} {selected ? 'bg-surface text-fg shadow-xs' : 'text-muted hover:text-fg'}"
			onclick={() => (value = item.value)}
			onkeydown={(ev) => onKeydown(ev, i)}
		>
			{item.label}
			{#if item.count !== undefined}
				<span class="text-muted text-[0.85em] tabular-nums">{item.count}</span>
			{/if}
		</button>
	{/each}
</div>
