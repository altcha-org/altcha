import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (site oficial, abre em uma nova aba)',
	enterCode: 'Digite o código',
	enterCodeAria: 'Digite o código da imagem. Pressione Espaço para ouvir o código.',
	error: 'Falha na verificação. Por favor, tente novamente mais tarde.',
	expired: 'Verificação expirada. Por favor, tente novamente.',
	footer:
		'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre em uma nova aba)">ALTCHA</a>',
	getAudioChallenge: 'Reproduzir o áudio do código',
	label: 'Eu não sou um robô',
	loading: 'Carregando...',
	reload: 'Gerar um novo código',
	verify: 'Verificar',
	verificationRequired: 'Verificação necessária!',
	verified: 'Verificado',
	verifying: 'Verificando...',
	waitAlert: 'Verificando... por favor aguarde.',
	cancel: 'Cancelar',
	close: 'Fechar janela de verificação',
	audioError: 'Não foi possível reproduzir o áudio. Gere um novo código para tentar novamente.',
	codeImageAlt: 'Imagem CAPTCHA do código a digitar',
	enterCodeFromImage: 'Para confirmar que você não é um robô, digite o código da imagem abaixo.'
};

globalThis.$altcha.i18n.set('pt-br', i18n);
