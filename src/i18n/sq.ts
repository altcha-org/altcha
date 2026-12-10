import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (faqja zyrtare, hapet në skedë të re)',
	enterCode: 'Fut kodin',
	enterCodeAria: 'Fusni kodin nga imazhi. Shtypni Hapësirë për të dëgjuar kodin.',
	error: 'Verifikimi dështoi. Provoni përsëri më vonë.',
	expired: 'Verifikimi ka skaduar. Provoni përsëri.',
	footer:
		'I mbrojtur nga <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (faqja zyrtare, hapet në skedë të re)">ALTCHA</a>',
	getAudioChallenge: 'Luaj kodin në audio',
	label: 'Unë nuk jam një robot',
	loading: 'Duke u ngarkuar...',
	reload: 'Merr një kod të ri',
	verify: 'Verifiko',
	verificationRequired: 'Kërkohet verifikimi!',
	verified: 'I verifikuar',
	verifying: 'Duke verifikuar...',
	waitAlert: 'Duke verifikuar... ju lutem prisni.',
	cancel: 'Anuloje',
	close: 'Mbyll dritaren e verifikimit',
	audioError: 'Audio nuk mund të luhej. Merrni një kod të ri për të provuar përsëri.',
	codeImageAlt: 'Imazh CAPTCHA i kodit për t’u futur',
	enterCodeFromImage: 'Për të konfirmuar që nuk jeni një robot, fusni kodin nga imazhi më poshtë.'
};

globalThis.$altcha.i18n.set('sq', i18n);
