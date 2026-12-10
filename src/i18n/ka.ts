import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)',
	enterCode: 'შეიყვანეთ კოდი',
	enterCodeAria: 'შეიყვანეთ კოდი სურათიდან. კოდის მოსასმენად დააჭირეთ Space-ს.',
	error: 'ვერიფიკაცია ჩაიშალა. სცადეთ მოგვიანებით.',
	expired: 'ვერიფიკაციის ვადა გავიდა. სცადეთ ხელახლა.',
	footer:
		'დაცულია <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)">ALTCHA</a>-ით',
	getAudioChallenge: 'კოდის აუდიოს დაკვრა',
	label: 'მე არ ვარ რობოტი',
	loading: 'იტვირთება...',
	reload: 'ახალი კოდის მიღება',
	verify: 'დადასტურება',
	verificationRequired: 'საჭიროა ვერიფიკაცია!',
	verified: 'დადასტურებულია',
	verifying: 'დადასტურება მიმდინარეობს...',
	waitAlert: 'დადასტურება მიმდინარეობს... გთხოვთ, დაიცადეთ.',
	cancel: 'გაუქმება',
	close: 'ვერიფიკაციის ფანჯრის დახურვა',
	enterCodeFromImage:
		'იმის დასადასტურებლად, რომ რობოტი არ ხართ, შეიყვანეთ კოდი ქვემოთ მოცემული სურათიდან.'
};

globalThis.$altcha.i18n.set('ka', i18n);
