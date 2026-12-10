import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (trang web chính thức, mở trong tab mới)',
	enterCode: 'Nhập mã',
	enterCodeAria: 'Nhập mã từ hình ảnh. Nhấn Phím cách để nghe mã.',
	error: 'Xác minh thất bại. Vui lòng thử lại sau.',
	expired: 'Xác minh đã hết hạn. Vui lòng thử lại.',
	footer:
		'Được bảo vệ bởi <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (trang web chính thức, mở trong tab mới)">ALTCHA</a>',
	getAudioChallenge: 'Phát âm thanh mã',
	label: 'Tôi không phải là robot',
	loading: 'Đang tải...',
	reload: 'Lấy mã mới',
	verify: 'Xác minh',
	verificationRequired: 'Yêu cầu xác minh!',
	verified: 'Đã xác minh',
	verifying: 'Đang xác minh...',
	waitAlert: 'Đang xác minh... vui lòng chờ.',
	cancel: 'Hủy bỏ',
	close: 'Đóng cửa sổ xác minh',
	audioError: 'Không thể phát âm thanh. Hãy lấy mã mới để thử lại.',
	codeImageAlt: 'Hình ảnh CAPTCHA chứa mã cần nhập',
	enterCodeFromImage: 'Để xác nhận bạn không phải là robot, vui lòng nhập mã từ hình ảnh bên dưới.'
};

globalThis.$altcha.i18n.set('vi', i18n);
