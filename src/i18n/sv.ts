import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (officiell webbplats, öppnas i ny flik)',
	enterCode: 'Ange kod',
	enterCodeAria: 'Ange koden från bilden. Tryck på mellanslag för att höra koden.',
	error: 'Verifiering misslyckades. Försök igen senare.',
	expired: 'Verifieringen har gått ut. Försök igen.',
	footer:
		'Skyddad av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiell webbplats, öppnas i ny flik)">ALTCHA</a>',
	getAudioChallenge: 'Spela upp koden som ljud',
	label: 'Jag är inte en robot',
	loading: 'Laddar...',
	reload: 'Hämta en ny kod',
	verify: 'Verifiera',
	verificationRequired: 'Verifiering krävs!',
	verified: 'Verifierad',
	verifying: 'Verifierar...',
	waitAlert: 'Verifierar... vänligen vänta.',
	cancel: 'Avbryt',
	close: 'Stäng verifieringsfönstret',
	audioError: 'Ljudet kunde inte spelas upp. Hämta en ny kod för att försöka igen.',
	codeImageAlt: 'CAPTCHA-bild med koden att ange',
	enterCodeFromImage: 'För att bekräfta att du inte är en robot, ange koden från bilden nedan.'
};

globalThis.$altcha.i18n.set('sv', i18n);
