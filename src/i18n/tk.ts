import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (resmi web sahypa, täze goýmada açylýar)',
	enterCode: 'Kody giriziň',
	enterCodeAria: 'Suratdaky kody giriziň. Kody diňlemek üçin Space basyň.',
	error: 'Barlamak şowsuz boldy. Has soňrak synanyşyň.',
	expired: 'Barlamanyň möhleti gutardy. Gaýtadan synanyşyň.',
	footer:
		'Goralan <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sahypa, täze goýmada açylýar)">ALTCHA</a> tarapyndan',
	getAudioChallenge: 'Kody sesli diňle',
	label: 'Men robot däl',
	loading: 'Ýüklenýär...',
	reload: 'Täze kod al',
	verify: 'Barla',
	verificationRequired: 'Barlamak zerurdyr!',
	verified: 'Barlandy',
	verifying: 'Barlanýar...',
	waitAlert: 'Barlanýar... garaşyň.',
	cancel: 'Ýapmak',
	close: 'Barlag penjiresini ýap',
	audioError: 'Ses oýnadylyp bilmedi. Täzeden synanyşmak üçin täze kod alyň.',
	codeImageAlt: 'Girizilmeli kodyň CAPTCHA suraty',
	enterCodeFromImage: 'Robot däldigiňizi tassyklamak üçin aşakdaky suratdaky kody giriziň.'
};

globalThis.$altcha.i18n.set('tk', i18n);
