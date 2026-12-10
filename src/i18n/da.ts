import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (officiel hjemmeside, åbner i en ny fane)',
	enterCode: 'Indtast kode',
	enterCodeAria: 'Indtast koden fra billedet. Tryk på mellemrumstasten for at høre koden.',
	error: 'Verificering mislykkedes. Prøv venligst igen senere.',
	expired: 'Verificering udløbet. Prøv venligst igen.',
	footer:
		'Beskyttet af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiel hjemmeside, åbner i en ny fane)">ALTCHA</a>',
	getAudioChallenge: 'Afspil koden som lyd',
	label: 'Jeg er ikke en robot',
	loading: 'Indlæser...',
	reload: 'Få en ny kode',
	verify: 'Verificer',
	verificationRequired: 'Verificering kræves!',
	verified: 'Verificeret',
	verifying: 'Verificerer...',
	waitAlert: 'Verificerer... vent venligst.',
	cancel: 'Annuller',
	close: 'Luk bekræftelsesvinduet',
	audioError: 'Lyden kunne ikke afspilles. Få en ny kode for at prøve igen.',
	codeImageAlt: 'CAPTCHA-billede af koden, der skal indtastes',
	enterCodeFromImage:
		'For at bekræfte, at du ikke er en robot, skal du indtaste koden fra billedet herunder.'
};

globalThis.$altcha.i18n.set('da', i18n);
