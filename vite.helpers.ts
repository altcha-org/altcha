import fs from 'node:fs';
import path from 'node:path';

/** Browser targets of the published bundles (see "Supported Browsers" in README.md) */
export const buildTarget = ['chrome107', 'edge107', 'firefox104', 'safari15.4'];

export const ssrSafeCustomElements = () => {
	return {
		name: 'ssr-safe-custom-elements',
		transform(code: string, id: string) {
			// Since Svelte 5.59, compiled components import `svelte/internal/init-operations`, which touches `window`
			// on load. Apps resolve it to a no-op on the server via export conditions; our pre-built browser bundles
			// inline it, so guard the call to keep the bundles importable during SSR.
			if (id.replace(/\\/g, '/').endsWith('/svelte/src/internal/init-operations.js')) {
				return {
					code: code.replace(
						/^init_operations\(\);$/m,
						`if (typeof window !== 'undefined') init_operations();`
					),
					map: null
				};
			}
			if (code.includes('customElements.define')) {
				return {
					code: code.replace(
						/customElements\.define\((['"`][^'"`]+['"`])/g,
						`if (typeof window !== 'undefined' && window.customElements && !customElements.get($1)) customElements.define($1`
					),
					map: null
				};
			}
			if (code.includes('let SvelteElement')) {
				return {
					code: code.replace(/let SvelteElement;/g, `let SvelteElement = class {};`),
					map: null
				};
			}
		}
	};
};

// `?worker&inline` only: the `?sharedworker&inline` wrapper uses a `data:` URL, no Blob.
const inlineWorkerRE = /[?&]worker&(?:.*&)?inline\b/;
const inlineWorkerBlobRE = /^([ \t]*)const blob = (.+);$/m;
const inlineWorkerWrapperRE = /^([ \t]*)export default function WorkerWrapper\(options\) \{$/m;

/**
 * Vite's `?worker&inline` wrapper creates the worker `Blob` once, at module load. WebKit can no longer read that
 * `Blob` after its network process restarts (e.g. iOS Safari with a backgrounded tab), so every later worker fails
 * to load until the page reloads, and the wrapper's `data:` fallback never runs because the failure is an async
 * `error` event. Create the `Blob` on each call instead (vitejs/vite#24386, altcha-org/altcha#212).
 */
export const freshInlineWorkerBlob = () => {
	return {
		name: 'fresh-inline-worker-blob',
		// Runs before Vite's core transforms, on the wrapper exactly as Vite's worker plugin generated it.
		enforce: 'pre' as const,
		// Dev serves workers from URLs, not inline wrappers.
		apply: 'build' as const,
		transform(code: string, id: string) {
			if (!inlineWorkerRE.test(id)) {
				return;
			}
			if (!inlineWorkerBlobRE.test(code) || !inlineWorkerWrapperRE.test(code)) {
				// Fail the build rather than silently shipping the module-level Blob after a Vite update.
				throw new Error(
					`fresh-inline-worker-blob: unexpected Vite inline worker wrapper in ${id}; update the plugin or remove it if Vite creates the Blob per call.`
				);
			}
			return {
				code: code
					.replace(inlineWorkerBlobRE, '$1const createBlob = () => $2;')
					.replace(inlineWorkerWrapperRE, '$&\n$1\tconst blob = createBlob();'),
				map: null
			};
		}
	};
};

export const generateDts = (options: { distPath: string; packageName: string }) => {
	const { distPath, packageName } = options;
	return {
		name: 'generate-dts',
		writeBundle() {
			const dtsContent = `declare module '${packageName}'; export {};\n`;
			const dtsPath = path.resolve(__dirname, distPath);
			fs.writeFileSync(dtsPath, dtsContent);
		}
	};
};
