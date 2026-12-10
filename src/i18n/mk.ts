import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (официјален веб-сајт, се отвора во ново јазиче)',
	enterCode: 'Внесете код',
	enterCodeAria: 'Внесете го кодот од сликата. Притиснете Space за да го слушнете кодот.',
	error: 'Проверката не успеа. Обидете се подоцна.',
	expired: 'Проверката истече. Обидете се повторно.',
	footer:
		'Заштитено со <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официјален веб-сајт, се отвора во ново јазиче)">ALTCHA</a>',
	getAudioChallenge: 'Пушти го аудиото на кодот',
	label: 'Јас не сум робот',
	loading: 'Се вчитува...',
	reload: 'Добијте нов код',
	verify: 'Провери',
	verificationRequired: 'Потребна е проверка!',
	verified: 'Потврдено',
	verifying: 'Се проверува...',
	waitAlert: 'Се проверува... ве молиме почекајте.',
	cancel: 'Откажи',
	close: 'Затвори го прозорецот за верификација',
	audioError: 'Аудиото не може да се пушти. Добијте нов код за да се обидете повторно.',
	codeImageAlt: 'CAPTCHA слика на кодот за внесување',
	enterCodeFromImage: 'За да потврдите дека не сте робот, внесете го кодот од сликата подолу.'
};

globalThis.$altcha.i18n.set('mk', i18n);
