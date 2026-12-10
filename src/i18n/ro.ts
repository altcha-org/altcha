import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (site oficial, se deschide într-o filă nouă)',
	enterCode: 'Introduceți codul',
	enterCodeAria: 'Introduceți codul din imagine. Apăsați Spațiu pentru a asculta codul.',
	error: 'Verificarea a eșuat. Încearcă din nou mai târziu.',
	expired: 'Verificarea a expirat. Încearcă din nou.',
	footer:
		'Protejat de <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, se deschide într-o filă nouă)">ALTCHA</a>',
	getAudioChallenge: 'Redați codul audio',
	label: 'Nu sunt un robot',
	loading: 'Se încarcă...',
	reload: 'Obțineți un cod nou',
	verify: 'Verifică',
	verificationRequired: 'Verificare necesară!',
	verified: 'Verificat',
	verifying: 'Se verifică...',
	waitAlert: 'Se verifică... te rugăm să aștepți.',
	cancel: 'Anulare',
	close: 'Închideți fereastra de verificare',
	audioError: 'Codul audio nu a putut fi redat. Obțineți un cod nou pentru a încerca din nou.',
	codeImageAlt: 'Imagine CAPTCHA cu codul de introdus',
	enterCodeFromImage:
		'Pentru a confirma că nu sunteți un robot, introduceți codul din imaginea de mai jos.'
};

globalThis.$altcha.i18n.set('ro', i18n);
