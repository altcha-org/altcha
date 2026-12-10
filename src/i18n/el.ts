import '../global';

const i18n = {
	ariaLinkLabel: 'Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)',
	enterCode: 'Εισαγάγετε κωδικό',
	enterCodeAria: 'Εισαγάγετε τον κωδικό από την εικόνα. Πατήστε Space για να ακούσετε τον κωδικό.',
	error: 'Η επαλήθευση απέτυχε. Δοκιμάστε ξανά αργότερα.',
	expired: 'Η επαλήθευση έληξε. Δοκιμάστε ξανά.',
	footer:
		'Προστατεύεται από το <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)">ALTCHA</a>',
	getAudioChallenge: 'Αναπαραγωγή του κωδικού σε ήχο',
	label: 'Δεν είμαι ρομπότ',
	loading: 'Φόρτωση...',
	reload: 'Λήψη νέου κωδικού',
	verify: 'Επαλήθευση',
	verificationRequired: 'Απαιτείται έλεγχος!',
	verified: 'Επαληθεύτηκε',
	verifying: 'Γίνεται επαλήθευση...',
	waitAlert: 'Γίνεται επαλήθευση... παρακαλώ περιμένετε.',
	cancel: 'Ακύρωση',
	close: 'Κλείσιμο παραθύρου επαλήθευσης',
	enterCodeFromImage:
		'Για να επιβεβαιώσετε ότι δεν είστε ρομπότ, εισαγάγετε τον κωδικό από την παρακάτω εικόνα.'
};

globalThis.$altcha.i18n.set('el', i18n);
