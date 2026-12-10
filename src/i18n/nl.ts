import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (officiële website, opent in een nieuw tabblad)',
	enterCode: 'Voer code in',
	enterCodeAria: 'Voer de code uit de afbeelding in. Druk op Spatie om de code te horen.',
	error: 'Verificatie mislukt. Probeer het later opnieuw.',
	expired: 'Verificatie verlopen. Probeer het opnieuw.',
	footer:
		'Beschermd door <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiële website, opent in een nieuw tabblad)">ALTCHA</a>',
	getAudioChallenge: 'Code als audio afspelen',
	label: 'Ik ben geen robot',
	loading: 'Laden...',
	reload: 'Nieuwe code ophalen',
	verify: 'Verifiëren',
	verificationRequired: 'Verificatie vereist!',
	verified: 'Geverifieerd',
	verifying: 'Bezig met verifiëren...',
	waitAlert: 'Bezig met verifiëren... even geduld a.u.b.',
	cancel: 'Annuleren',
	close: 'Verificatievenster sluiten',
	audioError:
		'De audio kon niet worden afgespeeld. Haal een nieuwe code op om het opnieuw te proberen.',
	codeImageAlt: 'CAPTCHA-afbeelding van de in te voeren code',
	enterCodeFromImage:
		'Om te bevestigen dat u geen robot bent, voert u de code uit de onderstaande afbeelding in.'
};

globalThis.$altcha.i18n.set('nl', i18n);
