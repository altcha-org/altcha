import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (官方网站，在新标签页中打开)',
	enterCode: '输入代码',
	enterCodeAria: '请输入图片中的验证码。按空格键收听验证码。',
	error: '验证失败。稍后再试。',
	expired: '验证已过期。请重试。',
	footer:
		'由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方网站，在新标签页中打开)">ALTCHA</a> 保护',
	getAudioChallenge: '播放验证码音频',
	label: '我不是机器人',
	loading: '加载中...',
	reload: '获取新验证码',
	verify: '验证',
	verificationRequired: '需要验证！',
	verified: '已验证',
	verifying: '正在验证...',
	waitAlert: '正在验证... 请稍等。',
	cancel: '取消',
	close: '关闭验证窗口',
	audioError: '无法播放音频。请获取新验证码后重试。',
	codeImageAlt: '包含待输入验证码的 CAPTCHA 图片',
	enterCodeFromImage: '为确认您不是机器人，请输入下图中显示的验证码。'
};

globalThis.$altcha.i18n.set('zh-cn', i18n);
