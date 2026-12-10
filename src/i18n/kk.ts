import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (ресми веб-сайт, жаңа қойындыда ашылады)',
	enterCode: 'Кодты енгізіңіз',
	enterCodeAria: 'Суреттегі кодты енгізіңіз. Кодты тыңдау үшін Бос орынды басыңыз.',
	error: 'Тексеру сәтсіз аяқталды. Кейінірек қайталаңыз.',
	expired: 'Тексеру мерзімі аяқталды. Қайталаңыз.',
	footer:
		'<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ресми веб-сайт, жаңа қойындыда ашылады)">ALTCHA</a> қорғайды',
	getAudioChallenge: 'Кодты аудио түрінде ойнату',
	label: 'Мен робот емеспін',
	loading: 'Жүктелуде...',
	reload: 'Жаңа код алу',
	verify: 'Тексеру',
	verificationRequired: 'Тексеру талап етіледі!',
	verified: 'Тексерілді',
	verifying: 'Тексеруде...',
	waitAlert: 'Тексерілуде... күте тұрыңыз.',
	cancel: 'Болдыру',
	close: 'Тексеру терезесін жабу',
	audioError: 'Аудионы ойнату мүмкін болмады. Қайталап көру үшін жаңа код алыңыз.',
	codeImageAlt: 'Енгізілетін кодтың CAPTCHA суреті',
	enterCodeFromImage: 'Робот емес екеніңізді растау үшін төмендегі суреттегі кодты енгізіңіз.'
};

globalThis.$altcha.i18n.set('kk', i18n);
