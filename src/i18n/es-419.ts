import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (sitio web oficial, se abre en una nueva pestaña)',
	enterCode: 'Ingresa el código',
	enterCodeAria: 'Ingresa el código de la imagen. Presiona Espacio para escuchar el código.',
	error: 'Falló la verificación. Por favor vuelve a intentarlo más tarde.',
	expired: 'La verificación expiró. Por favor inténtalo de nuevo.',
	footer:
		'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
	getAudioChallenge: 'Reproducir el audio del código',
	label: 'No soy un robot',
	loading: 'Cargando...',
	reload: 'Obtener un código nuevo',
	verify: 'Verificar',
	verificationRequired: '¡Verificación requerida!',
	verified: 'Verificado',
	verifying: 'Verificando...',
	waitAlert: 'Verificando... por favor espera.',
	cancel: 'Cancelar',
	close: 'Cerrar ventana de verificación',
	audioError: 'No se pudo reproducir el audio. Obtén un código nuevo para volver a intentarlo.',
	codeImageAlt: 'Imagen CAPTCHA del código que debes ingresar',
	enterCodeFromImage:
		'Para confirmar que no eres un robot, ingresa el código de la imagen a continuación.'
};

globalThis.$altcha.i18n.set('es-419', i18n);
