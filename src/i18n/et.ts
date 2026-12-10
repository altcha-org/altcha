import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (ametlik veebisait, avaneb uuel vahelehel)',
	enterCode: 'Sisesta kood',
	enterCodeAria: 'Sisestage pildil olev kood. Koodi kuulamiseks vajutage tühikut.',
	error: 'Kinnitamine ebaõnnestus. Proovi hiljem uuesti.',
	expired: 'Kinnitamine aegus. Proovi uuesti.',
	footer:
		'Kaitstud <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ametlik veebisait, avaneb uuel vahelehel)">ALTCHA</a> poolt',
	getAudioChallenge: 'Esita kood helina',
	label: 'Ma ei ole robot',
	loading: 'Laadimine...',
	reload: 'Hangi uus kood',
	verify: 'Kinnita',
	verificationRequired: 'Kontroll on vajalik!',
	verified: 'Kinnitatud',
	verifying: 'Kinnitamine...',
	waitAlert: 'Kinnitamine... palun oota.',
	cancel: 'Tühista',
	close: 'Sulge kinnitusaken',
	audioError: 'Heli ei õnnestunud esitada. Proovimiseks hangi uus kood.',
	codeImageAlt: 'Sisestatava koodi CAPTCHA-pilt',
	enterCodeFromImage: 'Kinnitamaks, et te ei ole robot, sisestage alloleval pildil olev kood.'
};

globalThis.$altcha.i18n.set('et', i18n);
