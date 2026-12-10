import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)',
	enterCode: 'הזן קוד',
	enterCodeAria: 'הזן את הקוד מהתמונה. לחץ על רווח כדי לשמוע את הקוד.',
	error: 'האימות נכשל. נסה שוב מאוחר יותר.',
	expired: 'תוקף האימות פג. נסה שוב.',
	footer:
		'מוגן על ידי <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)">ALTCHA</a>',
	getAudioChallenge: 'השמעת הקוד',
	label: 'אני לא רובוט',
	loading: 'טוען...',
	reload: 'קבלת קוד חדש',
	verify: 'אמת',
	verificationRequired: 'נדרש אימות!',
	verified: 'אומת',
	verifying: 'מאמת...',
	waitAlert: 'מבצע אימות... אנא המתן.',
	cancel: 'ביטול',
	close: 'סגירת חלון האימות',
	audioError: 'לא ניתן היה להשמיע את השמע. קבלו קוד חדש כדי לנסות שוב.',
	codeImageAlt: 'תמונת CAPTCHA של הקוד להזנה',
	enterCodeFromImage: 'כדי לאשר שאינך רובוט, הזן את הקוד מהתמונה למטה.'
};

globalThis.$altcha.i18n.set('he', i18n);
