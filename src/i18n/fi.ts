import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)',
	enterCode: 'Syötä koodi',
	enterCodeAria: 'Kirjoita kuvassa näkyvä koodi. Paina välilyöntiä kuullaksesi koodin.',
	error: 'Varmennus epäonnistui. Yritä myöhemmin uudelleen.',
	expired: 'Varmennus vanhentui. Yritä uudelleen.',
	footer:
		'Suojattu <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)">ALTCHA</a>:lla',
	getAudioChallenge: 'Toista koodi äänenä',
	label: 'En ole robotti',
	loading: 'Ladataan...',
	reload: 'Hae uusi koodi',
	verify: 'Vahvista',
	verificationRequired: 'Vahvistus vaaditaan!',
	verified: 'Vahvistettu',
	verifying: 'Vahvistetaan...',
	waitAlert: 'Vahvistetaan... odota hetki.',
	cancel: 'Peruuta',
	close: 'Sulje vahvistusikkuna',
	audioError: 'Ääntä ei voitu toistaa. Hae uusi koodi ja yritä uudelleen.',
	codeImageAlt: 'CAPTCHA-kuva syötettävästä koodista',
	enterCodeFromImage: 'Vahvista, ettet ole robotti, syöttämällä alla olevan kuvan koodi.'
};

globalThis.$altcha.i18n.set('fi', i18n);
