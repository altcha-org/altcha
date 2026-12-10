import { getDefaultWidgetOptions } from './stores';
import type { WidgetOptions } from './types';

const CHALLENGE_PLACEHOLDER = '/api/altcha/challenge';

const WORKERS: Record<string, { name: string; path: string }> = {
	ARGON2ID: { name: 'Argon2idWorker', path: 'altcha/workers/argon2id?worker' },
	SCRYPT: { name: 'ScryptWorker', path: 'altcha/workers/scrypt?worker' }
};

const CONFIGURATION_DEFAULTS = {
	codeChallengeDisplay: 'standard',
	codeChallengeButtonsPlacement: 'end',
	barPlacement: 'bottom',
	floatingPlacement: 'auto',
	minDuration: 500,
	debug: false,
	test: false,
	mockError: false,
	hideLogo: false,
	hideFooter: false
} satisfies Partial<WidgetOptions>;

function escapeAttr(value: string) {
	return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

/**
 * Builds an HTML + JS integration example for the given playground options,
 * omitting everything that matches the widget defaults.
 */
export function buildSnippet(o: WidgetOptions): { html: string; js: string } {
	const attrs: string[] = [];
	const push = (name: string, value: unknown, defaultValue: unknown) => {
		if (value !== undefined && value !== null && value !== '' && value !== defaultValue) {
			attrs.push(`${name}="${escapeAttr(String(value))}"`);
		}
	};

	attrs.push(
		`challenge="${escapeAttr(o.mockChallenge ? CHALLENGE_PLACEHOLDER : o.challenge || CHALLENGE_PLACEHOLDER)}"`
	);
	push('type', o.type, 'checkbox');
	push('display', o.display, 'standard');
	push('auto', o.auto, 'off');
	push('language', o.language, 'en');
	push('theme', o.theme, 'default');
	push('workers', o.workers, getDefaultWidgetOptions().workers);

	const configuration: Record<string, unknown> = {};
	for (const [key, defaultValue] of Object.entries(CONFIGURATION_DEFAULTS)) {
		if (key === 'barPlacement' && o.display !== 'bar') {
			continue;
		}
		if (key === 'floatingPlacement' && o.display !== 'floating') {
			continue;
		}
		const value = o[key as keyof typeof CONFIGURATION_DEFAULTS];
		if (value !== undefined && value !== null && value !== defaultValue) {
			configuration[key] = value;
		}
	}
	if (Object.keys(configuration).length) {
		attrs.push(`configuration='${JSON.stringify(configuration).replaceAll("'", '&#39;')}'`);
	}

	const element =
		attrs.length === 1
			? `\t<altcha-widget ${attrs[0]}></altcha-widget>`
			: `\t<altcha-widget\n${attrs.map((attr) => `\t\t${attr}`).join('\n')}\n\t></altcha-widget>`;
	const html = [
		'<form method="post" action="/submit">',
		...(o.mockChallenge
			? ['\t<!-- challenge: your endpoint returning a signed challenge -->']
			: []),
		element,
		'\t<button type="submit">Submit</button>',
		'</form>'
	].join('\n');

	const js = ["import 'altcha';"];
	if (o.language && o.language !== 'en') {
		js.push(`import 'altcha/i18n/${o.language}';`);
	}
	if (o.theme && o.theme !== 'default') {
		js.push(`import 'altcha/themes/${o.theme}.css';`);
	}
	const worker = o.mockChallenge ? WORKERS[o.algorithm] : undefined;
	if (worker) {
		js.push(
			`import ${worker.name} from '${worker.path}';`,
			'',
			`$altcha.algorithms.set('${o.algorithm}', () => new ${worker.name}());`
		);
	}
	js.push(
		'',
		"document.querySelector('altcha-widget').addEventListener('statechange', (ev) => {\n\tconsole.log('state:', ev.detail.state);\n});"
	);

	return { html, js: js.join('\n') };
}
