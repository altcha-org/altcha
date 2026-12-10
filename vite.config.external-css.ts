import { defineConfig } from 'vite';
import cssnano from 'cssnano';
import postcss from 'postcss';

// Builds the widget stylesheet for `altcha/external` (`dist/external/altcha.css`).
// It is built separately from the scripts so that no external output (including UMD,
// where Vite would inline it as a <style> tag) carries CSS: the external build must stay CSP-friendly.
export default defineConfig({
	publicDir: false,
	build: {
		emptyOutDir: false,
		outDir: 'dist/external',
		minify: false,
		rollupOptions: {
			input: {
				altcha: 'src/widget.scss'
			},
			output: {
				assetFileNames: '[name].[ext]',
				plugins: [
					{
						name: 'minify-raw-css',
						async generateBundle(_options, bundle) {
							for (const fileName in bundle) {
								const file = bundle[fileName];
								if (file.type === 'asset' && fileName.endsWith('.css')) {
									const result = await postcss([cssnano]).process(file.source, {
										from: fileName
									});
									file.source = result.css;
								}
							}
						}
					}
				]
			}
		}
	}
});
