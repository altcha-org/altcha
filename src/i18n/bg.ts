import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (официален уебсайт, отваря се в нов раздел)',
	enterCode: 'Въведете код',
	enterCodeAria: 'Въведете кода от изображението. Натиснете Space, за да чуете кода.',
	error: 'Проверката неуспешна. Моля, опитайте по-късно.',
	expired: 'Времето за проверка изтече. Моля, опитайте отново.',
	footer:
		'Защитено от <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официален уебсайт, отваря се в нов раздел)">ALTCHA</a>',
	getAudioChallenge: 'Възпроизвеждане на кода като аудио',
	label: 'Аз не съм робот',
	loading: 'Зареждане...',
	reload: 'Нов код',
	verify: 'Провери',
	verificationRequired: 'Изисква се проверка!',
	verified: 'Проверено',
	verifying: 'Проверява се...',
	waitAlert: 'Проверката е в процес... моля изчакайте.',
	cancel: 'Отказ',
	close: 'Затваряне на прозореца за проверка',
	audioError: 'Аудиото не можа да бъде възпроизведено. Поискайте нов код, за да опитате отново.',
	codeImageAlt: 'CAPTCHA изображение на кода за въвеждане',
	enterCodeFromImage: 'За да потвърдите, че не сте робот, въведете кода от изображението по-долу.'
};

globalThis.$altcha.i18n.set('bg', i18n);
