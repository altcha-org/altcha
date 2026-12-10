import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (official website, opens in new tab)',
	cancel: 'Cancel',
	close: 'Close verification window',
	enterCode: 'Enter code',
	enterCodeAria: 'Enter the code from the image. Press Space to hear the code.',
	enterCodeFromImage: 'To confirm you’re not a robot, enter the code from the image below.',
	error: 'Verification failed. Try again later.',
	expired: 'Verification expired. Try again.',
	footer:
		'Protected by <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (official website, opens in new tab)">ALTCHA</a>',
	getAudioChallenge: 'Play the code audio',
	label: 'I’m not a robot',
	loading: 'Loading...',
	reload: 'Get a new code',
	verify: 'Verify',
	verificationRequired: 'Verification required!',
	verified: 'Verified',
	verifying: 'Verifying...',
	waitAlert: 'Verifying... please wait.'
};

globalThis.$altcha.i18n.set('en', i18n);
