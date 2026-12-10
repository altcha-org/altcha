import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (lloc web oficial, s’obre en una pestanya nova)',
	enterCode: 'Introdueix el codi',
	enterCodeAria: 'Introdueix el codi de la imatge. Prem Espai per escoltar el codi.',
	error: 'Verificació fallida. Torna-ho a provar més tard.',
	expired: 'Verificació expirada. Torna-ho a provar.',
	footer:
		'Protegit per <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (lloc web oficial, s’obre en una pestanya nova)">ALTCHA</a>',
	getAudioChallenge: 'Reprodueix l’àudio del codi',
	label: 'No sóc un robot',
	loading: 'Carregant...',
	reload: 'Obté un codi nou',
	verify: 'Verificar',
	verificationRequired: 'Es requereix verificació!',
	verified: 'Verificat',
	verifying: 'Verificant...',
	waitAlert: 'Verificant... si us plau, espera.',
	cancel: 'Cancel·la',
	close: 'Tanca la finestra de verificació',
	audioError: 'No s’ha pogut reproduir l’àudio. Obté un codi nou per tornar-ho a provar.',
	codeImageAlt: 'Imatge CAPTCHA del codi que cal introduir',
	enterCodeFromImage: 'Per confirmar que no ets un robot, introdueix el codi de la imatge següent.'
};

globalThis.$altcha.i18n.set('ca', i18n);
