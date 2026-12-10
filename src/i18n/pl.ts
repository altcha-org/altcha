import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)',
	enterCode: 'Wprowadź kod',
	enterCodeAria: 'Wpisz kod z obrazka. Naciśnij Spację, aby odsłuchać kod.',
	error: 'Weryfikacja nie powiodła się. Spróbuj ponownie później.',
	expired: 'Weryfikacja wygasła. Spróbuj ponownie.',
	footer:
		'Chronione przez <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)">ALTCHA</a>',
	getAudioChallenge: 'Odtwórz kod w formie dźwiękowej',
	label: 'Nie jestem robotem',
	loading: 'Ładowanie...',
	reload: 'Pokaż nowy kod',
	verify: 'Zweryfikuj',
	verificationRequired: 'Wymagana weryfikacja!',
	verified: 'Zweryfikowano',
	verifying: 'Weryfikacja...',
	waitAlert: 'Trwa weryfikacja... proszę czekać.',
	cancel: 'Anuluj',
	close: 'Zamknij okno weryfikacji',
	audioError: 'Nie udało się odtworzyć dźwięku. Pokaż nowy kod, aby spróbować ponownie.',
	codeImageAlt: 'Obrazek CAPTCHA z kodem do wpisania',
	enterCodeFromImage: 'Aby potwierdzić, że nie jesteś robotem, wprowadź kod z poniższego obrazka.'
};

globalThis.$altcha.i18n.set('pl', i18n);
