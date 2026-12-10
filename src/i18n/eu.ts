import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (webgune ofiziala, fitxa berri batean irekitzen da)',
	enterCode: 'Sartu kodea',
	enterCodeAria: 'Idatzi irudiko kodea. Sakatu Espazioa kodea entzuteko.',
	error: 'Egiaztatzeak huts egin du. Saiatu berriro geroago.',
	expired: 'Egiaztatzea iraungi da. Saiatu berriro.',
	footer:
		'<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (webgune ofiziala, fitxa berri batean irekitzen da)">ALTCHA</a>k babestuta',
	getAudioChallenge: 'Erreproduzitu kodearen audioa',
	label: 'Ez naiz robot bat',
	loading: 'Kargatzen...',
	reload: 'Lortu kode berri bat',
	verify: 'Egiaztatu',
	verificationRequired: 'Egiaztatzea beharrezkoa da!',
	verified: 'Egiaztatuta',
	verifying: 'Egiaztatzen...',
	waitAlert: 'Egiaztatzen... itxaron mesedez.',
	cancel: 'Utzi',
	close: 'Itxi egiaztapen-leihoa',
	audioError: 'Ezin izan da audioa erreproduzitu. Lortu kode berri bat berriro saiatzeko.',
	codeImageAlt: 'Idatzi beharreko kodearen CAPTCHA irudia',
	enterCodeFromImage: 'Robot bat ez zarela berresteko, idatzi beheko irudiko kodea.'
};

globalThis.$altcha.i18n.set('eu', i18n);
