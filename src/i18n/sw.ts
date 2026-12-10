import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)',
	enterCode: 'Weka nambari',
	enterCodeAria: 'Weka nambari kutoka kwenye picha. Bonyeza Space kusikia nambari.',
	error: 'Uthibitishaji umeshindwa. Jaribu tena baadaye.',
	expired: 'Uthibitishaji umeisha. Jaribu tena.',
	footer:
		'Imealindwa na <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)">ALTCHA</a>',
	getAudioChallenge: 'Cheza sauti ya nambari',
	label: 'Mimi sio roboti',
	loading: 'Inapakia...',
	reload: 'Pata nambari mpya',
	verify: 'Thibitisha',
	verificationRequired: 'Uthibitishaji unahitajika!',
	verified: 'Imethibitishwa',
	verifying: 'Inathibitisha...',
	waitAlert: 'Inathibitisha... tafadhali subiri.',
	cancel: 'Ghairi',
	close: 'Funga dirisha la uthibitishaji',
	audioError: 'Sauti haikuweza kuchezwa. Pata nambari mpya ili ujaribu tena.',
	codeImageAlt: 'Picha ya CAPTCHA ya nambari ya kuweka',
	enterCodeFromImage:
		'Ili kuthibitisha kuwa wewe si roboti, tafadhali weka nambari kutoka kwenye picha hapa chini.'
};

globalThis.$altcha.i18n.set('sw', i18n);
