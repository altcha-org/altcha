import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { build, type Rollup } from 'vite';
import { freshInlineWorkerBlob } from '../vite.helpers';

describe('freshInlineWorkerBlob()', () => {
	let dir: string | undefined;

	afterEach(async () => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		if (dir) {
			await rm(dir, { force: true, recursive: true });
			dir = undefined;
		}
	});

	async function buildInlineWorker(format: 'es' | 'iife') {
		dir = await mkdtemp(join(tmpdir(), 'altcha-inline-worker-'));
		await writeFile(join(dir, 'worker.js'), `self.postMessage('worker-ok');\n`);
		await writeFile(
			join(dir, 'entry.js'),
			`export { default } from './worker.js?worker&inline';\n`
		);
		const result = (await build({
			build: {
				lib: { entry: join(dir, 'entry.js'), formats: ['es'], fileName: 'entry' },
				minify: false,
				write: false
			},
			configFile: false,
			logLevel: 'silent',
			plugins: [freshInlineWorkerBlob()],
			root: dir,
			worker: { format }
		})) as Rollup.RollupOutput[] | Rollup.RollupOutput;
		const output = Array.isArray(result) ? result[0] : result;
		const chunk = output.output.find((o) => o.type === 'chunk' && o.isEntry) as Rollup.OutputChunk;
		const file = join(dir, 'entry.mjs');
		await writeFile(file, chunk.code);
		return file;
	}

	test.each(['iife', 'es'] as const)(
		'should create a new Blob for each %s worker',
		async (format) => {
			const file = await buildInlineWorker(format);
			const blobs: Blob[] = [];
			const urls: string[] = [];
			vi.stubGlobal('self', globalThis);
			vi.stubGlobal(
				'Worker',
				class {
					constructor(url: string) {
						urls.push(url);
					}
					addEventListener() {}
				}
			);
			vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
				blobs.push(blob as Blob);
				return `blob:test/${blobs.length}`;
			});

			// The module is the bundle built above, so it can only be imported at runtime.
			const { default: WorkerWrapper } = await import(pathToFileURL(file).href);
			new WorkerWrapper();
			new WorkerWrapper();

			expect(urls).toEqual(['blob:test/1', 'blob:test/2']);
			expect(blobs).toHaveLength(2);
			expect(blobs[0]).not.toBe(blobs[1]);
			expect(await blobs[1].text()).toContain('worker-ok');
		},
		30_000
	);

	test('should fail on an unexpected inline worker wrapper', () => {
		expect(() =>
			freshInlineWorkerBlob().transform('export default function () {}', '/w.js?worker&inline')
		).toThrow(/unexpected Vite inline worker wrapper/);
	});

	test('should ignore modules other than inline workers', () => {
		const code = 'const blob = new Blob([]);';
		expect(freshInlineWorkerBlob().transform(code, '/w.js?worker')).toBeUndefined();
		expect(freshInlineWorkerBlob().transform(code, '/w.js?sharedworker&inline')).toBeUndefined();
	});
});
