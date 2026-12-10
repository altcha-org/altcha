import fs from 'node:fs';
import path from 'node:path';

/** Browser targets of the published bundles (see "Supported Browsers" in README.md) */
export const buildTarget = ['chrome107', 'edge107', 'firefox104', 'safari15.4'];

export const ssrSafeCustomElements = () => {
	return {
		name: 'ssr-safe-custom-elements',
		transform(code: string) {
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
