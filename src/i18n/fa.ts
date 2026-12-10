import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)',
	enterCode: 'کد را وارد کنید',
	enterCodeAria: 'کد داخل تصویر را وارد کنید. برای شنیدن کد، Space را فشار دهید.',
	error: 'احراز هویت ناموفق بود. بعداً دوباره تلاش کنید.',
	expired: 'احراز هویت منقضی شد. دوباره تلاش کنید.',
	footer:
		'محافظت شده توسط <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)">ALTCHA</a>',
	getAudioChallenge: 'پخش صوتی کد',
	label: 'من ربات نیستم',
	loading: 'در حال بارگذاری...',
	reload: 'دریافت کد جدید',
	verify: 'تایید',
	verificationRequired: 'احراز هویت لازم است!',
	verified: 'تایید شد',
	verifying: 'در حال تایید...',
	waitAlert: 'در حال تایید... لطفا منتظر بمانید.',
	cancel: 'لغو کردن',
	close: 'بستن پنجره تأیید',
	audioError: 'پخش صدا ممکن نشد. برای تلاش دوباره، کد جدید دریافت کنید.',
	codeImageAlt: 'تصویر CAPTCHA کدی که باید وارد شود',
	enterCodeFromImage: 'برای تأیید اینکه ربات نیستید، کد تصویر زیر را وارد کنید.'
};

globalThis.$altcha.i18n.set('fa', i18n);
