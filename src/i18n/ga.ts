import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)',
	enterCode: 'Iontráil cód',
	enterCodeAria: 'Cuir isteach an cód ón íomhá. Brúigh Spás chun an cód a chloisteáil.',
	error: 'Theip ar an bhfíorú. Bain triail eile as níos déanaí.',
	expired: 'Tá an fíorú as feidhm. Bain triail eile as.',
	footer:
		'Cosanta ag <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)">ALTCHA</a>',
	getAudioChallenge: 'Seinn fuaim an chóid',
	label: 'Níl mé i mo róbat',
	loading: 'Á luchtú...',
	reload: 'Faigh cód nua',
	verify: 'Fíoraigh',
	verificationRequired: 'Fíorú riachtanach!',
	verified: 'Fíoraithe',
	verifying: 'Fíorú ar siúl...',
	waitAlert: 'Fíorú ar siúl... fan go fóill.',
	cancel: 'Cealaigh',
	close: 'Dún an fhuinneog fíoraithe',
	audioError: 'Níorbh fhéidir an fhuaim a sheinm. Faigh cód nua chun triail eile a bhaint as.',
	codeImageAlt: 'Íomhá CAPTCHA den chód le cur isteach',
	enterCodeFromImage: 'Chun a dhearbhú nach róbat thú, cuir isteach an cód ón íomhá thíos.'
};

globalThis.$altcha.i18n.set('ga', i18n);
