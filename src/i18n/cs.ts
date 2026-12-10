import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (oficiální web, otevře se na nové kartě)',
	enterCode: 'Zadejte kód',
	enterCodeAria: 'Zadejte kód z obrázku. Stisknutím mezerníku si kód poslechnete.',
	error: 'Ověření selhalo. Zkuste to prosím později.',
	expired: 'Ověření vypršelo. Zkuste to prosím znovu.',
	footer:
		'Chráněno pomocí <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiální web, otevře se na nové kartě)">ALTCHA</a>',
	getAudioChallenge: 'Přehrát zvukovou verzi kódu',
	label: 'Nejsem robot',
	loading: 'Načítání...',
	reload: 'Získat nový kód',
	verify: 'Ověřit',
	verificationRequired: 'Vyžaduje se ověření!',
	verified: 'Ověřeno',
	verifying: 'Ověřování...',
	waitAlert: 'Probíhá ověření... prosím počkejte.',
	cancel: 'Zrušit',
	close: 'Zavřít okno ověření',
	audioError: 'Zvuk se nepodařilo přehrát. Získejte nový kód a zkuste to znovu.',
	codeImageAlt: 'Obrázek CAPTCHA s kódem k zadání',
	enterCodeFromImage: 'Abyste potvrdili, že nejste robot, zadejte kód z obrázku níže.'
};

globalThis.$altcha.i18n.set('cs', i18n);
