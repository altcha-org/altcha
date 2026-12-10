import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)',
	enterCode: 'أدخل الرمز',
	enterCodeAria: 'أدخل الرمز الظاهر في الصورة. اضغط على المسافة لسماع الرمز.',
	error: 'فشل التحقق. حاول مرة أخرى لاحقاً.',
	expired: 'انتهت صلاحية التحقق. حاول مرة أخرى.',
	footer:
		'محمي بواسطة <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)">ALTCHA</a>',
	getAudioChallenge: 'تشغيل الرمز صوتياً',
	label: 'أنا لست روبوتاً',
	loading: 'جارٍ التحميل...',
	reload: 'الحصول على رمز جديد',
	verify: 'تحقق',
	verificationRequired: 'مطلوب التحقق!',
	verified: 'تم التحقق',
	verifying: 'جارٍ التحقق...',
	waitAlert: 'جارٍ التحقق... يرجى الانتظار.',
	cancel: 'إلغاء',
	close: 'إغلاق نافذة التحقق',
	audioError: 'تعذّر تشغيل الصوت. احصل على رمز جديد للمحاولة مرة أخرى.',
	codeImageAlt: 'صورة CAPTCHA للرمز المطلوب إدخاله',
	enterCodeFromImage: 'للتأكيد على أنك لست روبوتاً، أدخل الرمز الظاهر في الصورة أدناه.'
};

globalThis.$altcha.i18n.set('ar', i18n);
