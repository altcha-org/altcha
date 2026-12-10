import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (resmi web sitesi, yeni sekmede açılır)',
	enterCode: 'Kodu girin',
	enterCodeAria: 'Resimdeki kodu girin. Kodu dinlemek için Boşluk tuşuna basın.',
	error: 'Doğrulama başarısız oldu. Lütfen daha sonra tekrar deneyin.',
	expired: 'Doğrulama süresi doldu. Lütfen tekrar deneyin.',
	footer:
		'ALTCHA tarafından korunuyor <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sitesi, yeni sekmede açılır)">ALTCHA</a>',
	getAudioChallenge: 'Kodu sesli oynat',
	label: 'Ben robot değilim',
	loading: 'Yükleniyor...',
	reload: 'Yeni kod al',
	verify: 'Doğrula',
	verificationRequired: 'Doğrulama gerekli!',
	verified: 'Doğrulandı',
	verifying: 'Doğrulama yapılıyor...',
	waitAlert: 'Doğrulama yapılıyor... lütfen bekleyin.',
	cancel: 'İptal',
	close: 'Doğrulama penceresini kapat',
	audioError: 'Ses oynatılamadı. Tekrar denemek için yeni kod alın.',
	codeImageAlt: 'Girilecek kodun CAPTCHA resmi',
	enterCodeFromImage: 'Robot olmadığınızı doğrulamak için lütfen aşağıdaki resimdeki kodu girin.'
};

globalThis.$altcha.i18n.set('tr', i18n);
