import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (hivatalos weboldal, új lapon nyílik meg)',
	enterCode: 'Írja be a kódot',
	enterCodeAria:
		'Írja be a képen látható kódot. Nyomja meg a Szóköz billentyűt a kód meghallgatásához.',
	error: 'A hitelesítés nem sikerült. Próbáld meg később újra.',
	expired: 'A hitelesítés lejárt. Próbáld újra.',
	footer:
		'Védve a következő által: <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (hivatalos weboldal, új lapon nyílik meg)">ALTCHA</a>',
	getAudioChallenge: 'A kód lejátszása hangként',
	label: 'Nem vagyok robot',
	loading: 'Betöltés...',
	reload: 'Új kód kérése',
	verify: 'Ellenőrzés',
	verificationRequired: 'Ellenőrzés szükséges!',
	verified: 'Ellenőrizve',
	verifying: 'Ellenőrzés folyamatban...',
	waitAlert: 'Ellenőrzés folyamatban... kérlek várj.',
	cancel: 'Mégse',
	close: 'Ellenőrző ablak bezárása',
	audioError: 'A hangot nem sikerült lejátszani. Kérjen új kódot az újrapróbálkozáshoz.',
	codeImageAlt: 'CAPTCHA-kép a beírandó kóddal',
	enterCodeFromImage:
		'Annak megerősítéséhez, hogy nem robot, adja meg az alábbi képen látható kódot.'
};

globalThis.$altcha.i18n.set('hu', i18n);
