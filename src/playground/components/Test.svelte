<script lang="ts">
	import { onDestroy } from 'svelte';
	import { formatMs } from '../helpers';
	import { runTest, type TestRun } from '../runner';
	import type { Test } from '../types';
	import Options from './Options.svelte';
	import Card from './ui/Card.svelte';
	import CodeBlock from './ui/CodeBlock.svelte';
	import Icon from './ui/Icon.svelte';
	import Stat from './ui/Stat.svelte';

	interface Props {
		test: Test;
	}

	let { test }: Props = $props();

	// Settings are seeded once from the test definition and edited locally.
	// svelte-ignore state_referenced_locally
	let settings = $state(getDefaultSettings(test.options));
	let controller = $state<AbortController>();
	let elapsed = $state(0);
	let running = $state(false);
	let testRun = $state<TestRun | null>(null);

	const solution = $derived(testRun?.result?.solution ?? null);
	const verification = $derived(testRun?.teardownResult?.verification ?? null);

	function getDefaultSettings(options: Test['options']) {
		return Object.entries(options).reduce(
			(acc, [key, option]) => {
				acc[key] = option!.default || '';
				return acc;
			},
			{} as Record<string, any>
		);
	}

	async function run() {
		controller = new AbortController();
		running = true;
		elapsed = 0;
		testRun = null;
		try {
			testRun = await runTest(test, settings, controller, (ms) => (elapsed = ms));
		} finally {
			running = false;
		}
	}

	onDestroy(() => {
		if (running) {
			controller?.abort();
		}
	});
</script>

<Card title={test.name} description={test.description}>
	<div class="flex flex-col gap-4">
		<Options options={test.options} bind:value={settings} />

		<div class="border-line flex items-center gap-2 border-t pt-4">
			<button type="button" class="ui-btn ui-btn-primary" disabled={running} onclick={run}>
				{#if running}
					<span class="ui-spinner"></span>
				{:else}
					<Icon name="play" />
				{/if}
				Run
			</button>
			{#if running}
				<button type="button" class="ui-btn ui-btn-ghost" onclick={() => controller?.abort()}>
					<Icon name="square" />
					Abort
				</button>
			{/if}
			<div class="grow"></div>
			<span class="font-mono text-2xl tabular-nums">{formatMs(elapsed)}</span>
		</div>

		{#if testRun}
			{#if testRun.error}
				<div class="border-danger/30 bg-danger/8 text-danger rounded-lg border p-3 text-xs">
					{testRun.error}
				</div>
			{:else if solution === null}
				<div class="border-warning/30 bg-warning/8 text-warning rounded-lg border p-3 text-xs">
					No solution found (aborted or timed out).
				</div>
			{:else}
				{@const time = solution.time ?? 0}
				<div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
					<Stat label="Solve time" value={formatMs(time)} />
					<Stat
						label="Wall time"
						value={formatMs(testRun.elapsed)}
						hint="overhead {formatMs(testRun.elapsed - time)}"
					/>
					<Stat label="Counter" value={solution.counter.toLocaleString()} />
					{#if time > 0}
						<Stat
							label="Derivations/s"
							value={Math.round((solution.counter + 1) / (time / 1000)).toLocaleString()}
						/>
					{/if}
					<Stat label="Workers" value={String(settings.workerConcurrency)} />
					{#if verification}
						<Stat
							label="Verification"
							value={verification.verified ? 'Verified' : 'Failed'}
							tone={verification.verified ? 'success' : 'danger'}
							hint={`took ${formatMs(verification.time)}`}
						/>
					{/if}
				</div>
			{/if}

			{#if testRun.result}
				<details>
					<summary class="text-muted hover:text-fg cursor-pointer text-xs font-medium">
						Raw result
					</summary>
					<CodeBlock
						class="mt-2"
						label="JSON"
						code={JSON.stringify(
							{ result: testRun.result, verification: testRun.teardownResult?.verification },
							null,
							2
						)}
					/>
				</details>
			{/if}
		{:else if !running}
			<p class="text-muted text-sm">
				Run creates a challenge, solves it with Web Workers and verifies it.
			</p>
		{/if}
	</div>
</Card>
