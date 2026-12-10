import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (офіційний сайт, відкриється в новій вкладці)',
	enterCode: 'Введіть код',
	enterCodeAria: 'Введіть код із зображення. Натисніть пробіл, щоб прослухати код.',
	error: 'Перевірка не вдалася. Спробуйте пізніше.',
	expired: 'Перевірка прострочена. Спробуйте знову.',
	footer:
		'Захищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (офіційний сайт, відкриється в новій вкладці)">ALTCHA</a>',
	getAudioChallenge: 'Відтворити код в аудіоформаті',
	label: 'Я не робот',
	loading: 'Завантаження...',
	reload: 'Отримати новий код',
	verify: 'Перевірити',
	verificationRequired: 'Потрібна перевірка!',
	verified: 'Перевірено',
	verifying: 'Перевіряється...',
	waitAlert: 'Перевірка... будь ласка, зачекайте.',
	cancel: 'Скасувати',
	close: 'Закрити вікно перевірки',
	audioError: 'Не вдалося відтворити аудіо. Отримайте новий код, щоб спробувати ще раз.',
	codeImageAlt: 'CAPTCHA-зображення з кодом для введення',
	enterCodeFromImage: 'Щоб підтвердити, що ви не робот, введіть код із зображення нижче.'
};

globalThis.$altcha.i18n.set('uk', i18n);
