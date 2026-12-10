<script lang="ts">
	import TestCmp from '../components/Test.svelte';
	import Benchmark from '../components/Benchmark.svelte';
	import Badge from '../components/ui/Badge.svelte';
	import Icon from '../components/ui/Icon.svelte';
	import Segmented from '../components/ui/Segmented.svelte';
	import { tests } from '../tests';

	// @ts-expect-error non-standard property
	const deviceMemory: number | undefined = navigator.deviceMemory;

	let tab = $state('single');
</script>

<div class="flex flex-col gap-6">
	<div>
		<h1 class="text-2xl font-semibold tracking-tight">PoW Lab</h1>
		<p class="text-muted mt-1">
			Create, solve and verify challenges with any algorithm and parameters, or benchmark this
			device.
		</p>
	</div>

	<div class="flex flex-wrap items-center gap-2">
		<Badge>
			<Icon name="cpu" class="size-3.5" />
			{navigator.hardwareConcurrency} cores
		</Badge>
		{#if deviceMemory}
			<Badge>{deviceMemory} GB RAM</Badge>
		{/if}
		<span class="text-muted text-xs">Close DevTools for accurate timings.</span>
	</div>

	<div>
		<Segmented
			label="PoW Lab mode"
			items={[
				{ value: 'single', label: 'Single run' },
				{ value: 'benchmark', label: 'Benchmark' }
			]}
			bind:value={tab}
		/>
	</div>

	{#if tab === 'single'}
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
			{#each tests as test (test.id)}
				<TestCmp {test} />
			{/each}
		</div>
	{:else}
		<Benchmark />
	{/if}
</div>
