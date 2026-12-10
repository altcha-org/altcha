import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (公式ウェブサイト、新しいタブで開きます)',
	enterCode: 'コードを入力',
	enterCodeAria: '画像のコードを入力してください。スペースキーを押すとコードを音声で再生します。',
	error: '認証に失敗しました。後でもう一度試してください。',
	expired: '認証が期限切れです。再試行してください。',
	footer:
		'保護されています <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (公式ウェブサイト、新しいタブで開きます)">ALTCHA</a>',
	getAudioChallenge: 'コードの音声を再生',
	label: '私はロボットではありません',
	loading: '読み込み中...',
	reload: '新しいコードを表示',
	verify: '確認',
	verificationRequired: '認証が必要です！',
	verified: '確認済み',
	verifying: '確認中...',
	waitAlert: '確認中...少々お待ちください。',
	cancel: 'キャンセル',
	close: '認証ウィンドウを閉じる',
	audioError: '音声を再生できませんでした。新しいコードを表示して、もう一度お試しください。',
	codeImageAlt: '入力するコードのCAPTCHA画像',
	enterCodeFromImage: 'ロボットではないことを確認するため、下の画像のコードを入力してください。'
};

globalThis.$altcha.i18n.set('ja', i18n);
