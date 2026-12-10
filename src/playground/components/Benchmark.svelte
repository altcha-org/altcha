<script lang="ts">
	import { onDestroy } from 'svelte';
	import { benchmarks } from '../benchmarks';
	import { formatMs } from '../helpers';
	import { runTest } from '../runner';
	import { tests } from '../tests';
	import Badge, { type BadgeTone } from './ui/Badge.svelte';
	import Card from './ui/Card.svelte';
	import Icon from './ui/Icon.svelte';

	type Status = 'pending' | 'running' | 'done' | 'error' | 'aborted';

	const COOLDOWN_MS = 3_000;
	const workerConcurrency = Math.min(8, navigator.hardwareConcurrency);

	const STATUS_TONES: Record<Status, BadgeTone> = {
		pending: 'neutral',
		running: 'accent',
		done: 'success',
		error: 'danger',
		aborted: 'warning'
	};

	let rows = $state(createRows());
	let running = $state(false);
	let controller = $state<AbortController>();
	let startedAt = $state<number | null>(null);
	let totalTime = $state<number | null>(null);

	const finished = $derived(
		rows.filter((row) => row.status === 'done' || row.status === 'error').length
	);
	const percent = $derived((finished / rows.length) * 100);

	function createRows() {
		return benchmarks.map((b) => ({
			...b,
			status: 'pending' as Status,
			time: null as number | null
		}));
	}

	async function run() {
		const ctrl = new AbortController();
		controller = ctrl;
		running = true;
		rows = createRows();
		totalTime = null;
		const start = performance.now();
		startedAt = start;
		try {
			for (let i = 0; i < rows.length; i++) {
				const row = rows[i];
				if (ctrl.signal.aborted) {
					for (const rest of rows.slice(i)) {
						rest.status = 'aborted';
					}
					break;
				}
				row.status = 'running';
				await new Promise((resolve) => setTimeout(resolve, COOLDOWN_MS));
				if (ctrl.signal.aborted) {
					i--;
					continue;
				}
				const test = tests.find((t) => t.id === row.benchmarkId);
				if (!test) {
					row.status = 'error';
					continue;
				}
				const r = await runTest(test, { ...row.settings }, ctrl);
				row.time = r.result?.solution?.time ?? null;
				row.status = r.error ? 'error' : ctrl.signal.aborted ? 'aborted' : 'done';
			}
		} finally {
			running = false;
			totalTime = performance.now() - start;
		}
	}

	function copyResults() {
		let output = `User Agent: ${navigator.userAgent}\r\nHardware Concurrency: ${navigator.hardwareConcurrency}\r\nWorkers: ${workerConcurrency}\r\n\r\n`;
		rows.forEach((row, i) => {
			if (row.status === 'done' || row.status === 'error') {
				output += `${i + 1}. ${row.name} [${row.time ?? '-'} ms]\r\n`;
			}
		});
		output += `\r\nBenchmark Time: ${Math.floor(totalTime ?? 0)} ms`;
		navigator.clipboard.writeText(output);
	}

	onDestroy(() => {
		controller?.abort();
	});
</script>

<Card
	title="Benchmark suite"
	description="Runs {benchmarks.length} pre-configured challenges sequentially with a 3 s cool-down between runs."
>
	{#snippet actions()}
		<button type="button" class="ui-btn ui-btn-primary ui-btn-sm" disabled={running} onclick={run}>
			{#if running}
				<span class="ui-spinner size-3.5"></span>
			{:else}
				<Icon name="play" class="size-3.5" />
			{/if}
			Run
		</button>
		{#if running}
			<button
				type="button"
				class="ui-btn ui-btn-ghost ui-btn-sm"
				onclick={() => controller?.abort()}
			>
				<Icon name="square" class="size-3.5" />
				Abort
			</button>
		{/if}
		<button
			type="button"
			class="ui-btn ui-btn-ghost ui-btn-sm"
			disabled={running || startedAt === null}
			onclick={copyResults}
		>
			<Icon name="copy" class="size-3.5" />
			Copy results
		</button>
	{/snippet}

	<div class="flex flex-col gap-4">
		<div class="flex items-center gap-3">
			<span class="text-muted shrink-0 font-mono text-xs tabular-nums"
				>{finished}/{rows.length}</span
			>
			<div class="bg-subtle h-1.5 grow overflow-hidden rounded-full">
				<div
					class="h-full rounded-full transition-[width] {percent === 100
						? 'bg-success'
						: 'bg-accent'}"
					style:width="{percent}%"
				></div>
			</div>
		</div>

		<div class="border-line overflow-x-auto rounded-lg border">
			<table class="w-full text-sm">
				<thead>
					<tr class="bg-subtle text-muted text-left text-xs">
						<th class="w-10 px-3 py-2 font-medium">#</th>
						<th class="px-3 py-2 font-medium">Benchmark</th>
						<th class="px-3 py-2 font-medium">Status</th>
						<th class="px-3 py-2 text-right font-medium">Time</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as row, i (i)}
						<tr class="border-line border-t">
							<td class="text-muted px-3 py-2 tabular-nums">{i + 1}</td>
							<td class="px-3 py-2">{row.name}</td>
							<td class="px-3 py-2">
								<Badge tone={STATUS_TONES[row.status]} dot pulse={row.status === 'running'}
									>{row.status}</Badge
								>
							</td>
							<td class="px-3 py-2 text-right font-mono whitespace-nowrap tabular-nums">
								{row.time !== null ? formatMs(row.time) : '—'}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		{#if totalTime !== null}
			<div class="text-muted text-right text-sm">
				Total: <span class="text-fg font-mono tabular-nums">{formatMs(totalTime)}</span>
			</div>
		{/if}
	</div>
</Card>
