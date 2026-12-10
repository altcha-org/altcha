import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)',
	enterCode: 'ኮድ አስገባ',
	enterCodeAria: 'ከምስሉ ላይ ያለውን ኮድ ያስገቡ። ኮዱን ለመስማት Space ን ይጫኑ።',
	error: 'ማረጋገጫ አልተሳካም። በኋላ ላይ እንደገና ይሞክሩ።',
	expired: 'ማረጋገጫው ጊዜው አልፏል። እንደገና ይሞክሩ።',
	footer:
		'በ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)">ALTCHA</a> የተጠበቀ',
	getAudioChallenge: 'የኮዱን ድምጽ አጫውት',
	label: 'እኔ ሮቦት አይደለሁም',
	loading: 'በመጫን ላይ...',
	reload: 'አዲስ ኮድ ያግኙ',
	verify: 'አረጋግጥ',
	verificationRequired: 'ማረጋገጫ ያስፈልጋል!',
	verified: 'ተረጋግጧል',
	verifying: 'በማረጋገጥ ላይ...',
	waitAlert: 'በማረጋገጥ ላይ... እባክዎ ይጠብቁ።',
	cancel: 'ይቅር',
	close: 'የማረጋገጫ መስኮቱን ዝጋ',
	audioError: 'ድምጹን ማጫወት አልተቻለም። እንደገና ለመሞከር አዲስ ኮድ ያግኙ።',
	codeImageAlt: 'የሚያስገቡት ኮድ የCAPTCHA ምስል',
	enterCodeFromImage: 'ሮቦት አለመሆንዎን ለማረጋገጥ፣ ከታች ካለው ምስል ላይ ያለውን ኮድ ያስገቡ።'
};

globalThis.$altcha.i18n.set('am', i18n);
