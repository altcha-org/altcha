import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (uradna spletna stran, odpre se v novem zavihku)',
	enterCode: 'Vnesite kodo',
	enterCodeAria: 'Vnesite kodo s slike. Pritisnite preslednico, da slišite kodo.',
	error: 'Preverjanje ni uspelo. Poskusite znova kasneje.',
	expired: 'Preverjanje je poteklo. Poskusite znova.',
	footer:
		'Zaščiteno z <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (uradna spletna stran, odpre se v novem zavihku)">ALTCHA</a>',
	getAudioChallenge: 'Predvajaj zvočni posnetek kode',
	label: 'Nisem robot',
	loading: 'Nalagam...',
	reload: 'Pridobi novo kodo',
	verify: 'Preveri',
	verificationRequired: 'Potrebna je preveritev!',
	verified: 'Preverjeno',
	verifying: 'Preverjanje...',
	waitAlert: 'Preverjanje... prosim počakajte.',
	cancel: 'Preklic',
	close: 'Zapri okno za preverjanje',
	audioError:
		'Zvočnega posnetka ni bilo mogoče predvajati. Pridobite novo kodo in poskusite znova.',
	codeImageAlt: 'Slika CAPTCHA s kodo za vnos',
	enterCodeFromImage: 'Da potrdite, da niste robot, vnesite kodo s slike spodaj.'
};

globalThis.$altcha.i18n.set('sl', i18n);
