import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (službena web stranica, otvara se u novoj kartici)',
	enterCode: 'Unesite kod',
	enterCodeAria: 'Unesite kod sa slike. Pritisnite razmaknicu da biste čuli kod.',
	error: 'Provjera nije uspjela. Molimo pokušajte kasnije.',
	expired: 'Provjera je istekla. Molimo pokušajte ponovo.',
	footer:
		'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
	getAudioChallenge: 'Reproduciraj zvučni zapis koda',
	label: 'Ja nisam robot',
	loading: 'Učitavanje...',
	reload: 'Prikaži novi kod',
	verify: 'Provjeri',
	verificationRequired: 'Potrebna je provjera!',
	verified: 'Provjereno',
	verifying: 'Provjeravanje...',
	waitAlert: 'Provjera je u tijeku... molimo pričekajte.',
	cancel: 'Odustani',
	close: 'Zatvori prozor provjere',
	audioError: 'Zvučni zapis nije moguće reproducirati. Prikažite novi kod i pokušajte ponovno.',
	codeImageAlt: 'CAPTCHA slika koda za unos',
	enterCodeFromImage: 'Da biste potvrdili da niste robot, unesite kod sa slike ispod.'
};

globalThis.$altcha.i18n.set('hr', i18n);
