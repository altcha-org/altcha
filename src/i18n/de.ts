import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (offizielle Website, öffnet in neuem Tab)',
	enterCode: 'Code eingeben',
	enterCodeAria:
		'Geben Sie den Code aus dem Bild ein. Drücken Sie die Leertaste, um den Code anzuhören.',
	error: 'Überprüfung fehlgeschlagen. Bitte versuchen Sie es später erneut.',
	expired: 'Überprüfung abgelaufen. Bitte versuchen Sie es erneut.',
	footer:
		'Geschützt durch <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offizielle Website, öffnet in neuem Tab)">ALTCHA</a>',
	getAudioChallenge: 'Code als Audio abspielen',
	label: 'Ich bin kein Roboter',
	loading: 'Lade...',
	reload: 'Neuen Code anzeigen',
	verify: 'Überprüfen',
	verificationRequired: 'Überprüfung erforderlich!',
	verified: 'Überprüft',
	verifying: 'Wird überprüft...',
	waitAlert: 'Überprüfung läuft... bitte warten.',
	cancel: 'Abbrechen',
	close: 'Überprüfungsfenster schließen',
	enterCodeFromImage:
		'Um zu bestätigen, dass Sie kein Roboter sind, geben Sie den Code aus dem Bild unten ein.'
};

globalThis.$altcha.i18n.set('de', i18n);
