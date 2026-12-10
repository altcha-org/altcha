import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)',
	enterCode: 'Увядзіце код',
	enterCodeAria: 'Увядзіце код з малюнка. Націсніце прабел, каб пачуць код.',
	error: 'Праверка не прайшла. Паспрабуйце пазней.',
	expired: 'Тэрмін праверкі скончыўся. Паспрабуйце зноў.',
	footer:
		'Абаронена <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)">ALTCHA</a>',
	getAudioChallenge: 'Прайграць код у аўдыё',
	label: 'Я не робат',
	loading: 'Загрузка...',
	reload: 'Атрымаць новы код',
	verify: 'Праверыць',
	verificationRequired: 'Патрабуецца праверка!',
	verified: 'Праверана',
	verifying: 'Правяраем...',
	waitAlert: 'Праверка... калі ласка, пачакайце.',
	cancel: 'Скасаваць',
	close: 'Закрыць акно праверкі',
	audioError: 'Не ўдалося прайграць аўдыё. Атрымайце новы код, каб паспрабаваць зноў.',
	codeImageAlt: 'CAPTCHA-малюнак з кодам для ўводу',
	enterCodeFromImage: 'Каб пацвердзіць, што вы не робат, увядзіце код з малюнка ніжэй.'
};

globalThis.$altcha.i18n.set('be', i18n);
