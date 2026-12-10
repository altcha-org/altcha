import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (amptelike webwerf, open in nuwe oortjie)',
	enterCode: 'Voer kode in',
	enterCodeAria: 'Voer die kode van die prentjie in. Druk Spasie om die kode te hoor.',
	error: 'Verifikasie het misluk. Probeer later weer.',
	expired: 'Verifikasie het verval. Probeer weer.',
	footer:
		'Beskerm deur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (amptelike webwerf, open in nuwe oortjie)">ALTCHA</a>',
	getAudioChallenge: 'Speel die kode as klank',
	label: 'Ek is nie ’n robot nie',
	loading: 'Laai...',
	reload: 'Kry ’n nuwe kode',
	verify: 'Verifieer',
	verificationRequired: 'Verifikasie is vereis!',
	verified: 'Geverifieer',
	verifying: 'Verifieer...',
	waitAlert: 'Verifieer... wag asseblief.',
	cancel: 'Kanselleer',
	close: 'Maak verifikasievenster toe',
	audioError: 'Die klank kon nie gespeel word nie. Kry ’n nuwe kode om weer te probeer.',
	codeImageAlt: 'CAPTCHA-prentjie van die kode om in te voer',
	enterCodeFromImage:
		'Om te bevestig dat jy nie ’n robot is nie, voer die kode van die prentjie hieronder in.'
};

globalThis.$altcha.i18n.set('af', i18n);
