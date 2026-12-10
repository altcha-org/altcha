import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (oficiali svetainė, atsidaro naujame skirtuke)',
	enterCode: 'Įveskite kodą',
	enterCodeAria: 'Įveskite kodą iš paveikslėlio. Paspauskite tarpo klavišą, kad išgirstumėte kodą.',
	error: 'Patvirtinimas nepavyko. Bandykite vėliau.',
	expired: 'Patvirtinimo laikas baigėsi. Bandykite dar kartą.',
	footer:
		'Apsaugota <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiali svetainė, atsidaro naujame skirtuke)">ALTCHA</a>',
	getAudioChallenge: 'Paleisti kodo garso įrašą',
	label: 'Aš nesu robotas',
	loading: 'Įkeliama...',
	reload: 'Gauti naują kodą',
	verify: 'Patvirtinti',
	verificationRequired: 'Reikalingas patvirtinimas!',
	verified: 'Patvirtinta',
	verifying: 'Tikrinama...',
	waitAlert: 'Tikrinama... prašome palaukti.',
	cancel: 'Atšaukti',
	close: 'Uždaryti patvirtinimo langą',
	audioError: 'Nepavyko paleisti garso įrašo. Gaukite naują kodą ir bandykite dar kartą.',
	codeImageAlt: 'Įvestino kodo CAPTCHA paveikslėlis',
	enterCodeFromImage:
		'Norėdami patvirtinti, kad nesate robotas, įveskite kodą iš paveikslėlio žemiau.'
};

globalThis.$altcha.i18n.set('lt', i18n);
