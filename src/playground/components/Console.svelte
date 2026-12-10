<script lang="ts">
	import { events, logs, logsOpen } from '../stores';
	import { formatData, stateTone } from '../helpers';
	import Badge from './ui/Badge.svelte';
	import Icon from './ui/Icon.svelte';
	import Segmented from './ui/Segmented.svelte';

	let elScroll = $state<HTMLElement>();
	let fullscreen = $state(false);
	let view = $state('logs');

	const activeLength = $derived(view === 'logs' ? $logs.length : $events.length);

	$effect(() => {
		if (!$logsOpen && fullscreen) {
			fullscreen = false;
		}
	});

	$effect(() => {
		if (activeLength) {
			elScroll?.scrollTo({
				top: elScroll?.scrollHeight
			});
		}
	});

	function onViewChange(value: string) {
		view = value;
		if (!$logsOpen) {
			$logsOpen = true;
		}
	}

	function onFullscreenClick() {
		fullscreen = !fullscreen;
		if (!$logsOpen && fullscreen) {
			$logsOpen = true;
		}
	}

	function onClear() {
		if (view === 'logs') {
			$logs = [];
		} else {
			$events = [];
		}
	}

	function summarize(detail: unknown) {
		if (detail == null) {
			return '';
		}
		const line = formatData(detail).replace(/\s+/g, ' ');
		return line.length > 120 ? `${line.slice(0, 120)}…` : line;
	}

	function getState(detail: unknown): string | undefined {
		const state = (detail as { state?: unknown } | undefined)?.state;
		return typeof state === 'string' ? state : undefined;
	}
</script>

<div
	class="border-line bg-surface flex shrink-0 flex-col border-t"
	class:fixed={fullscreen}
	class:inset-0={fullscreen}
	class:z-50={fullscreen}
>
	<div class="flex h-10 shrink-0 items-center gap-2 px-4 sm:gap-3">
		<Icon name="terminal" class="text-muted size-4" />
		<span class="hidden text-xs font-semibold sm:inline">Console</span>
		<Segmented
			size="sm"
			label="Console view"
			items={[
				{ value: 'logs', label: 'Logs', count: $logs.length },
				{ value: 'events', label: 'Events', count: $events.length }
			]}
			bind:value={() => view, onViewChange}
		/>
		<div class="grow"></div>
		<button
			type="button"
			class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
			aria-label="Clear"
			title="Clear"
			onclick={onClear}
		>
			<Icon name="trash-2" />
		</button>
		<button
			type="button"
			class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
			aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
			title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
			onclick={onFullscreenClick}
		>
			<Icon name={fullscreen ? 'minimize-2' : 'maximize-2'} />
		</button>
		<button
			type="button"
			class="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon"
			aria-label={$logsOpen ? 'Close console' : 'Open console'}
			aria-expanded={$logsOpen}
			title={$logsOpen ? 'Close console' : 'Open console'}
			onclick={() => ($logsOpen = !$logsOpen)}
		>
			<Icon name={$logsOpen ? 'chevron-down' : 'chevron-up'} />
		</button>
	</div>

	{#if $logsOpen}
		<div
			bind:this={elScroll}
			class="border-line overflow-auto border-t py-1 font-mono text-xs {fullscreen
				? 'grow'
				: 'h-64'}"
		>
			{#if view === 'logs'}
				{#each $logs as entry, i (i)}
					<div class="hover:bg-subtle grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-1">
						<span class="text-muted">{entry.time}</span>
						<div class="min-w-0">
							<div
								class="break-words whitespace-pre-wrap"
								class:text-danger={entry.level === 'error'}
								class:text-warning={entry.level === 'warn'}
							>
								{entry.message}
							</div>
							{#if entry.data !== undefined}
								<pre
									class="border-line bg-subtle mt-1 max-h-40 overflow-auto rounded-md border p-2">{formatData(
										entry.data
									)}</pre>
							{/if}
						</div>
					</div>
				{:else}
					<div class="px-4 py-3 text-muted">No logs yet.</div>
				{/each}
			{:else}
				{#each $events as event, i (i)}
					{@const state = event.name === 'statechange' ? getState(event.detail) : undefined}
					<details class="group hover:bg-subtle px-4 py-1">
						<summary
							class="grid cursor-pointer list-none grid-cols-[6.5rem_1fr] gap-3 [&::-webkit-details-marker]:hidden"
						>
							<span class="text-muted">{event.time}</span>
							<span class="flex min-w-0 items-center gap-2">
								<Badge tone="accent">{event.name}</Badge>
								{#if state}
									<Badge tone={stateTone(state)}>{state}</Badge>
								{/if}
								<span class="text-muted truncate">{summarize(event.detail)}</span>
							</span>
						</summary>
						{#if event.detail != null}
							<pre
								class="border-line bg-subtle mt-1 ml-[7.25rem] max-h-40 overflow-auto rounded-md border p-2">{formatData(
									event.detail
								)}</pre>
						{/if}
					</details>
				{:else}
					<div class="px-4 py-3 text-muted">No events yet. Interact with the widget.</div>
				{/each}
			{/if}
		</div>
	{/if}
</div>
