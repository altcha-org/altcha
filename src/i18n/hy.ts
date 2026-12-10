import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)',
	enterCode: 'Մուտքագրեք կոդը',
	enterCodeAria: 'Մուտքագրեք պատկերի կոդը։ Կոդը լսելու համար սեղմեք բացատ (Space)։',
	error: 'Հաստատումը ձախողվեց։ Փորձեք ավելի ուշ։',
	expired: 'Հաստատման ժամկետը լրացել է։ Փորձեք կրկին։',
	footer:
		'Պաշտպանված է <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)">ALTCHA</a>-ի կողմից',
	getAudioChallenge: 'Նվագարկել կոդի ձայնը',
	label: 'Ես ռոբոտ չեմ',
	loading: 'Բեռնվում է...',
	reload: 'Ստանալ նոր կոդ',
	verify: 'Հաստատել',
	verificationRequired: 'Պահանջվում է հաստատում։',
	verified: 'Հաստատված է',
	verifying: 'Հաստատվում է...',
	waitAlert: 'Հաստատվում է... խնդրում ենք սպասել։',
	cancel: 'Չեղարկել',
	close: 'Փակել ստուգման պատուհանը',
	audioError: 'Չհաջողվեց նվագարկել ձայնը։ Ստացեք նոր կոդ՝ կրկին փորձելու համար։',
	codeImageAlt: 'Մուտքագրվող կոդի CAPTCHA պատկեր',
	enterCodeFromImage: 'Հաստատելու համար, որ ռոբոտ չեք, մուտքագրեք ստորև պատկերի կոդը։'
};

globalThis.$altcha.i18n.set('hy', i18n);
