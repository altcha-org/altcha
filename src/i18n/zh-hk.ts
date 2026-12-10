import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (官方網站，在新分頁中開啟)',
	cancel: '取消',
	close: '關閉驗證視窗',
	audioError: '無法播放音訊。請取得新代碼後再試。',
	codeImageAlt: '包含要輸入代碼嘅 CAPTCHA 圖片',
	enterCode: '輸入代碼',
	enterCodeAria: '輸入圖片入面嘅代碼。按空格鍵收聽代碼。',
	enterCodeFromImage: '為確認你唔係機械人，請輸入下面圖片入面嘅代碼。',
	error: '驗證失敗。請稍後再試。',
	expired: '驗證已過期。請再試一次。',
	footer:
		'由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 提供保護',
	getAudioChallenge: '播放代碼音訊',
	label: '我唔係機械人',
	loading: '載入中...',
	reload: '取得新代碼',
	verify: '驗證',
	verificationRequired: '需要驗證！',
	verified: '已驗證',
	verifying: '驗證中...',
	waitAlert: '驗證中... 請稍候。'
};

globalThis.$altcha.i18n.set('zh-hk', i18n);
