import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)',
	enterCode: 'कोड दर्ज करेंं',
	enterCodeAria: 'छवि से कोड दर्ज करें। कोड सुनने के लिए स्पेस दबाएं।',
	error: 'सत्यापन विफल। कृपया बाद में फिर से प्रयास करें।',
	expired: 'सत्यापन समाप्त हो गया है। कृपया पुनः प्रयास करें।',
	footer:
		'द्वारा संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)">ALTCHA</a>',
	getAudioChallenge: 'कोड का ऑडियो चलाएं',
	label: 'मैं रोबोट नहीं हूँ',
	loading: 'लोड हो रहा है...',
	reload: 'नया कोड प्राप्त करें',
	verify: 'सत्यापित करें',
	verificationRequired: 'सत्यापन आवश्यक है!',
	verified: 'सत्यापित',
	verifying: 'सत्यापित कर रहे हैं...',
	waitAlert: 'सत्यापित किया जा रहा है... कृपया प्रतीक्षा करें।',
	cancel: 'रद्द करें',
	close: 'सत्यापन विंडो बंद करें',
	audioError: 'ऑडियो नहीं चलाया जा सका। फिर से प्रयास करने के लिए नया कोड प्राप्त करें।',
	codeImageAlt: 'दर्ज किए जाने वाले कोड की CAPTCHA छवि',
	enterCodeFromImage: 'यह पुष्टि करने के लिए कि आप रोबोट नहीं हैं, नीचे दी गई छवि से कोड दर्ज करें।'
};

globalThis.$altcha.i18n.set('hi', i18n);
