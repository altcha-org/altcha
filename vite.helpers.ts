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
