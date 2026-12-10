import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (공식 웹사이트, 새 탭에서 열림)',
	enterCode: '코드 입력',
	enterCodeAria: '이미지의 코드를 입력하세요. 스페이스 바를 누르면 코드를 들을 수 있습니다.',
	error: '인증 실패. 나중에 다시 시도해주세요.',
	expired: '인증이 만료되었습니다. 다시 시도해주세요.',
	footer:
		'ALTCHA에서 보호됨 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (공식 웹사이트, 새 탭에서 열림)">ALTCHA</a>',
	getAudioChallenge: '코드 오디오 재생',
	label: '저는 로봇이 아닙니다',
	loading: '로딩 중...',
	reload: '새 코드 받기',
	verify: '확인',
	verificationRequired: '인증이 필요합니다!',
	verified: '확인됨',
	verifying: '확인 중...',
	waitAlert: '확인 중... 잠시만 기다려주세요.',
	cancel: '취소',
	close: '인증 창 닫기',
	audioError: '오디오를 재생할 수 없습니다. 새 코드를 받아 다시 시도하세요.',
	codeImageAlt: '입력할 코드의 CAPTCHA 이미지',
	enterCodeFromImage: '로봇이 아님을 확인하려면 아래 이미지의 코드를 입력하세요.'
};

globalThis.$altcha.i18n.set('ko', i18n);
