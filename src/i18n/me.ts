import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (zvanična web stranica, otvara se u novoj kartici)',
	enterCode: 'Unesite kod',
	enterCodeAria: 'Unesite kod sa slike. Pritisnite Space da biste čuli kod.',
	error: 'Verifikacija nije uspjela. Pokušajte ponovo kasnije.',
	expired: 'Verifikacija je istekla. Pokušajte ponovo.',
	footer:
		'Zaštićeno putem <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
	getAudioChallenge: 'Pusti audio zapis koda',
	label: 'Nijesam robot',
	loading: 'Učitavanje...',
	reload: 'Prikaži novi kod',
	verify: 'Verifikuj',
	verificationRequired: 'Potrebna je verifikacija!',
	verified: 'Verifikovano',
	verifying: 'Verifikacija u toku...',
	waitAlert: 'Verifikujem... molimo sačekajte.',
	cancel: 'Odustani',
	close: 'Zatvori prozor za provjeru',
	audioError: 'Audio zapis nije moguće pustiti. Prikažite novi kod i pokušajte ponovo.',
	codeImageAlt: 'CAPTCHA slika koda za unos',
	enterCodeFromImage: 'Da biste potvrdili da nijeste robot, unesite kod sa slike ispod.'
};

globalThis.$altcha.i18n.set('me', i18n);
