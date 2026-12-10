import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (官方網站，在新分頁中開啟)',
	enterCode: '輸入代碼',
	enterCodeAria: '請輸入圖片中的驗證碼。按空格鍵收聽驗證碼。',
	error: '驗證失敗。稍後再試。',
	expired: '驗證已過期。請重試。',
	footer:
		'由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 保護',
	getAudioChallenge: '播放驗證碼音訊',
	label: '我不是機器人',
	loading: '載入中...',
	reload: '取得新驗證碼',
	verify: '驗證',
	verificationRequired: '需要驗證！',
	verified: '已驗證',
	verifying: '正在驗證...',
	waitAlert: '正在驗證... 請稍等。',
	cancel: '取消',
	close: '關閉驗證視窗',
	audioError: '無法播放音訊。請取得新驗證碼後再試一次。',
	codeImageAlt: '包含待輸入驗證碼的 CAPTCHA 圖片',
	enterCodeFromImage: '為確認您不是機器人，請輸入下方圖片中的驗證碼。'
};

globalThis.$altcha.i18n.set('zh-tw', i18n);
