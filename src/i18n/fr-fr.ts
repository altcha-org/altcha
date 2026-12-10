import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (site officiel, s’ouvre dans un nouvel onglet)',
	enterCode: 'Entrez le code',
	enterCodeAria: 'Entrez le code de l’image. Appuyez sur Espace pour écouter le code.',
	error: 'Échec de la vérification. Essayez à nouveau plus tard.',
	expired: 'La vérification a expiré. Essayez à nouveau.',
	footer:
		'Protégé par <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site officiel, s’ouvre dans un nouvel onglet)">ALTCHA</a>',
	getAudioChallenge: 'Démarrer la lecture audio du code',
	label: 'Je ne suis pas un robot',
	loading: 'Chargement...',
	reload: 'Afficher un nouveau code',
	verify: 'Vérifier',
	verificationRequired: 'Vérification requise !',
	verified: 'Vérifié',
	verifying: 'Vérification en cours...',
	waitAlert: 'Vérification en cours... veuillez patienter.',
	cancel: 'Annuler',
	close: 'Fermer la fenêtre de vérification',
	audioError: 'Impossible de lire l’audio. Affichez un nouveau code pour réessayer.',
	codeImageAlt: 'Image CAPTCHA du code à saisir',
	enterCodeFromImage:
		'Pour confirmer que vous n’êtes pas un robot, entrez le code de l’image ci-dessous.'
};

globalThis.$altcha.i18n.set('fr-fr', i18n);
