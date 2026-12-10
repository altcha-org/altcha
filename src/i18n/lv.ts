import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)',
	enterCode: 'Ievadiet kodu',
	enterCodeAria: 'Ievadiet kodu no attēla. Nospiediet atstarpes taustiņu, lai noklausītos kodu.',
	error: 'Verifikācija neizdevās. Mēģiniet vēlāk vēlreiz.',
	expired: 'Verifikācijas laiks ir beidzies. Mēģiniet vēlreiz.',
	footer:
		'Aizsargāts ar <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)">ALTCHA</a>',
	getAudioChallenge: 'Atskaņot koda audio',
	label: 'Es neesmu robots',
	loading: 'Notiek ielāde...',
	reload: 'Saņemt jaunu kodu',
	verify: 'Verificēt',
	verificationRequired: 'Nepieciešama verifikācija!',
	verified: 'Verificēts',
	verifying: 'Notiek verifikācija...',
	waitAlert: 'Notiek verifikācija... lūdzu, uzgaidiet.',
	cancel: 'Atcelt',
	close: 'Aizvērt verifikācijas logu',
	audioError: 'Audio nevarēja atskaņot. Saņemiet jaunu kodu, lai mēģinātu vēlreiz.',
	codeImageAlt: 'Ievadāmā koda CAPTCHA attēls',
	enterCodeFromImage: 'Lai apstiprinātu, ka neesat robots, ievadiet kodu no zemāk redzamā attēla.'
};

globalThis.$altcha.i18n.set('lv', i18n);
