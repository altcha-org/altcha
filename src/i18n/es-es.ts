import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (sitio web oficial, se abre en una nueva pestaña)',
	enterCode: 'Introduce el código',
	enterCodeAria: 'Introduce el código de la imagen. Pulsa Espacio para escuchar el código.',
	error: 'Falló la verificación. Por favor intente nuevamente más tarde.',
	expired: 'Verificación expirada. Por favor intente nuevamente.',
	footer:
		'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
	getAudioChallenge: 'Reproducir el audio del código',
	label: 'No soy un robot',
	loading: 'Cargando...',
	reload: 'Obtener un nuevo código',
	verify: 'Verificar',
	verificationRequired: '¡Verificación requerida!',
	verified: 'Verificado',
	verifying: 'Verificando...',
	waitAlert: 'Verificando... por favor espere.',
	cancel: 'Cancelar',
	close: 'Cerrar la ventana de verificación',
	audioError:
		'No se ha podido reproducir el audio. Obtén un nuevo código para volver a intentarlo.',
	codeImageAlt: 'Imagen CAPTCHA del código que debes introducir',
	enterCodeFromImage:
		'Para confirmar que no eres un robot, introduce el código de la imagen de abajo.'
};

globalThis.$altcha.i18n.set('es-es', i18n);
