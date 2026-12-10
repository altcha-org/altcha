<script lang="ts">
	interface Props {
		label: string;
		value: string;
		hint?: string;
		tone?: 'default' | 'success' | 'danger';
	}

	let { label, value, hint, tone = 'default' }: Props = $props();

	const TONES = {
		default: '',
		success: 'text-success',
		danger: 'text-danger'
	};
</script>

<div class="border-line bg-subtle min-w-0 rounded-lg border px-3 py-2">
	<div class="text-muted text-[11px] font-medium tracking-wide uppercase">{label}</div>
	<div class="truncate font-mono text-base font-semibold tabular-nums {TONES[tone]}">{value}</div>
	{#if hint}
		<div class="text-muted truncate text-xs">{hint}</div>
	{/if}
</div>
