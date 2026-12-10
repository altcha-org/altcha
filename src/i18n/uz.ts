import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)',
	enterCode: 'Kodni kiriting',
	enterCodeAria: 'Rasmdagi kodni kiriting. Kodni eshitish uchun Boʻsh joy tugmasini bosing.',
	error: 'Tekshiruv muvaffaqiyatsiz tugadi. Keyinroq qayta urinib koʻring.',
	expired: 'Tekshiruv muddati tugadi. Qayta urinib koʻring.',
	footer:
		'<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)">ALTCHA</a> tomonidan himoyalangan',
	getAudioChallenge: 'Kodni audio shaklda tinglash',
	label: 'Men robot emasman',
	loading: 'Yuklanmoqda...',
	reload: 'Yangi kod olish',
	verify: 'Tekshirish',
	verificationRequired: 'Tekshiruv talab qilinadi!',
	verified: 'Tekshirildi',
	verifying: 'Tekshirilmoqda...',
	waitAlert: 'Tekshirilmoqda... iltimos kuting.',
	cancel: 'Bekor qilish',
	close: 'Tekshiruv oynasini yopish',
	audioError: 'Audioni ijro etib boʻlmadi. Qayta urinish uchun yangi kod oling.',
	codeImageAlt: 'Kiritiladigan kodning CAPTCHA rasmi',
	enterCodeFromImage:
		'Robot emasligingizni tasdiqlash uchun quyidagi rasmda koʻrsatilgan kodni kiriting.'
};

globalThis.$altcha.i18n.set('uz', i18n);
