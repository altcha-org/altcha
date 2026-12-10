import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (situs web resmi, terbuka di tab baru)',
	enterCode: 'Masukkan kode',
	enterCodeAria: 'Masukkan kode dari gambar. Tekan Spasi untuk mendengarkan kode.',
	error: 'Verifikasi gagal. Coba lagi nanti.',
	expired: 'Verifikasi telah kedaluwarsa. Coba lagi.',
	footer:
		'Dilindungi oleh <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (situs web resmi, terbuka di tab baru)">ALTCHA</a>',
	getAudioChallenge: 'Putar audio kode',
	label: 'Saya bukan robot',
	loading: 'Memuat...',
	reload: 'Dapatkan kode baru',
	verify: 'Verifikasi',
	verificationRequired: 'Verifikasi diperlukan!',
	verified: 'Terverifikasi',
	verifying: 'Memverifikasi...',
	waitAlert: 'Memverifikasi... harap tunggu.',
	cancel: 'Batal',
	close: 'Tutup jendela verifikasi',
	audioError: 'Audio tidak dapat diputar. Dapatkan kode baru untuk mencoba lagi.',
	codeImageAlt: 'Gambar CAPTCHA berisi kode yang harus dimasukkan',
	enterCodeFromImage: 'Untuk memastikan Anda bukan robot, masukkan kode dari gambar di bawah ini.'
};

globalThis.$altcha.i18n.set('id', i18n);
