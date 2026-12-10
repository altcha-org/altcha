import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import terser from '@rollup/plugin-terser';
import { basename } from 'node:path';
import { buildTarget, ssrSafeCustomElements } from './vite.helpers';

// https://vite.dev/config/
export default defineConfig({
	publicDir: false,
	plugins: [
		svelte({
			compilerOptions: {
				customElement: true
			}
		}),
		ssrSafeCustomElements()
	],
	build: {
		target: buildTarget,
		outDir: 'dist/external',
		minify: false,
		rollupOptions: {
			external: [/\/workers\//],
			input: {
				altcha: 'src/entry-external.ts'
			},
			output: [
				{
					assetFileNames: '[name].[ext]',
					entryFileNames: '[name].js',
					format: 'esm'
				},
				{
					assetFileNames: '[name].[ext]',
					entryFileNames: '[name].min.js',
					format: 'esm',
					plugins: [terser()]
				},
				{
					assetFileNames: '[name].[ext]',
					entryFileNames: '[name].umd.cjs',
					format: 'umd',
					globals(name) {
						return basename(name);
					}
				},
				{
					assetFileNames: '[name].[ext]',
					entryFileNames: '[name].umd.min.cjs',
					format: 'umd',
					plugins: [terser()],
					globals(name) {
						return basename(name);
					}
				}
			]
		}
	},
	define: {
		ALTCHA_VERSION: JSON.stringify(process.env.npm_package_version)
	}
});
