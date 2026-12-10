import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)',
	enterCode: 'कोड टाकाा',
	enterCodeAria: 'प्रतिमेतील कोड टाका. कोड ऐकण्यासाठी स्पेस दाबा.',
	error: 'पुष्टीकरण अयशस्वी झाले. कृपया नंतर पुन्हा प्रयत्न करा.',
	expired: 'पुष्टीकरण कालबाह्य झाले आहे. कृपया पुन्हा प्रयत्न करा.',
	footer:
		'द्वारे संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)">ALTCHA</a>',
	getAudioChallenge: 'कोडचा ऑडिओ प्ले करा',
	label: 'मी रोबोट नाही',
	loading: 'लोड होत आहे...',
	reload: 'नवीन कोड मिळवा',
	verify: 'पुष्टीकरण करा',
	verificationRequired: 'पडताळणी आवश्यक आहे!',
	verified: 'पुष्टीकरण झाले',
	verifying: 'पुष्टीकरण करत आहे...',
	waitAlert: 'पुष्टीकरण करत आहे... कृपया थोडा वेळ थांबा.',
	cancel: 'रद्द करा',
	close: 'पडताळणी विंडो बंद करा',
	audioError: 'ऑडिओ प्ले करता आला नाही. पुन्हा प्रयत्न करण्यासाठी नवीन कोड मिळवा.',
	codeImageAlt: 'टाकायच्या कोडची CAPTCHA प्रतिमा',
	enterCodeFromImage:
		'तुम्ही रोबोट नाही याची पुष्टी करण्यासाठी, कृपया खालील प्रतिमेतील कोड प्रविष्ट करा.'
};

globalThis.$altcha.i18n.set('mr', i18n);
