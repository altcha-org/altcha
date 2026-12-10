import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (zvanična web stranica, otvara se u novoj kartici)',
	enterCode: 'Unesite kod',
	enterCodeAria: 'Unesite kod sa slike. Pritisnite Space da biste čuli kod.',
	error: 'Verifikacija nije uspela. Pokušajte ponovo kasnije.',
	expired: 'Verifikacija je istekla. Pokušajte ponovo.',
	footer:
		'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
	getAudioChallenge: 'Pusti zvučni zapis koda',
	label: 'Nisam robot',
	loading: 'Učitavanje...',
	reload: 'Dobij novi kod',
	verify: 'Verifikuj',
	verificationRequired: 'Verifikacija je obavezna!',
	verified: 'Verifikovano',
	verifying: 'Verifikacija u toku...',
	waitAlert: 'Verifikacija u toku... molimo vas da sačekate.',
	cancel: 'Otkaži',
	close: 'Zatvori prozor za verifikaciju',
	audioError: 'Zvučni zapis nije moguće pustiti. Dobijte novi kod da biste pokušali ponovo.',
	codeImageAlt: 'CAPTCHA slika koda za unos',
	enterCodeFromImage: 'Da biste potvrdili da niste robot, unesite kod sa slike ispod.'
};

globalThis.$altcha.i18n.set('sr', i18n);
