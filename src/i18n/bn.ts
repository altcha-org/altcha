import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)',
	enterCode: 'কোড লিখুন',
	enterCodeAria: 'চিত্র থেকে কোডটি লিখুন। কোডটি শুনতে স্পেস বাটন টিপুন।',
	error: 'যাচাইকরণ ব্যর্থ হয়েছে। পরে আবার চেষ্টা করুন।',
	expired: 'যাচাইকরণ সময়সীমা শেষ হয়েছে। আবার চেষ্টা করুন।',
	footer:
		'দ্বারা সুরক্ষিত <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)">ALTCHA</a>',
	getAudioChallenge: 'কোডের অডিও চালান',
	label: 'আমি রোবট নই',
	loading: 'লোড হচ্ছে...',
	reload: 'নতুন কোড পান',
	verify: 'যাচাই করুন',
	verificationRequired: 'যাচাই প্রয়োজন!',
	verified: 'যাচাই করা হয়েছে',
	verifying: 'যাচাই করা হচ্ছে...',
	waitAlert: 'যাচাই করা হচ্ছে... দয়া করে অপেক্ষা করুন।',
	cancel: 'বাতিল করুন',
	close: 'যাচাইকরণ উইন্ডো বন্ধ করুন',
	audioError: 'অডিও চালানো যায়নি। আবার চেষ্টা করতে নতুন কোড পান।',
	codeImageAlt: 'লিখতে হবে এমন কোডের CAPTCHA চিত্র',
	enterCodeFromImage: 'আপনি রোবট নন তা নিশ্চিত করতে, নীচের চিত্র থেকে কোডটি লিখুন।'
};

globalThis.$altcha.i18n.set('bn', i18n);
