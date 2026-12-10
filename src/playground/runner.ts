import { log } from './helpers';
import type { Test, TestResult, TestTeardownResult } from './types';

export interface TestRun {
	result: TestResult | null;
	teardownResult: TestTeardownResult | null;
	elapsed: number;
	error: string | null;
}

export async function runTest(
	test: Test,
	settings: Record<string, any>,
	controller: AbortController,
	onElapsed?: (ms: number) => void
): Promise<TestRun> {
	const run: TestRun = { result: null, teardownResult: null, elapsed: 0, error: null };
	let interval: ReturnType<typeof setInterval> | undefined;
	log(
		`Running "${test.name}" (${Object.entries(settings)
			.map(([k, v]) => `${k}: ${v}`)
			.join(', ')})...`
	);
	try {
		const ctx = (await test.setup?.(settings)) || {};
		const start = performance.now();
		interval = setInterval(() => {
			run.elapsed = performance.now() - start;
			onElapsed?.(run.elapsed);
		}, 50);
		run.result = await test.fn(ctx, settings, controller);
		run.elapsed = performance.now() - start;
		onElapsed?.(run.elapsed);
		clearInterval(interval);
		interval = undefined;
		run.teardownResult = (await test.teardown?.(ctx, run.result, settings)) ?? null;
	} catch (err) {
		run.error = String(err);
		log(run.error, undefined, 'error');
	} finally {
		clearInterval(interval);
		if (settings.workers && run.result?.solution?.time) {
			log(
				`Executed in ${Math.floor(run.elapsed)} ms; worker start overhead ${Math.floor(run.elapsed - run.result.solution.time)} ms`
			);
		} else {
			log(`Executed in ${Math.floor(run.elapsed)} ms`);
		}
	}
	return run;
}
