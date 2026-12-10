import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (sito ufficiale, si apre in una nuova scheda)',
	enterCode: 'Inserisci il codice',
	enterCodeAria: 'Inserisci il codice dell’immagine. Premi Spazio per ascoltare il codice.',
	error: 'Verifica fallita. Riprova più tardi.',
	expired: 'Verifica scaduta. Riprova.',
	footer:
		'Protetto da <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sito ufficiale, si apre in una nuova scheda)">ALTCHA</a>',
	getAudioChallenge: 'Riproduci l’audio del codice',
	label: 'Non sono un robot',
	loading: 'Caricamento...',
	reload: 'Ottieni un nuovo codice',
	verify: 'Verifica',
	verificationRequired: 'Verifica richiesta!',
	verified: 'Verificato',
	verifying: 'Verifica in corso...',
	waitAlert: 'Verifica in corso... attendere.',
	cancel: 'Annulla',
	close: 'Chiudi la finestra di verifica',
	audioError: 'Impossibile riprodurre l’audio. Ottieni un nuovo codice per riprovare.',
	codeImageAlt: 'Immagine CAPTCHA del codice da inserire',
	enterCodeFromImage:
		'Per confermare che non sei un robot, inserisci il codice dell’immagine sottostante.'
};

globalThis.$altcha.i18n.set('it', i18n);
