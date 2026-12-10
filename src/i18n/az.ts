import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (rəsmi vebsayt, yeni tabda açılır)',
	enterCode: 'Kodu daxil edin',
	enterCodeAria: 'Şəkildəki kodu daxil edin. Kodu dinləmək üçün Boşluq düyməsinə basın.',
	error: 'Təsdiqləmə uğursuz oldu. Daha sonra yenidən cəhd edin.',
	expired: 'Təsdiqləmə vaxtı bitdi. Yenidən cəhd edin.',
	footer:
		'Qorunur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rəsmi vebsayt, yeni tabda açılır)">ALTCHA</a> tərəfindən',
	getAudioChallenge: 'Kodu səsli dinlə',
	label: 'Mən robot deyiləm',
	loading: 'Yüklənir...',
	reload: 'Yeni kod al',
	verify: 'Təsdiqlə',
	verificationRequired: 'Təsdiqləmə tələb olunur!',
	verified: 'Təsdiqləndi',
	verifying: 'Təsdiqlənir...',
	waitAlert: 'Təsdiqlənir... zəhmət olmasa gözləyin.',
	cancel: 'İmtina et',
	close: 'Doğrulama pəncərəsini bağla',
	audioError: 'Səsi oxutmaq mümkün olmadı. Yenidən cəhd etmək üçün yeni kod alın.',
	codeImageAlt: 'Daxil ediləcək kodun CAPTCHA şəkli',
	enterCodeFromImage: 'Robot olmadığınızı təsdiqləmək üçün aşağıdakı şəkildəki kodu daxil edin.'
};

globalThis.$altcha.i18n.set('az', i18n);
