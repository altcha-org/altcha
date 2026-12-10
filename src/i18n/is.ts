import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (opinber vefsíða, opnast í nýjum flipa)',
	enterCode: 'Sláðu inn kóða',
	enterCodeAria: 'Sláðu inn kóðann af myndinni. Ýttu á Space til að heyra kóðann.',
	error: 'Staðfesting mistókst. Reyndu aftur síðar.',
	expired: 'Staðfesting er útrunnin. Reyndu aftur.',
	footer:
		'Verndað af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (opinber vefsíða, opnast í nýjum flipa)">ALTCHA</a>',
	getAudioChallenge: 'Spila kóðann sem hljóð',
	label: 'Ég er ekki robot',
	loading: 'Hleður...',
	reload: 'Fá nýjan kóða',
	verify: 'Staðfesta',
	verificationRequired: 'Staðfesting er nauðsynleg!',
	verified: 'Staðfest',
	verifying: 'Að staðfesta...',
	waitAlert: 'Að staðfesta... vinsamlegast bíða.',
	cancel: 'Hætta við',
	close: 'Loka staðfestingarglugga',
	audioError: 'Ekki tókst að spila hljóðið. Fáðu nýjan kóða til að reyna aftur.',
	codeImageAlt: 'CAPTCHA-mynd af kóðanum sem á að slá inn',
	enterCodeFromImage:
		'Til að staðfesta að þú sért ekki robot skaltu slá inn kóðann af myndinni hér að neðan.'
};

globalThis.$altcha.i18n.set('is', i18n);
