import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (site oficial, abre num novo separador)',
	enterCode: 'Introduza o código',
	enterCodeAria: 'Introduza o código da imagem. Prima Espaço para ouvir o código.',
	error: 'A verificação falhou. Por favor, tente novamente mais tarde.',
	expired: 'Verificação expirada. Por favor, tente novamente.',
	footer:
		'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre num novo separador)">ALTCHA</a>',
	getAudioChallenge: 'Reproduzir o áudio do código',
	label: 'Não sou um robô',
	loading: 'A carregar...',
	reload: 'Obter um novo código',
	verify: 'Verificar',
	verificationRequired: 'Verificação necessária!',
	verified: 'Verificado',
	verifying: 'A verificar...',
	waitAlert: 'A verificar... por favor aguarde.',
	cancel: 'Cancelar',
	close: 'Fechar janela de verificação',
	audioError: 'Não foi possível reproduzir o áudio. Obtenha um novo código para tentar novamente.',
	codeImageAlt: 'Imagem CAPTCHA do código a introduzir',
	enterCodeFromImage: 'Para confirmar que não é um robô, introduza o código da imagem abaixo.'
};

globalThis.$altcha.i18n.set('pt-pt', i18n);
