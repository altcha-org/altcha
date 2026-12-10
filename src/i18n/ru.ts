import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (официальный сайт, откроется в новой вкладке)',
	enterCode: 'Введите код',
	enterCodeAria: 'Введите код с изображения. Нажмите пробел, чтобы прослушать код.',
	error: 'Ошибка верификации. Попробуйте позже.',
	expired: 'Срок действия верификации истек. Попробуйте снова.',
	footer:
		'Защищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официальный сайт, откроется в новой вкладке)">ALTCHA</a>',
	getAudioChallenge: 'Воспроизвести код в аудиоформате',
	label: 'Я не робот',
	loading: 'Загрузка...',
	reload: 'Получить новый код',
	verify: 'Проверить',
	verificationRequired: 'Требуется проверка!',
	verified: 'Проверено',
	verifying: 'Идет проверка...',
	waitAlert: 'Идет проверка... Пожалуйста, подождите.',
	cancel: 'Отмена',
	close: 'Закрыть окно проверки',
	audioError: 'Не удалось воспроизвести аудио. Получите новый код, чтобы попробовать снова.',
	codeImageAlt: 'CAPTCHA-изображение с кодом для ввода',
	enterCodeFromImage: 'Чтобы подтвердить, что вы не робот, введите код с изображения ниже.'
};

globalThis.$altcha.i18n.set('ru', i18n);
