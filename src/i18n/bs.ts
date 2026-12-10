import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (službena web stranica, otvara se u novoj kartici)',
	enterCode: 'Unesite kod',
	enterCodeAria: 'Unesite kod sa slike. Pritisnite Space da biste čuli kod.',
	error: 'Verifikacija nije uspjela. Pokušajte ponovo kasnije.',
	expired: 'Verifikacija je istekla. Pokušajte ponovo.',
	footer:
		'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
	getAudioChallenge: 'Pusti zvučni zapis koda',
	label: 'Nisam robot',
	loading: 'Učitavanje...',
	reload: 'Dohvati novi kod',
	verify: 'Verifikuj',
	verificationRequired: 'Verifikacija je obavezna!',
	verified: 'Verifikovano',
	verifying: 'Verifikacija u toku...',
	waitAlert: 'Verifikacija u toku... molimo vas da sačekate.',
	cancel: 'Odustani',
	close: 'Zatvori prozor za verifikaciju',
	audioError: 'Zvučni zapis nije moguće reproducirati. Dohvatite novi kod da pokušate ponovo.',
	codeImageAlt: 'CAPTCHA slika koda za unos',
	enterCodeFromImage: 'Da potvrdite da niste robot, unesite kod sa slike ispod.'
};

globalThis.$altcha.i18n.set('bs', i18n);
