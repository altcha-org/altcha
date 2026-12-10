import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (offisiell nettside, åpnes i ny fane)',
	enterCode: 'Skriv inn kode',
	enterCodeAria: 'Skriv inn koden fra bildet. Trykk på Space for å høre koden.',
	error: 'Verifisering mislyktes. Prøv igjen senere.',
	expired: 'Verifiseringen utløp. Prøv igjen.',
	footer:
		'Beskyttet av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offisiell nettside, åpnes i ny fane)">ALTCHA</a>',
	getAudioChallenge: 'Spill av koden som lyd',
	label: 'Jeg er ikke en robot',
	loading: 'Laster...',
	reload: 'Få en ny kode',
	verify: 'Verifiser',
	verificationRequired: 'Verifisering kreves!',
	verified: 'Verifisert',
	verifying: 'Verifiserer...',
	waitAlert: 'Verifiserer... vennligst vent.',
	cancel: 'Avbryt',
	close: 'Lukk verifiseringsvinduet',
	audioError: 'Lyden kunne ikke spilles av. Få en ny kode for å prøve igjen.',
	codeImageAlt: 'CAPTCHA-bilde av koden som skal skrives inn',
	enterCodeFromImage: 'For å bekrefte at du ikke er en robot, skriv inn koden fra bildet nedenfor.'
};

globalThis.$altcha.i18n.set('nb', i18n);
