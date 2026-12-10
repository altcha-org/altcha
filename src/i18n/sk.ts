import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (oficiálna webová stránka, otvorí sa na novej karte)',
	enterCode: 'Zadajte kód',
	enterCodeAria: 'Zadajte kód z obrázka. Stlačením medzerníka si kód vypočujete.',
	error: 'Verifikácia zlyhala. Skúste to znova neskôr.',
	expired: 'Verifikácia vypršala. Skúste to znova.',
	footer:
		'Chránené <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiálna webová stránka, otvorí sa na novej karte)">ALTCHA</a>',
	getAudioChallenge: 'Prehrať zvukový kód',
	label: 'Nie som robot',
	loading: 'Načítava sa...',
	reload: 'Získať nový kód',
	verify: 'Verifikovať',
	verificationRequired: 'Vyžaduje sa overenie!',
	verified: 'Verifikované',
	verifying: 'Prebieha verifikácia...',
	waitAlert: 'Prebieha verifikácia... prosím čakajte.',
	cancel: 'Zrušiť',
	close: 'Zavrieť okno overenia',
	audioError: 'Zvuk sa nepodarilo prehrať. Získajte nový kód a skúste to znova.',
	codeImageAlt: 'Obrázok CAPTCHA s kódom na zadanie',
	enterCodeFromImage: 'Na potvrdenie, že nie ste robot, zadajte kód z obrázka nižšie.'
};

globalThis.$altcha.i18n.set('sk', i18n);
