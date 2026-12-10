(function(factory) {
  typeof define === "function" && define.amd ? define(factory) : factory();
})((function() {
  "use strict";
  const noop = () => {
  };
  function safe_not_equal(a, b) {
    return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
  }
  function subscribe_to_store(store2, run, invalidate) {
    if (store2 == null) {
      run(void 0);
      return noop;
    }
    const unsub = untrack(
      () => store2.subscribe(
        run,
        // @ts-expect-error
        invalidate
      )
    );
    return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
  }
  const subscriber_queue = [];
  function writable(value, start = noop) {
    let stop = null;
    const subscribers = /* @__PURE__ */ new Set();
    function set(new_value) {
      if (safe_not_equal(value, new_value)) {
        value = new_value;
        if (stop) {
          const run_queue = !subscriber_queue.length;
          for (const subscriber of subscribers) {
            subscriber[1]();
            subscriber_queue.push(subscriber, value);
          }
          if (run_queue) {
            for (let i = 0; i < subscriber_queue.length; i += 2) {
              subscriber_queue[i][0](subscriber_queue[i + 1]);
            }
            subscriber_queue.length = 0;
          }
        }
      }
    }
    function update(fn) {
      set(fn(
        /** @type {T} */
        value
      ));
    }
    function subscribe(run, invalidate = noop) {
      const subscriber = [run, invalidate];
      subscribers.add(subscriber);
      if (subscribers.size === 1) {
        stop = start(set, update) || noop;
      }
      run(
        /** @type {T} */
        value
      );
      return () => {
        subscribers.delete(subscriber);
        if (subscribers.size === 0 && stop) {
          stop();
          stop = null;
        }
      };
    }
    return { set, update, subscribe };
  }
  function get(store2) {
    let value;
    subscribe_to_store(store2, (_) => value = _)();
    return value;
  }
  let untracking = false;
  function untrack(fn) {
    var previous_untracking = untracking;
    try {
      untracking = true;
      return fn();
    } finally {
      untracking = previous_untracking;
    }
  }
  function store(defaultValue) {
    const scope = {
      get: (name) => {
        return get(scope.store)[name];
      },
      set: (name, value) => {
        if (typeof name === "string") {
          Object.assign(get(scope.store), {
            [name]: value
          });
        } else {
          Object.assign(get(scope.store), name);
        }
        scope.store.set(get(scope.store));
      },
      store: writable(defaultValue)
    };
    return scope;
  }
  globalThis.$altcha = globalThis.$altcha || {
    algorithms: /* @__PURE__ */ new Map(),
    defaults: store({}),
    i18n: store({}),
    instances: /* @__PURE__ */ new Set(),
    plugins: /* @__PURE__ */ new Set()
  };
  const i18n$12 = {
    ariaLinkLabel: "Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)",
    enterCode: "أدخل الرمز",
    enterCodeAria: "أدخل الرمز الظاهر في الصورة. اضغط على المسافة لسماع الرمز.",
    error: "فشل التحقق. حاول مرة أخرى لاحقاً.",
    expired: "انتهت صلاحية التحقق. حاول مرة أخرى.",
    footer: 'محمي بواسطة <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)">ALTCHA</a>',
    getAudioChallenge: "تشغيل الرمز صوتياً",
    label: "أنا لست روبوتاً",
    loading: "جارٍ التحميل...",
    reload: "الحصول على رمز جديد",
    verify: "تحقق",
    verificationRequired: "مطلوب التحقق!",
    verified: "تم التحقق",
    verifying: "جارٍ التحقق...",
    waitAlert: "جارٍ التحقق... يرجى الانتظار.",
    cancel: "إلغاء",
    close: "إغلاق نافذة التحقق",
    audioError: "تعذّر تشغيل الصوت. احصل على رمز جديد للمحاولة مرة أخرى.",
    codeImageAlt: "صورة CAPTCHA للرمز المطلوب إدخاله",
    enterCodeFromImage: "للتأكيد على أنك لست روبوتاً، أدخل الرمز الظاهر في الصورة أدناه."
  };
  globalThis.$altcha.i18n.set("ar", i18n$12);
  const i18n$11 = {
    ariaLinkLabel: "Altcha (официален уебсайт, отваря се в нов раздел)",
    enterCode: "Въведете код",
    enterCodeAria: "Въведете кода от изображението. Натиснете Space, за да чуете кода.",
    error: "Проверката неуспешна. Моля, опитайте по-късно.",
    expired: "Времето за проверка изтече. Моля, опитайте отново.",
    footer: 'Защитено от <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официален уебсайт, отваря се в нов раздел)">ALTCHA</a>',
    getAudioChallenge: "Възпроизвеждане на кода като аудио",
    label: "Аз не съм робот",
    loading: "Зареждане...",
    reload: "Нов код",
    verify: "Провери",
    verificationRequired: "Изисква се проверка!",
    verified: "Проверено",
    verifying: "Проверява се...",
    waitAlert: "Проверката е в процес... моля изчакайте.",
    cancel: "Отказ",
    close: "Затваряне на прозореца за проверка",
    audioError: "Аудиото не можа да бъде възпроизведено. Поискайте нов код, за да опитате отново.",
    codeImageAlt: "CAPTCHA изображение на кода за въвеждане",
    enterCodeFromImage: "За да потвърдите, че не сте робот, въведете кода от изображението по-долу."
  };
  globalThis.$altcha.i18n.set("bg", i18n$11);
  const i18n$10 = {
    ariaLinkLabel: "Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)",
    enterCode: "Увядзіце код",
    enterCodeAria: "Увядзіце код з малюнка. Націсніце прабел, каб пачуць код.",
    error: "Праверка не прайшла. Паспрабуйце пазней.",
    expired: "Тэрмін праверкі скончыўся. Паспрабуйце зноў.",
    footer: 'Абаронена <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)">ALTCHA</a>',
    getAudioChallenge: "Прайграць код у аўдыё",
    label: "Я не робат",
    loading: "Загрузка...",
    reload: "Атрымаць новы код",
    verify: "Праверыць",
    verificationRequired: "Патрабуецца праверка!",
    verified: "Праверана",
    verifying: "Правяраем...",
    waitAlert: "Праверка... калі ласка, пачакайце.",
    cancel: "Скасаваць",
    close: "Закрыць акно праверкі",
    audioError: "Не ўдалося прайграць аўдыё. Атрымайце новы код, каб паспрабаваць зноў.",
    codeImageAlt: "CAPTCHA-малюнак з кодам для ўводу",
    enterCodeFromImage: "Каб пацвердзіць, што вы не робат, увядзіце код з малюнка ніжэй."
  };
  globalThis.$altcha.i18n.set("be", i18n$10);
  const i18n$$ = {
    ariaLinkLabel: "Altcha (službena web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspjela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti zvučni zapis koda",
    label: "Nisam robot",
    loading: "Učitavanje...",
    reload: "Dohvati novi kod",
    verify: "Verifikuj",
    verificationRequired: "Verifikacija je obavezna!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikacija u toku... molimo vas da sačekate.",
    cancel: "Odustani",
    close: "Zatvori prozor za verifikaciju",
    audioError: "Zvučni zapis nije moguće reproducirati. Dohvatite novi kod da pokušate ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da potvrdite da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("bs", i18n$$);
  const i18n$_ = {
    ariaLinkLabel: "Altcha (lloc web oficial, s’obre en una pestanya nova)",
    enterCode: "Introdueix el codi",
    enterCodeAria: "Introdueix el codi de la imatge. Prem Espai per escoltar el codi.",
    error: "Verificació fallida. Torna-ho a provar més tard.",
    expired: "Verificació expirada. Torna-ho a provar.",
    footer: 'Protegit per <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (lloc web oficial, s’obre en una pestanya nova)">ALTCHA</a>',
    getAudioChallenge: "Reprodueix l’àudio del codi",
    label: "No sóc un robot",
    loading: "Carregant...",
    reload: "Obté un codi nou",
    verify: "Verificar",
    verificationRequired: "Es requereix verificació!",
    verified: "Verificat",
    verifying: "Verificant...",
    waitAlert: "Verificant... si us plau, espera.",
    cancel: "Cancel·la",
    close: "Tanca la finestra de verificació",
    audioError: "No s’ha pogut reproduir l’àudio. Obté un codi nou per tornar-ho a provar.",
    codeImageAlt: "Imatge CAPTCHA del codi que cal introduir",
    enterCodeFromImage: "Per confirmar que no ets un robot, introdueix el codi de la imatge següent."
  };
  globalThis.$altcha.i18n.set("ca", i18n$_);
  const i18n$Z = {
    ariaLinkLabel: "Altcha (oficiální web, otevře se na nové kartě)",
    enterCode: "Zadejte kód",
    enterCodeAria: "Zadejte kód z obrázku. Stisknutím mezerníku si kód poslechnete.",
    error: "Ověření selhalo. Zkuste to prosím později.",
    expired: "Ověření vypršelo. Zkuste to prosím znovu.",
    footer: 'Chráněno pomocí <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiální web, otevře se na nové kartě)">ALTCHA</a>',
    getAudioChallenge: "Přehrát zvukovou verzi kódu",
    label: "Nejsem robot",
    loading: "Načítání...",
    reload: "Získat nový kód",
    verify: "Ověřit",
    verificationRequired: "Vyžaduje se ověření!",
    verified: "Ověřeno",
    verifying: "Ověřování...",
    waitAlert: "Probíhá ověření... prosím počkejte.",
    cancel: "Zrušit",
    close: "Zavřít okno ověření",
    audioError: "Zvuk se nepodařilo přehrát. Získejte nový kód a zkuste to znovu.",
    codeImageAlt: "Obrázek CAPTCHA s kódem k zadání",
    enterCodeFromImage: "Abyste potvrdili, že nejste robot, zadejte kód z obrázku níže."
  };
  globalThis.$altcha.i18n.set("cs", i18n$Z);
  const i18n$Y = {
    ariaLinkLabel: "Altcha (officiel hjemmeside, åbner i en ny fane)",
    enterCode: "Indtast kode",
    enterCodeAria: "Indtast koden fra billedet. Tryk på mellemrumstasten for at høre koden.",
    error: "Verificering mislykkedes. Prøv venligst igen senere.",
    expired: "Verificering udløbet. Prøv venligst igen.",
    footer: 'Beskyttet af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiel hjemmeside, åbner i en ny fane)">ALTCHA</a>',
    getAudioChallenge: "Afspil koden som lyd",
    label: "Jeg er ikke en robot",
    loading: "Indlæser...",
    reload: "Få en ny kode",
    verify: "Verificer",
    verificationRequired: "Verificering kræves!",
    verified: "Verificeret",
    verifying: "Verificerer...",
    waitAlert: "Verificerer... vent venligst.",
    cancel: "Annuller",
    close: "Luk bekræftelsesvinduet",
    audioError: "Lyden kunne ikke afspilles. Få en ny kode for at prøve igen.",
    codeImageAlt: "CAPTCHA-billede af koden, der skal indtastes",
    enterCodeFromImage: "For at bekræfte, at du ikke er en robot, skal du indtaste koden fra billedet herunder."
  };
  globalThis.$altcha.i18n.set("da", i18n$Y);
  const i18n$X = {
    ariaLinkLabel: "Altcha (offizielle Website, öffnet in neuem Tab)",
    enterCode: "Code eingeben",
    enterCodeAria: "Geben Sie den Code aus dem Bild ein. Drücken Sie die Leertaste, um den Code anzuhören.",
    error: "Überprüfung fehlgeschlagen. Bitte versuchen Sie es später erneut.",
    expired: "Überprüfung abgelaufen. Bitte versuchen Sie es erneut.",
    footer: 'Geschützt durch <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offizielle Website, öffnet in neuem Tab)">ALTCHA</a>',
    getAudioChallenge: "Code als Audio abspielen",
    label: "Ich bin kein Roboter",
    loading: "Lade...",
    reload: "Neuen Code anzeigen",
    verify: "Überprüfen",
    verificationRequired: "Überprüfung erforderlich!",
    verified: "Überprüft",
    verifying: "Wird überprüft...",
    waitAlert: "Überprüfung läuft... bitte warten.",
    cancel: "Abbrechen",
    close: "Überprüfungsfenster schließen",
    audioError: "Das Audio konnte nicht abgespielt werden. Lassen Sie einen neuen Code anzeigen, um es erneut zu versuchen.",
    codeImageAlt: "CAPTCHA-Bild des einzugebenden Codes",
    enterCodeFromImage: "Um zu bestätigen, dass Sie kein Roboter sind, geben Sie den Code aus dem Bild unten ein."
  };
  globalThis.$altcha.i18n.set("de", i18n$X);
  const i18n$W = {
    ariaLinkLabel: "Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)",
    enterCode: "Εισαγάγετε κωδικό",
    enterCodeAria: "Εισαγάγετε τον κωδικό από την εικόνα. Πατήστε Space για να ακούσετε τον κωδικό.",
    error: "Η επαλήθευση απέτυχε. Δοκιμάστε ξανά αργότερα.",
    expired: "Η επαλήθευση έληξε. Δοκιμάστε ξανά.",
    footer: 'Προστατεύεται από το <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)">ALTCHA</a>',
    getAudioChallenge: "Αναπαραγωγή του κωδικού σε ήχο",
    label: "Δεν είμαι ρομπότ",
    loading: "Φόρτωση...",
    reload: "Λήψη νέου κωδικού",
    verify: "Επαλήθευση",
    verificationRequired: "Απαιτείται έλεγχος!",
    verified: "Επαληθεύτηκε",
    verifying: "Γίνεται επαλήθευση...",
    waitAlert: "Γίνεται επαλήθευση... παρακαλώ περιμένετε.",
    cancel: "Ακύρωση",
    close: "Κλείσιμο παραθύρου επαλήθευσης",
    audioError: "Δεν ήταν δυνατή η αναπαραγωγή του ήχου. Λάβετε νέο κωδικό για να δοκιμάσετε ξανά.",
    codeImageAlt: "Εικόνα CAPTCHA του κωδικού προς εισαγωγή",
    enterCodeFromImage: "Για να επιβεβαιώσετε ότι δεν είστε ρομπότ, εισαγάγετε τον κωδικό από την παρακάτω εικόνα."
  };
  globalThis.$altcha.i18n.set("el", i18n$W);
  const i18n$V = {
    ariaLinkLabel: "Altcha (sitio web oficial, se abre en una nueva pestaña)",
    enterCode: "Introduce el código",
    enterCodeAria: "Introduce el código de la imagen. Pulsa Espacio para escuchar el código.",
    error: "Falló la verificación. Por favor intente nuevamente más tarde.",
    expired: "Verificación expirada. Por favor intente nuevamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
    getAudioChallenge: "Reproducir el audio del código",
    label: "No soy un robot",
    loading: "Cargando...",
    reload: "Obtener un nuevo código",
    verify: "Verificar",
    verificationRequired: "¡Verificación requerida!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor espere.",
    cancel: "Cancelar",
    close: "Cerrar la ventana de verificación",
    audioError: "No se ha podido reproducir el audio. Obtén un nuevo código para volver a intentarlo.",
    codeImageAlt: "Imagen CAPTCHA del código que debes introducir",
    enterCodeFromImage: "Para confirmar que no eres un robot, introduce el código de la imagen de abajo."
  };
  globalThis.$altcha.i18n.set("es-es", i18n$V);
  const i18n$U = {
    ariaLinkLabel: "Altcha (sitio web oficial, se abre en una nueva pestaña)",
    enterCode: "Ingresa el código",
    enterCodeAria: "Ingresa el código de la imagen. Presiona Espacio para escuchar el código.",
    error: "Falló la verificación. Por favor vuelve a intentarlo más tarde.",
    expired: "La verificación expiró. Por favor inténtalo de nuevo.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
    getAudioChallenge: "Reproducir el audio del código",
    label: "No soy un robot",
    loading: "Cargando...",
    reload: "Obtener un código nuevo",
    verify: "Verificar",
    verificationRequired: "¡Verificación requerida!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor espera.",
    cancel: "Cancelar",
    close: "Cerrar ventana de verificación",
    audioError: "No se pudo reproducir el audio. Obtén un código nuevo para volver a intentarlo.",
    codeImageAlt: "Imagen CAPTCHA del código que debes ingresar",
    enterCodeFromImage: "Para confirmar que no eres un robot, ingresa el código de la imagen a continuación."
  };
  globalThis.$altcha.i18n.set("es-419", i18n$U);
  const i18n$T = {
    ariaLinkLabel: "Altcha (ametlik veebisait, avaneb uuel vahelehel)",
    enterCode: "Sisesta kood",
    enterCodeAria: "Sisestage pildil olev kood. Koodi kuulamiseks vajutage tühikut.",
    error: "Kinnitamine ebaõnnestus. Proovi hiljem uuesti.",
    expired: "Kinnitamine aegus. Proovi uuesti.",
    footer: 'Kaitstud <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ametlik veebisait, avaneb uuel vahelehel)">ALTCHA</a> poolt',
    getAudioChallenge: "Esita kood helina",
    label: "Ma ei ole robot",
    loading: "Laadimine...",
    reload: "Hangi uus kood",
    verify: "Kinnita",
    verificationRequired: "Kontroll on vajalik!",
    verified: "Kinnitatud",
    verifying: "Kinnitamine...",
    waitAlert: "Kinnitamine... palun oota.",
    cancel: "Tühista",
    close: "Sulge kinnitusaken",
    audioError: "Heli ei õnnestunud esitada. Proovimiseks hangi uus kood.",
    codeImageAlt: "Sisestatava koodi CAPTCHA-pilt",
    enterCodeFromImage: "Kinnitamaks, et te ei ole robot, sisestage alloleval pildil olev kood."
  };
  globalThis.$altcha.i18n.set("et", i18n$T);
  const i18n$S = {
    ariaLinkLabel: "Altcha (webgune ofiziala, fitxa berri batean irekitzen da)",
    enterCode: "Sartu kodea",
    enterCodeAria: "Idatzi irudiko kodea. Sakatu Espazioa kodea entzuteko.",
    error: "Egiaztatzeak huts egin du. Saiatu berriro geroago.",
    expired: "Egiaztatzea iraungi da. Saiatu berriro.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (webgune ofiziala, fitxa berri batean irekitzen da)">ALTCHA</a>k babestuta',
    getAudioChallenge: "Erreproduzitu kodearen audioa",
    label: "Ez naiz robot bat",
    loading: "Kargatzen...",
    reload: "Lortu kode berri bat",
    verify: "Egiaztatu",
    verificationRequired: "Egiaztatzea beharrezkoa da!",
    verified: "Egiaztatuta",
    verifying: "Egiaztatzen...",
    waitAlert: "Egiaztatzen... itxaron mesedez.",
    cancel: "Utzi",
    close: "Itxi egiaztapen-leihoa",
    audioError: "Ezin izan da audioa erreproduzitu. Lortu kode berri bat berriro saiatzeko.",
    codeImageAlt: "Idatzi beharreko kodearen CAPTCHA irudia",
    enterCodeFromImage: "Robot bat ez zarela berresteko, idatzi beheko irudiko kodea."
  };
  globalThis.$altcha.i18n.set("eu", i18n$S);
  const i18n$R = {
    ariaLinkLabel: "Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)",
    enterCode: "کد را وارد کنید",
    enterCodeAria: "کد داخل تصویر را وارد کنید. برای شنیدن کد، Space را فشار دهید.",
    error: "احراز هویت ناموفق بود. بعداً دوباره تلاش کنید.",
    expired: "احراز هویت منقضی شد. دوباره تلاش کنید.",
    footer: 'محافظت شده توسط <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)">ALTCHA</a>',
    getAudioChallenge: "پخش صوتی کد",
    label: "من ربات نیستم",
    loading: "در حال بارگذاری...",
    reload: "دریافت کد جدید",
    verify: "تایید",
    verificationRequired: "احراز هویت لازم است!",
    verified: "تایید شد",
    verifying: "در حال تایید...",
    waitAlert: "در حال تایید... لطفا منتظر بمانید.",
    cancel: "لغو کردن",
    close: "بستن پنجره تأیید",
    audioError: "پخش صدا ممکن نشد. برای تلاش دوباره، کد جدید دریافت کنید.",
    codeImageAlt: "تصویر CAPTCHA کدی که باید وارد شود",
    enterCodeFromImage: "برای تأیید اینکه ربات نیستید، کد تصویر زیر را وارد کنید."
  };
  globalThis.$altcha.i18n.set("fa", i18n$R);
  const i18n$Q = {
    ariaLinkLabel: "Altcha (offiziell Websäit, gëtt an engem neien Tab opgemaach)",
    enterCode: "Code aginn",
    enterCodeAria: "Gitt de Code aus dem Bild an. Dréckt op d’Weltraumtast fir de Code ze héieren.",
    error: "Verifikatioun ass feelgeschloen. Probéiert méi spéit nach emol.",
    expired: "Verifikatioun ofgelaf. Probéiert nach emol.",
    footer: 'Geschützt vun <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offiziell Websäit, gëtt an engem neien Tab opgemaach)">ALTCHA</a>',
    getAudioChallenge: "Code als Audio ofspillen",
    label: "Ech sinn keen Robot",
    loading: "Lueden...",
    reload: "Neie Code kréien",
    verify: "Verifizéieren",
    verificationRequired: "Verifikatioun néideg!",
    verified: "Verifizéiert",
    verifying: "Verifizéieren...",
    waitAlert: "Verifizéieren... waart wgl.",
    cancel: "Ofbriechen",
    close: "Verifikatiounsfënster zoumaachen",
    audioError: "D’Audio konnt net ofgespillt ginn. Kritt en neie Code, fir et nach eng Kéier ze probéieren.",
    codeImageAlt: "CAPTCHA-Bild vum Code fir anzeginn",
    enterCodeFromImage: "Fir ze bestätegen, datt dir keen Robot sidd, gitt de Code aus dem Bild hei drënner an."
  };
  globalThis.$altcha.i18n.set("lb", i18n$Q);
  const i18n$P = {
    ariaLinkLabel: "Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)",
    enterCode: "Syötä koodi",
    enterCodeAria: "Kirjoita kuvassa näkyvä koodi. Paina välilyöntiä kuullaksesi koodin.",
    error: "Varmennus epäonnistui. Yritä myöhemmin uudelleen.",
    expired: "Varmennus vanhentui. Yritä uudelleen.",
    footer: 'Suojattu <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)">ALTCHA</a>:lla',
    getAudioChallenge: "Toista koodi äänenä",
    label: "En ole robotti",
    loading: "Ladataan...",
    reload: "Hae uusi koodi",
    verify: "Vahvista",
    verificationRequired: "Vahvistus vaaditaan!",
    verified: "Vahvistettu",
    verifying: "Vahvistetaan...",
    waitAlert: "Vahvistetaan... odota hetki.",
    cancel: "Peruuta",
    close: "Sulje vahvistusikkuna",
    audioError: "Ääntä ei voitu toistaa. Hae uusi koodi ja yritä uudelleen.",
    codeImageAlt: "CAPTCHA-kuva syötettävästä koodista",
    enterCodeFromImage: "Vahvista, ettet ole robotti, syöttämällä alla olevan kuvan koodi."
  };
  globalThis.$altcha.i18n.set("fi", i18n$P);
  const i18n$O = {
    ariaLinkLabel: "Altcha (site officiel, s’ouvre dans un nouvel onglet)",
    enterCode: "Entrez le code",
    enterCodeAria: "Entrez le code de l’image. Appuyez sur la barre d’espace pour écouter le code.",
    error: "Échec de la vérification. Réessayez plus tard.",
    expired: "La vérification a expiré. Réessayez.",
    footer: 'Protégé par <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site officiel, s’ouvre dans un nouvel onglet)">ALTCHA</a>',
    getAudioChallenge: "Démarrer la lecture audio du code",
    label: "Je ne suis pas un robot",
    loading: "Chargement...",
    reload: "Afficher un nouveau code",
    verify: "Vérifier",
    verificationRequired: "Vérification requise !",
    verified: "Vérifié",
    verifying: "Vérification en cours...",
    waitAlert: "Vérification en cours... veuillez patienter.",
    cancel: "Annuler",
    close: "Fermer la fenêtre de vérification",
    audioError: "Impossible de lire l’audio. Affichez un nouveau code pour réessayer.",
    codeImageAlt: "Image CAPTCHA du code à saisir",
    enterCodeFromImage: "Pour confirmer que vous n’êtes pas un robot, entrez le code de l’image ci-dessous."
  };
  globalThis.$altcha.i18n.set("fr-ca", i18n$O);
  const i18n$N = {
    ariaLinkLabel: "Altcha (site officiel, s’ouvre dans un nouvel onglet)",
    enterCode: "Entrez le code",
    enterCodeAria: "Entrez le code de l’image. Appuyez sur Espace pour écouter le code.",
    error: "Échec de la vérification. Essayez à nouveau plus tard.",
    expired: "La vérification a expiré. Essayez à nouveau.",
    footer: 'Protégé par <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site officiel, s’ouvre dans un nouvel onglet)">ALTCHA</a>',
    getAudioChallenge: "Démarrer la lecture audio du code",
    label: "Je ne suis pas un robot",
    loading: "Chargement...",
    reload: "Afficher un nouveau code",
    verify: "Vérifier",
    verificationRequired: "Vérification requise !",
    verified: "Vérifié",
    verifying: "Vérification en cours...",
    waitAlert: "Vérification en cours... veuillez patienter.",
    cancel: "Annuler",
    close: "Fermer la fenêtre de vérification",
    audioError: "Impossible de lire l’audio. Affichez un nouveau code pour réessayer.",
    codeImageAlt: "Image CAPTCHA du code à saisir",
    enterCodeFromImage: "Pour confirmer que vous n’êtes pas un robot, entrez le code de l’image ci-dessous."
  };
  globalThis.$altcha.i18n.set("fr-fr", i18n$N);
  const i18n$M = {
    ariaLinkLabel: "Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)",
    enterCode: "Iontráil cód",
    enterCodeAria: "Cuir isteach an cód ón íomhá. Brúigh Spás chun an cód a chloisteáil.",
    error: "Theip ar an bhfíorú. Bain triail eile as níos déanaí.",
    expired: "Tá an fíorú as feidhm. Bain triail eile as.",
    footer: 'Cosanta ag <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)">ALTCHA</a>',
    getAudioChallenge: "Seinn fuaim an chóid",
    label: "Níl mé i mo róbat",
    loading: "Á luchtú...",
    reload: "Faigh cód nua",
    verify: "Fíoraigh",
    verificationRequired: "Fíorú riachtanach!",
    verified: "Fíoraithe",
    verifying: "Fíorú ar siúl...",
    waitAlert: "Fíorú ar siúl... fan go fóill.",
    cancel: "Cealaigh",
    close: "Dún an fhuinneog fíoraithe",
    audioError: "Níorbh fhéidir an fhuaim a sheinm. Faigh cód nua chun triail eile a bhaint as.",
    codeImageAlt: "Íomhá CAPTCHA den chód le cur isteach",
    enterCodeFromImage: "Chun a dhearbhú nach róbat thú, cuir isteach an cód ón íomhá thíos."
  };
  globalThis.$altcha.i18n.set("ga", i18n$M);
  const i18n$L = {
    ariaLinkLabel: "Altcha (službena web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite razmaknicu da biste čuli kod.",
    error: "Provjera nije uspjela. Molimo pokušajte kasnije.",
    expired: "Provjera je istekla. Molimo pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Reproduciraj zvučni zapis koda",
    label: "Ja nisam robot",
    loading: "Učitavanje...",
    reload: "Prikaži novi kod",
    verify: "Provjeri",
    verificationRequired: "Potrebna je provjera!",
    verified: "Provjereno",
    verifying: "Provjeravanje...",
    waitAlert: "Provjera je u tijeku... molimo pričekajte.",
    cancel: "Odustani",
    close: "Zatvori prozor provjere",
    audioError: "Zvučni zapis nije moguće reproducirati. Prikažite novi kod i pokušajte ponovno.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("hr", i18n$L);
  const i18n$K = {
    ariaLinkLabel: "Altcha (hivatalos weboldal, új lapon nyílik meg)",
    enterCode: "Írja be a kódot",
    enterCodeAria: "Írja be a képen látható kódot. Nyomja meg a Szóköz billentyűt a kód meghallgatásához.",
    error: "A hitelesítés nem sikerült. Próbáld meg később újra.",
    expired: "A hitelesítés lejárt. Próbáld újra.",
    footer: 'Védve a következő által: <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (hivatalos weboldal, új lapon nyílik meg)">ALTCHA</a>',
    getAudioChallenge: "A kód lejátszása hangként",
    label: "Nem vagyok robot",
    loading: "Betöltés...",
    reload: "Új kód kérése",
    verify: "Ellenőrzés",
    verificationRequired: "Ellenőrzés szükséges!",
    verified: "Ellenőrizve",
    verifying: "Ellenőrzés folyamatban...",
    waitAlert: "Ellenőrzés folyamatban... kérlek várj.",
    cancel: "Mégse",
    close: "Ellenőrző ablak bezárása",
    audioError: "A hangot nem sikerült lejátszani. Kérjen új kódot az újrapróbálkozáshoz.",
    codeImageAlt: "CAPTCHA-kép a beírandó kóddal",
    enterCodeFromImage: "Annak megerősítéséhez, hogy nem robot, adja meg az alábbi képen látható kódot."
  };
  globalThis.$altcha.i18n.set("hu", i18n$K);
  const i18n$J = {
    ariaLinkLabel: "Altcha (opinber vefsíða, opnast í nýjum flipa)",
    enterCode: "Sláðu inn kóða",
    enterCodeAria: "Sláðu inn kóðann af myndinni. Ýttu á Space til að heyra kóðann.",
    error: "Staðfesting mistókst. Reyndu aftur síðar.",
    expired: "Staðfesting er útrunnin. Reyndu aftur.",
    footer: 'Verndað af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (opinber vefsíða, opnast í nýjum flipa)">ALTCHA</a>',
    getAudioChallenge: "Spila kóðann sem hljóð",
    label: "Ég er ekki robot",
    loading: "Hleður...",
    reload: "Fá nýjan kóða",
    verify: "Staðfesta",
    verificationRequired: "Staðfesting er nauðsynleg!",
    verified: "Staðfest",
    verifying: "Að staðfesta...",
    waitAlert: "Að staðfesta... vinsamlegast bíða.",
    cancel: "Hætta við",
    close: "Loka staðfestingarglugga",
    audioError: "Ekki tókst að spila hljóðið. Fáðu nýjan kóða til að reyna aftur.",
    codeImageAlt: "CAPTCHA-mynd af kóðanum sem á að slá inn",
    enterCodeFromImage: "Til að staðfesta að þú sért ekki robot skaltu slá inn kóðann af myndinni hér að neðan."
  };
  globalThis.$altcha.i18n.set("is", i18n$J);
  const i18n$I = {
    ariaLinkLabel: "Altcha (sito ufficiale, si apre in una nuova scheda)",
    enterCode: "Inserisci il codice",
    enterCodeAria: "Inserisci il codice dell’immagine. Premi Spazio per ascoltare il codice.",
    error: "Verifica fallita. Riprova più tardi.",
    expired: "Verifica scaduta. Riprova.",
    footer: 'Protetto da <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sito ufficiale, si apre in una nuova scheda)">ALTCHA</a>',
    getAudioChallenge: "Riproduci l’audio del codice",
    label: "Non sono un robot",
    loading: "Caricamento...",
    reload: "Ottieni un nuovo codice",
    verify: "Verifica",
    verificationRequired: "Verifica richiesta!",
    verified: "Verificato",
    verifying: "Verifica in corso...",
    waitAlert: "Verifica in corso... attendere.",
    cancel: "Annulla",
    close: "Chiudi la finestra di verifica",
    audioError: "Impossibile riprodurre l’audio. Ottieni un nuovo codice per riprovare.",
    codeImageAlt: "Immagine CAPTCHA del codice da inserire",
    enterCodeFromImage: "Per confermare che non sei un robot, inserisci il codice dell’immagine sottostante."
  };
  globalThis.$altcha.i18n.set("it", i18n$I);
  const i18n$H = {
    ariaLinkLabel: "Altcha (oficiali svetainė, atsidaro naujame skirtuke)",
    enterCode: "Įveskite kodą",
    enterCodeAria: "Įveskite kodą iš paveikslėlio. Paspauskite tarpo klavišą, kad išgirstumėte kodą.",
    error: "Patvirtinimas nepavyko. Bandykite vėliau.",
    expired: "Patvirtinimo laikas baigėsi. Bandykite dar kartą.",
    footer: 'Apsaugota <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiali svetainė, atsidaro naujame skirtuke)">ALTCHA</a>',
    getAudioChallenge: "Paleisti kodo garso įrašą",
    label: "Aš nesu robotas",
    loading: "Įkeliama...",
    reload: "Gauti naują kodą",
    verify: "Patvirtinti",
    verificationRequired: "Reikalingas patvirtinimas!",
    verified: "Patvirtinta",
    verifying: "Tikrinama...",
    waitAlert: "Tikrinama... prašome palaukti.",
    cancel: "Atšaukti",
    close: "Uždaryti patvirtinimo langą",
    audioError: "Nepavyko paleisti garso įrašo. Gaukite naują kodą ir bandykite dar kartą.",
    codeImageAlt: "Įvestino kodo CAPTCHA paveikslėlis",
    enterCodeFromImage: "Norėdami patvirtinti, kad nesate robotas, įveskite kodą iš paveikslėlio žemiau."
  };
  globalThis.$altcha.i18n.set("lt", i18n$H);
  const i18n$G = {
    ariaLinkLabel: "Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)",
    enterCode: "Ievadiet kodu",
    enterCodeAria: "Ievadiet kodu no attēla. Nospiediet atstarpes taustiņu, lai noklausītos kodu.",
    error: "Verifikācija neizdevās. Mēģiniet vēlāk vēlreiz.",
    expired: "Verifikācijas laiks ir beidzies. Mēģiniet vēlreiz.",
    footer: 'Aizsargāts ar <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)">ALTCHA</a>',
    getAudioChallenge: "Atskaņot koda audio",
    label: "Es neesmu robots",
    loading: "Notiek ielāde...",
    reload: "Saņemt jaunu kodu",
    verify: "Verificēt",
    verificationRequired: "Nepieciešama verifikācija!",
    verified: "Verificēts",
    verifying: "Notiek verifikācija...",
    waitAlert: "Notiek verifikācija... lūdzu, uzgaidiet.",
    cancel: "Atcelt",
    close: "Aizvērt verifikācijas logu",
    audioError: "Audio nevarēja atskaņot. Saņemiet jaunu kodu, lai mēģinātu vēlreiz.",
    codeImageAlt: "Ievadāmā koda CAPTCHA attēls",
    enterCodeFromImage: "Lai apstiprinātu, ka neesat robots, ievadiet kodu no zemāk redzamā attēla."
  };
  globalThis.$altcha.i18n.set("lv", i18n$G);
  const i18n$F = {
    ariaLinkLabel: "Altcha (zvanična web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspjela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno putem <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti audio zapis koda",
    label: "Nijesam robot",
    loading: "Učitavanje...",
    reload: "Prikaži novi kod",
    verify: "Verifikuj",
    verificationRequired: "Potrebna je verifikacija!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikujem... molimo sačekajte.",
    cancel: "Odustani",
    close: "Zatvori prozor za provjeru",
    audioError: "Audio zapis nije moguće pustiti. Prikažite novi kod i pokušajte ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da nijeste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("me", i18n$F);
  const i18n$E = {
    ariaLinkLabel: "Altcha (официјален веб-сајт, се отвора во ново јазиче)",
    enterCode: "Внесете код",
    enterCodeAria: "Внесете го кодот од сликата. Притиснете Space за да го слушнете кодот.",
    error: "Проверката не успеа. Обидете се подоцна.",
    expired: "Проверката истече. Обидете се повторно.",
    footer: 'Заштитено со <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официјален веб-сајт, се отвора во ново јазиче)">ALTCHA</a>',
    getAudioChallenge: "Пушти го аудиото на кодот",
    label: "Јас не сум робот",
    loading: "Се вчитува...",
    reload: "Добијте нов код",
    verify: "Провери",
    verificationRequired: "Потребна е проверка!",
    verified: "Потврдено",
    verifying: "Се проверува...",
    waitAlert: "Се проверува... ве молиме почекајте.",
    cancel: "Откажи",
    close: "Затвори го прозорецот за верификација",
    audioError: "Аудиото не може да се пушти. Добијте нов код за да се обидете повторно.",
    codeImageAlt: "CAPTCHA слика на кодот за внесување",
    enterCodeFromImage: "За да потврдите дека не сте робот, внесете го кодот од сликата подолу."
  };
  globalThis.$altcha.i18n.set("mk", i18n$E);
  const i18n$D = {
    ariaLinkLabel: "Altcha (sit uffiċjali, jinfetaħ f’tab ġdida)",
    enterCode: "Idħol il-kodiċi",
    enterCodeAria: "Daħħal il-kodiċi mill-immaġni. Agħfas Spazju biex tisma’ l-kodiċi.",
    error: "Il-verifika falliet. Erġa’ pprova aktar tard.",
    expired: "Il-verifika skadiet. Erġa’ pprova.",
    footer: 'Protett minn <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sit uffiċjali, jinfetaħ f’tab ġdida)">ALTCHA</a>',
    getAudioChallenge: "Indaqq l-awdjo tal-kodiċi",
    label: "M’inix robot",
    loading: "Qed jitgħabba...",
    reload: "Ikseb kodiċi ġdid",
    verify: "Ivverifika",
    verificationRequired: "Verifika meħtieġa!",
    verified: "Ivverifikat",
    verifying: "Verifika għaddejja...",
    waitAlert: "Verifika għaddejja... stenna ftit.",
    cancel: "Ikkanċella",
    close: "Agħlaq it-tieqa tal-verifika",
    audioError: "L-awdjo ma setax jindaqq. Ikseb kodiċi ġdid biex terġa’ tipprova.",
    codeImageAlt: "Immaġni CAPTCHA tal-kodiċi li trid iddaħħal",
    enterCodeFromImage: "Biex tikkonferma li m’intix robot, daħħal il-kodiċi mill-immaġni hawn taħt."
  };
  globalThis.$altcha.i18n.set("mt", i18n$D);
  const i18n$C = {
    ariaLinkLabel: "Altcha (offisiell nettside, åpnes i ny fane)",
    enterCode: "Skriv inn kode",
    enterCodeAria: "Skriv inn koden fra bildet. Trykk på Space for å høre koden.",
    error: "Verifisering mislyktes. Prøv igjen senere.",
    expired: "Verifiseringen utløp. Prøv igjen.",
    footer: 'Beskyttet av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offisiell nettside, åpnes i ny fane)">ALTCHA</a>',
    getAudioChallenge: "Spill av koden som lyd",
    label: "Jeg er ikke en robot",
    loading: "Laster...",
    reload: "Få en ny kode",
    verify: "Verifiser",
    verificationRequired: "Verifisering kreves!",
    verified: "Verifisert",
    verifying: "Verifiserer...",
    waitAlert: "Verifiserer... vennligst vent.",
    cancel: "Avbryt",
    close: "Lukk verifiseringsvinduet",
    audioError: "Lyden kunne ikke spilles av. Få en ny kode for å prøve igjen.",
    codeImageAlt: "CAPTCHA-bilde av koden som skal skrives inn",
    enterCodeFromImage: "For å bekrefte at du ikke er en robot, skriv inn koden fra bildet nedenfor."
  };
  globalThis.$altcha.i18n.set("nb", i18n$C);
  const i18n$B = {
    ariaLinkLabel: "Altcha (officiële website, opent in een nieuw tabblad)",
    enterCode: "Voer code in",
    enterCodeAria: "Voer de code uit de afbeelding in. Druk op Spatie om de code te horen.",
    error: "Verificatie mislukt. Probeer het later opnieuw.",
    expired: "Verificatie verlopen. Probeer het opnieuw.",
    footer: 'Beschermd door <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiële website, opent in een nieuw tabblad)">ALTCHA</a>',
    getAudioChallenge: "Code als audio afspelen",
    label: "Ik ben geen robot",
    loading: "Laden...",
    reload: "Nieuwe code ophalen",
    verify: "Verifiëren",
    verificationRequired: "Verificatie vereist!",
    verified: "Geverifieerd",
    verifying: "Bezig met verifiëren...",
    waitAlert: "Bezig met verifiëren... even geduld a.u.b.",
    cancel: "Annuleren",
    close: "Verificatievenster sluiten",
    audioError: "De audio kon niet worden afgespeeld. Haal een nieuwe code op om het opnieuw te proberen.",
    codeImageAlt: "CAPTCHA-afbeelding van de in te voeren code",
    enterCodeFromImage: "Om te bevestigen dat u geen robot bent, voert u de code uit de onderstaande afbeelding in."
  };
  globalThis.$altcha.i18n.set("nl", i18n$B);
  const i18n$A = {
    ariaLinkLabel: "Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)",
    enterCode: "Wprowadź kod",
    enterCodeAria: "Wpisz kod z obrazka. Naciśnij Spację, aby odsłuchać kod.",
    error: "Weryfikacja nie powiodła się. Spróbuj ponownie później.",
    expired: "Weryfikacja wygasła. Spróbuj ponownie.",
    footer: 'Chronione przez <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)">ALTCHA</a>',
    getAudioChallenge: "Odtwórz kod w formie dźwiękowej",
    label: "Nie jestem robotem",
    loading: "Ładowanie...",
    reload: "Pokaż nowy kod",
    verify: "Zweryfikuj",
    verificationRequired: "Wymagana weryfikacja!",
    verified: "Zweryfikowano",
    verifying: "Weryfikacja...",
    waitAlert: "Trwa weryfikacja... proszę czekać.",
    cancel: "Anuluj",
    close: "Zamknij okno weryfikacji",
    audioError: "Nie udało się odtworzyć dźwięku. Pokaż nowy kod, aby spróbować ponownie.",
    codeImageAlt: "Obrazek CAPTCHA z kodem do wpisania",
    enterCodeFromImage: "Aby potwierdzić, że nie jesteś robotem, wprowadź kod z poniższego obrazka."
  };
  globalThis.$altcha.i18n.set("pl", i18n$A);
  const i18n$z = {
    ariaLinkLabel: "Altcha (site oficial, abre num novo separador)",
    enterCode: "Introduza o código",
    enterCodeAria: "Introduza o código da imagem. Prima Espaço para ouvir o código.",
    error: "A verificação falhou. Por favor, tente novamente mais tarde.",
    expired: "Verificação expirada. Por favor, tente novamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre num novo separador)">ALTCHA</a>',
    getAudioChallenge: "Reproduzir o áudio do código",
    label: "Não sou um robô",
    loading: "A carregar...",
    reload: "Obter um novo código",
    verify: "Verificar",
    verificationRequired: "Verificação necessária!",
    verified: "Verificado",
    verifying: "A verificar...",
    waitAlert: "A verificar... por favor aguarde.",
    cancel: "Cancelar",
    close: "Fechar janela de verificação",
    audioError: "Não foi possível reproduzir o áudio. Obtenha um novo código para tentar novamente.",
    codeImageAlt: "Imagem CAPTCHA do código a introduzir",
    enterCodeFromImage: "Para confirmar que não é um robô, introduza o código da imagem abaixo."
  };
  globalThis.$altcha.i18n.set("pt-pt", i18n$z);
  const i18n$y = {
    ariaLinkLabel: "Altcha (site oficial, abre em uma nova aba)",
    enterCode: "Digite o código",
    enterCodeAria: "Digite o código da imagem. Pressione Espaço para ouvir o código.",
    error: "Falha na verificação. Por favor, tente novamente mais tarde.",
    expired: "Verificação expirada. Por favor, tente novamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre em uma nova aba)">ALTCHA</a>',
    getAudioChallenge: "Reproduzir o áudio do código",
    label: "Eu não sou um robô",
    loading: "Carregando...",
    reload: "Gerar um novo código",
    verify: "Verificar",
    verificationRequired: "Verificação necessária!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor aguarde.",
    cancel: "Cancelar",
    close: "Fechar janela de verificação",
    audioError: "Não foi possível reproduzir o áudio. Gere um novo código para tentar novamente.",
    codeImageAlt: "Imagem CAPTCHA do código a digitar",
    enterCodeFromImage: "Para confirmar que você não é um robô, digite o código da imagem abaixo."
  };
  globalThis.$altcha.i18n.set("pt-br", i18n$y);
  const i18n$x = {
    ariaLinkLabel: "Altcha (site oficial, se deschide într-o filă nouă)",
    enterCode: "Introduceți codul",
    enterCodeAria: "Introduceți codul din imagine. Apăsați Spațiu pentru a asculta codul.",
    error: "Verificarea a eșuat. Încearcă din nou mai târziu.",
    expired: "Verificarea a expirat. Încearcă din nou.",
    footer: 'Protejat de <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, se deschide într-o filă nouă)">ALTCHA</a>',
    getAudioChallenge: "Redați codul audio",
    label: "Nu sunt un robot",
    loading: "Se încarcă...",
    reload: "Obțineți un cod nou",
    verify: "Verifică",
    verificationRequired: "Verificare necesară!",
    verified: "Verificat",
    verifying: "Se verifică...",
    waitAlert: "Se verifică... te rugăm să aștepți.",
    cancel: "Anulare",
    close: "Închideți fereastra de verificare",
    audioError: "Codul audio nu a putut fi redat. Obțineți un cod nou pentru a încerca din nou.",
    codeImageAlt: "Imagine CAPTCHA cu codul de introdus",
    enterCodeFromImage: "Pentru a confirma că nu sunteți un robot, introduceți codul din imaginea de mai jos."
  };
  globalThis.$altcha.i18n.set("ro", i18n$x);
  const i18n$w = {
    ariaLinkLabel: "Altcha (официальный сайт, откроется в новой вкладке)",
    enterCode: "Введите код",
    enterCodeAria: "Введите код с изображения. Нажмите пробел, чтобы прослушать код.",
    error: "Ошибка верификации. Попробуйте позже.",
    expired: "Срок действия верификации истек. Попробуйте снова.",
    footer: 'Защищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официальный сайт, откроется в новой вкладке)">ALTCHA</a>',
    getAudioChallenge: "Воспроизвести код в аудиоформате",
    label: "Я не робот",
    loading: "Загрузка...",
    reload: "Получить новый код",
    verify: "Проверить",
    verificationRequired: "Требуется проверка!",
    verified: "Проверено",
    verifying: "Идет проверка...",
    waitAlert: "Идет проверка... Пожалуйста, подождите.",
    cancel: "Отмена",
    close: "Закрыть окно проверки",
    audioError: "Не удалось воспроизвести аудио. Получите новый код, чтобы попробовать снова.",
    codeImageAlt: "CAPTCHA-изображение с кодом для ввода",
    enterCodeFromImage: "Чтобы подтвердить, что вы не робот, введите код с изображения ниже."
  };
  globalThis.$altcha.i18n.set("ru", i18n$w);
  const i18n$v = {
    ariaLinkLabel: "Altcha (oficiálna webová stránka, otvorí sa na novej karte)",
    enterCode: "Zadajte kód",
    enterCodeAria: "Zadajte kód z obrázka. Stlačením medzerníka si kód vypočujete.",
    error: "Verifikácia zlyhala. Skúste to znova neskôr.",
    expired: "Verifikácia vypršala. Skúste to znova.",
    footer: 'Chránené <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiálna webová stránka, otvorí sa na novej karte)">ALTCHA</a>',
    getAudioChallenge: "Prehrať zvukový kód",
    label: "Nie som robot",
    loading: "Načítava sa...",
    reload: "Získať nový kód",
    verify: "Verifikovať",
    verificationRequired: "Vyžaduje sa overenie!",
    verified: "Verifikované",
    verifying: "Prebieha verifikácia...",
    waitAlert: "Prebieha verifikácia... prosím čakajte.",
    cancel: "Zrušiť",
    close: "Zavrieť okno overenia",
    audioError: "Zvuk sa nepodarilo prehrať. Získajte nový kód a skúste to znova.",
    codeImageAlt: "Obrázok CAPTCHA s kódom na zadanie",
    enterCodeFromImage: "Na potvrdenie, že nie ste robot, zadajte kód z obrázka nižšie."
  };
  globalThis.$altcha.i18n.set("sk", i18n$v);
  const i18n$u = {
    ariaLinkLabel: "Altcha (uradna spletna stran, odpre se v novem zavihku)",
    enterCode: "Vnesite kodo",
    enterCodeAria: "Vnesite kodo s slike. Pritisnite preslednico, da slišite kodo.",
    error: "Preverjanje ni uspelo. Poskusite znova kasneje.",
    expired: "Preverjanje je poteklo. Poskusite znova.",
    footer: 'Zaščiteno z <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (uradna spletna stran, odpre se v novem zavihku)">ALTCHA</a>',
    getAudioChallenge: "Predvajaj zvočni posnetek kode",
    label: "Nisem robot",
    loading: "Nalagam...",
    reload: "Pridobi novo kodo",
    verify: "Preveri",
    verificationRequired: "Potrebna je preveritev!",
    verified: "Preverjeno",
    verifying: "Preverjanje...",
    waitAlert: "Preverjanje... prosim počakajte.",
    cancel: "Preklic",
    close: "Zapri okno za preverjanje",
    audioError: "Zvočnega posnetka ni bilo mogoče predvajati. Pridobite novo kodo in poskusite znova.",
    codeImageAlt: "Slika CAPTCHA s kodo za vnos",
    enterCodeFromImage: "Da potrdite, da niste robot, vnesite kodo s slike spodaj."
  };
  globalThis.$altcha.i18n.set("sl", i18n$u);
  const i18n$t = {
    ariaLinkLabel: "Altcha (faqja zyrtare, hapet në skedë të re)",
    enterCode: "Fut kodin",
    enterCodeAria: "Fusni kodin nga imazhi. Shtypni Hapësirë për të dëgjuar kodin.",
    error: "Verifikimi dështoi. Provoni përsëri më vonë.",
    expired: "Verifikimi ka skaduar. Provoni përsëri.",
    footer: 'I mbrojtur nga <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (faqja zyrtare, hapet në skedë të re)">ALTCHA</a>',
    getAudioChallenge: "Luaj kodin në audio",
    label: "Unë nuk jam një robot",
    loading: "Duke u ngarkuar...",
    reload: "Merr një kod të ri",
    verify: "Verifiko",
    verificationRequired: "Kërkohet verifikimi!",
    verified: "I verifikuar",
    verifying: "Duke verifikuar...",
    waitAlert: "Duke verifikuar... ju lutem prisni.",
    cancel: "Anuloje",
    close: "Mbyll dritaren e verifikimit",
    audioError: "Audio nuk mund të luhej. Merrni një kod të ri për të provuar përsëri.",
    codeImageAlt: "Imazh CAPTCHA i kodit për t’u futur",
    enterCodeFromImage: "Për të konfirmuar që nuk jeni një robot, fusni kodin nga imazhi më poshtë."
  };
  globalThis.$altcha.i18n.set("sq", i18n$t);
  const i18n$s = {
    ariaLinkLabel: "Altcha (zvanična web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti zvučni zapis koda",
    label: "Nisam robot",
    loading: "Učitavanje...",
    reload: "Dobij novi kod",
    verify: "Verifikuj",
    verificationRequired: "Verifikacija je obavezna!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikacija u toku... molimo vas da sačekate.",
    cancel: "Otkaži",
    close: "Zatvori prozor za verifikaciju",
    audioError: "Zvučni zapis nije moguće pustiti. Dobijte novi kod da biste pokušali ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("sr", i18n$s);
  const i18n$r = {
    ariaLinkLabel: "Altcha (officiell webbplats, öppnas i ny flik)",
    enterCode: "Ange kod",
    enterCodeAria: "Ange koden från bilden. Tryck på mellanslag för att höra koden.",
    error: "Verifiering misslyckades. Försök igen senare.",
    expired: "Verifieringen har gått ut. Försök igen.",
    footer: 'Skyddad av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiell webbplats, öppnas i ny flik)">ALTCHA</a>',
    getAudioChallenge: "Spela upp koden som ljud",
    label: "Jag är inte en robot",
    loading: "Laddar...",
    reload: "Hämta en ny kod",
    verify: "Verifiera",
    verificationRequired: "Verifiering krävs!",
    verified: "Verifierad",
    verifying: "Verifierar...",
    waitAlert: "Verifierar... vänligen vänta.",
    cancel: "Avbryt",
    close: "Stäng verifieringsfönstret",
    audioError: "Ljudet kunde inte spelas upp. Hämta en ny kod för att försöka igen.",
    codeImageAlt: "CAPTCHA-bild med koden att ange",
    enterCodeFromImage: "För att bekräfta att du inte är en robot, ange koden från bilden nedan."
  };
  globalThis.$altcha.i18n.set("sv", i18n$r);
  const i18n$q = {
    ariaLinkLabel: "Altcha (resmi web sitesi, yeni sekmede açılır)",
    enterCode: "Kodu girin",
    enterCodeAria: "Resimdeki kodu girin. Kodu dinlemek için Boşluk tuşuna basın.",
    error: "Doğrulama başarısız oldu. Lütfen daha sonra tekrar deneyin.",
    expired: "Doğrulama süresi doldu. Lütfen tekrar deneyin.",
    footer: 'ALTCHA tarafından korunuyor <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sitesi, yeni sekmede açılır)">ALTCHA</a>',
    getAudioChallenge: "Kodu sesli oynat",
    label: "Ben robot değilim",
    loading: "Yükleniyor...",
    reload: "Yeni kod al",
    verify: "Doğrula",
    verificationRequired: "Doğrulama gerekli!",
    verified: "Doğrulandı",
    verifying: "Doğrulama yapılıyor...",
    waitAlert: "Doğrulama yapılıyor... lütfen bekleyin.",
    cancel: "İptal",
    close: "Doğrulama penceresini kapat",
    audioError: "Ses oynatılamadı. Tekrar denemek için yeni kod alın.",
    codeImageAlt: "Girilecek kodun CAPTCHA resmi",
    enterCodeFromImage: "Robot olmadığınızı doğrulamak için lütfen aşağıdaki resimdeki kodu girin."
  };
  globalThis.$altcha.i18n.set("tr", i18n$q);
  const i18n$p = {
    ariaLinkLabel: "Altcha (офіційний сайт, відкриється в новій вкладці)",
    enterCode: "Введіть код",
    enterCodeAria: "Введіть код із зображення. Натисніть пробіл, щоб прослухати код.",
    error: "Перевірка не вдалася. Спробуйте пізніше.",
    expired: "Перевірка прострочена. Спробуйте знову.",
    footer: 'Захищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (офіційний сайт, відкриється в новій вкладці)">ALTCHA</a>',
    getAudioChallenge: "Відтворити код в аудіоформаті",
    label: "Я не робот",
    loading: "Завантаження...",
    reload: "Отримати новий код",
    verify: "Перевірити",
    verificationRequired: "Потрібна перевірка!",
    verified: "Перевірено",
    verifying: "Перевіряється...",
    waitAlert: "Перевірка... будь ласка, зачекайте.",
    cancel: "Скасувати",
    close: "Закрити вікно перевірки",
    audioError: "Не вдалося відтворити аудіо. Отримайте новий код, щоб спробувати ще раз.",
    codeImageAlt: "CAPTCHA-зображення з кодом для введення",
    enterCodeFromImage: "Щоб підтвердити, що ви не робот, введіть код із зображення нижче."
  };
  globalThis.$altcha.i18n.set("uk", i18n$p);
  const i18n$o = {
    ariaLinkLabel: "Altcha (amptelike webwerf, open in nuwe oortjie)",
    enterCode: "Voer kode in",
    enterCodeAria: "Voer die kode van die prentjie in. Druk Spasie om die kode te hoor.",
    error: "Verifikasie het misluk. Probeer later weer.",
    expired: "Verifikasie het verval. Probeer weer.",
    footer: 'Beskerm deur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (amptelike webwerf, open in nuwe oortjie)">ALTCHA</a>',
    getAudioChallenge: "Speel die kode as klank",
    label: "Ek is nie ’n robot nie",
    loading: "Laai...",
    reload: "Kry ’n nuwe kode",
    verify: "Verifieer",
    verificationRequired: "Verifikasie is vereis!",
    verified: "Geverifieer",
    verifying: "Verifieer...",
    waitAlert: "Verifieer... wag asseblief.",
    cancel: "Kanselleer",
    close: "Maak verifikasievenster toe",
    audioError: "Die klank kon nie gespeel word nie. Kry ’n nuwe kode om weer te probeer.",
    codeImageAlt: "CAPTCHA-prentjie van die kode om in te voer",
    enterCodeFromImage: "Om te bevestig dat jy nie ’n robot is nie, voer die kode van die prentjie hieronder in."
  };
  globalThis.$altcha.i18n.set("af", i18n$o);
  const i18n$n = {
    ariaLinkLabel: "Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)",
    enterCode: "ኮድ አስገባ",
    enterCodeAria: "ከምስሉ ላይ ያለውን ኮድ ያስገቡ። ኮዱን ለመስማት Space ን ይጫኑ።",
    error: "ማረጋገጫ አልተሳካም። በኋላ ላይ እንደገና ይሞክሩ።",
    expired: "ማረጋገጫው ጊዜው አልፏል። እንደገና ይሞክሩ።",
    footer: 'በ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)">ALTCHA</a> የተጠበቀ',
    getAudioChallenge: "የኮዱን ድምጽ አጫውት",
    label: "እኔ ሮቦት አይደለሁም",
    loading: "በመጫን ላይ...",
    reload: "አዲስ ኮድ ያግኙ",
    verify: "አረጋግጥ",
    verificationRequired: "ማረጋገጫ ያስፈልጋል!",
    verified: "ተረጋግጧል",
    verifying: "በማረጋገጥ ላይ...",
    waitAlert: "በማረጋገጥ ላይ... እባክዎ ይጠብቁ።",
    cancel: "ይቅር",
    close: "የማረጋገጫ መስኮቱን ዝጋ",
    audioError: "ድምጹን ማጫወት አልተቻለም። እንደገና ለመሞከር አዲስ ኮድ ያግኙ።",
    codeImageAlt: "የሚያስገቡት ኮድ የCAPTCHA ምስል",
    enterCodeFromImage: "ሮቦት አለመሆንዎን ለማረጋገጥ፣ ከታች ካለው ምስል ላይ ያለውን ኮድ ያስገቡ።"
  };
  globalThis.$altcha.i18n.set("am", i18n$n);
  const i18n$m = {
    ariaLinkLabel: "Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)",
    enterCode: "Weka nambari",
    enterCodeAria: "Weka nambari kutoka kwenye picha. Bonyeza Space kusikia nambari.",
    error: "Uthibitishaji umeshindwa. Jaribu tena baadaye.",
    expired: "Uthibitishaji umeisha. Jaribu tena.",
    footer: 'Imealindwa na <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)">ALTCHA</a>',
    getAudioChallenge: "Cheza sauti ya nambari",
    label: "Mimi sio roboti",
    loading: "Inapakia...",
    reload: "Pata nambari mpya",
    verify: "Thibitisha",
    verificationRequired: "Uthibitishaji unahitajika!",
    verified: "Imethibitishwa",
    verifying: "Inathibitisha...",
    waitAlert: "Inathibitisha... tafadhali subiri.",
    cancel: "Ghairi",
    close: "Funga dirisha la uthibitishaji",
    audioError: "Sauti haikuweza kuchezwa. Pata nambari mpya ili ujaribu tena.",
    codeImageAlt: "Picha ya CAPTCHA ya nambari ya kuweka",
    enterCodeFromImage: "Ili kuthibitisha kuwa wewe si roboti, tafadhali weka nambari kutoka kwenye picha hapa chini."
  };
  globalThis.$altcha.i18n.set("sw", i18n$m);
  const i18n$l = {
    ariaLinkLabel: "Altcha (oju opo wẹẹbu osise, ó ń ṣí ní táàbù tuntun)",
    enterCode: "Tẹ koodu sii",
    enterCodeAria: "Tẹ koodu ti o wa lori aworan sii. Tẹ Space lati gbọ koodu naa.",
    error: "Ìdájọ́kòwò kò ṣẹ́ṣe. Gbiyanju lẹẹkansi ni ọjọ́ iwájú.",
    expired: "Ìdájọ́kòwò ti pari. Gbiyanju lẹẹkansi.",
    footer: 'Ti wa ni ààbò nipasẹ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oju opo wẹẹbu osise, ó ń ṣí ní táàbù tuntun)">ALTCHA</a>',
    getAudioChallenge: "Ṣe ohun koodu naa",
    label: "Emi kii ṣe ẹrọ",
    loading: "Ó ń gbé sílẹ̀...",
    reload: "Gba koodu tuntun",
    verify: "Ṣàdájọ́",
    verificationRequired: "Ìdájọ́kòwò ni a nílò!",
    verified: "A ti dájọ́",
    verifying: "Ó ń ṣàdájọ́...",
    waitAlert: "Ó ń ṣàdájọ́... ẹ jọ̀ọ́ ẹ duro.",
    cancel: "Fagbọsẹ",
    close: "Pa fèrèsé ìjẹ́rìísí dé",
    audioError: "A kò lè ṣe ohun náà. Gba koodu tuntun láti gbìyànjú lẹ́ẹ̀kan sí i.",
    codeImageAlt: "Aworan CAPTCHA ti koodu ti o yẹ ki o tẹ sii",
    enterCodeFromImage: "Lati jẹrisi pe iwọ kii ṣe ẹrọ, jọwọ tẹ koodu ti o wa lori aworan isalẹ sii."
  };
  globalThis.$altcha.i18n.set("yo", i18n$l);
  const i18n$k = {
    ariaLinkLabel: "Altcha (rəsmi vebsayt, yeni tabda açılır)",
    enterCode: "Kodu daxil edin",
    enterCodeAria: "Şəkildəki kodu daxil edin. Kodu dinləmək üçün Boşluq düyməsinə basın.",
    error: "Təsdiqləmə uğursuz oldu. Daha sonra yenidən cəhd edin.",
    expired: "Təsdiqləmə vaxtı bitdi. Yenidən cəhd edin.",
    footer: 'Qorunur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rəsmi vebsayt, yeni tabda açılır)">ALTCHA</a> tərəfindən',
    getAudioChallenge: "Kodu səsli dinlə",
    label: "Mən robot deyiləm",
    loading: "Yüklənir...",
    reload: "Yeni kod al",
    verify: "Təsdiqlə",
    verificationRequired: "Təsdiqləmə tələb olunur!",
    verified: "Təsdiqləndi",
    verifying: "Təsdiqlənir...",
    waitAlert: "Təsdiqlənir... zəhmət olmasa gözləyin.",
    cancel: "İmtina et",
    close: "Doğrulama pəncərəsini bağla",
    audioError: "Səsi oxutmaq mümkün olmadı. Yenidən cəhd etmək üçün yeni kod alın.",
    codeImageAlt: "Daxil ediləcək kodun CAPTCHA şəkli",
    enterCodeFromImage: "Robot olmadığınızı təsdiqləmək üçün aşağıdakı şəkildəki kodu daxil edin."
  };
  globalThis.$altcha.i18n.set("az", i18n$k);
  const i18n$j = {
    ariaLinkLabel: "Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)",
    enterCode: "Մուտքագրեք կոդը",
    enterCodeAria: "Մուտքագրեք պատկերի կոդը։ Կոդը լսելու համար սեղմեք բացատ (Space)։",
    error: "Հաստատումը ձախողվեց։ Փորձեք ավելի ուշ։",
    expired: "Հաստատման ժամկետը լրացել է։ Փորձեք կրկին։",
    footer: 'Պաշտպանված է <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)">ALTCHA</a>-ի կողմից',
    getAudioChallenge: "Նվագարկել կոդի ձայնը",
    label: "Ես ռոբոտ չեմ",
    loading: "Բեռնվում է...",
    reload: "Ստանալ նոր կոդ",
    verify: "Հաստատել",
    verificationRequired: "Պահանջվում է հաստատում։",
    verified: "Հաստատված է",
    verifying: "Հաստատվում է...",
    waitAlert: "Հաստատվում է... խնդրում ենք սպասել։",
    cancel: "Չեղարկել",
    close: "Փակել ստուգման պատուհանը",
    audioError: "Չհաջողվեց նվագարկել ձայնը։ Ստացեք նոր կոդ՝ կրկին փորձելու համար։",
    codeImageAlt: "Մուտքագրվող կոդի CAPTCHA պատկեր",
    enterCodeFromImage: "Հաստատելու համար, որ ռոբոտ չեք, մուտքագրեք ստորև պատկերի կոդը։"
  };
  globalThis.$altcha.i18n.set("hy", i18n$j);
  const i18n$i = {
    ariaLinkLabel: "Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)",
    enterCode: "შეიყვანეთ კოდი",
    enterCodeAria: "შეიყვანეთ კოდი სურათიდან. კოდის მოსასმენად დააჭირეთ Space-ს.",
    error: "ვერიფიკაცია ჩაიშალა. სცადეთ მოგვიანებით.",
    expired: "ვერიფიკაციის ვადა გავიდა. სცადეთ ხელახლა.",
    footer: 'დაცულია <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)">ALTCHA</a>-ით',
    getAudioChallenge: "კოდის აუდიოს დაკვრა",
    label: "მე არ ვარ რობოტი",
    loading: "იტვირთება...",
    reload: "ახალი კოდის მიღება",
    verify: "დადასტურება",
    verificationRequired: "საჭიროა ვერიფიკაცია!",
    verified: "დადასტურებულია",
    verifying: "დადასტურება მიმდინარეობს...",
    waitAlert: "დადასტურება მიმდინარეობს... გთხოვთ, დაიცადეთ.",
    cancel: "გაუქმება",
    close: "ვერიფიკაციის ფანჯრის დახურვა",
    audioError: "აუდიოს დაკვრა ვერ მოხერხდა. ხელახლა საცდელად მიიღეთ ახალი კოდი.",
    codeImageAlt: "შესაყვანი კოდის CAPTCHA სურათი",
    enterCodeFromImage: "იმის დასადასტურებლად, რომ რობოტი არ ხართ, შეიყვანეთ კოდი ქვემოთ მოცემული სურათიდან."
  };
  globalThis.$altcha.i18n.set("ka", i18n$i);
  const i18n$h = {
    ariaLinkLabel: "Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)",
    enterCode: "কোড লিখুন",
    enterCodeAria: "চিত্র থেকে কোডটি লিখুন। কোডটি শুনতে স্পেস বাটন টিপুন।",
    error: "যাচাইকরণ ব্যর্থ হয়েছে। পরে আবার চেষ্টা করুন।",
    expired: "যাচাইকরণ সময়সীমা শেষ হয়েছে। আবার চেষ্টা করুন।",
    footer: 'দ্বারা সুরক্ষিত <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)">ALTCHA</a>',
    getAudioChallenge: "কোডের অডিও চালান",
    label: "আমি রোবট নই",
    loading: "লোড হচ্ছে...",
    reload: "নতুন কোড পান",
    verify: "যাচাই করুন",
    verificationRequired: "যাচাই প্রয়োজন!",
    verified: "যাচাই করা হয়েছে",
    verifying: "যাচাই করা হচ্ছে...",
    waitAlert: "যাচাই করা হচ্ছে... দয়া করে অপেক্ষা করুন।",
    cancel: "বাতিল করুন",
    close: "যাচাইকরণ উইন্ডো বন্ধ করুন",
    audioError: "অডিও চালানো যায়নি। আবার চেষ্টা করতে নতুন কোড পান।",
    codeImageAlt: "লিখতে হবে এমন কোডের CAPTCHA চিত্র",
    enterCodeFromImage: "আপনি রোবট নন তা নিশ্চিত করতে, নীচের চিত্র থেকে কোডটি লিখুন।"
  };
  globalThis.$altcha.i18n.set("bn", i18n$h);
  const i18n$g = {
    ariaLinkLabel: "Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)",
    enterCode: "הזן קוד",
    enterCodeAria: "הזן את הקוד מהתמונה. לחץ על רווח כדי לשמוע את הקוד.",
    error: "האימות נכשל. נסה שוב מאוחר יותר.",
    expired: "תוקף האימות פג. נסה שוב.",
    footer: 'מוגן על ידי <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)">ALTCHA</a>',
    getAudioChallenge: "השמעת הקוד",
    label: "אני לא רובוט",
    loading: "טוען...",
    reload: "קבלת קוד חדש",
    verify: "אמת",
    verificationRequired: "נדרש אימות!",
    verified: "אומת",
    verifying: "מאמת...",
    waitAlert: "מבצע אימות... אנא המתן.",
    cancel: "ביטול",
    close: "סגירת חלון האימות",
    audioError: "לא ניתן היה להשמיע את השמע. קבלו קוד חדש כדי לנסות שוב.",
    codeImageAlt: "תמונת CAPTCHA של הקוד להזנה",
    enterCodeFromImage: "כדי לאשר שאינך רובוט, הזן את הקוד מהתמונה למטה."
  };
  globalThis.$altcha.i18n.set("he", i18n$g);
  const i18n$f = {
    ariaLinkLabel: "Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)",
    enterCode: "कोड दर्ज करेंं",
    enterCodeAria: "छवि से कोड दर्ज करें। कोड सुनने के लिए स्पेस दबाएं।",
    error: "सत्यापन विफल। कृपया बाद में फिर से प्रयास करें।",
    expired: "सत्यापन समाप्त हो गया है। कृपया पुनः प्रयास करें।",
    footer: 'द्वारा संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)">ALTCHA</a>',
    getAudioChallenge: "कोड का ऑडियो चलाएं",
    label: "मैं रोबोट नहीं हूँ",
    loading: "लोड हो रहा है...",
    reload: "नया कोड प्राप्त करें",
    verify: "सत्यापित करें",
    verificationRequired: "सत्यापन आवश्यक है!",
    verified: "सत्यापित",
    verifying: "सत्यापित कर रहे हैं...",
    waitAlert: "सत्यापित किया जा रहा है... कृपया प्रतीक्षा करें।",
    cancel: "रद्द करें",
    close: "सत्यापन विंडो बंद करें",
    audioError: "ऑडियो नहीं चलाया जा सका। फिर से प्रयास करने के लिए नया कोड प्राप्त करें।",
    codeImageAlt: "दर्ज किए जाने वाले कोड की CAPTCHA छवि",
    enterCodeFromImage: "यह पुष्टि करने के लिए कि आप रोबोट नहीं हैं, नीचे दी गई छवि से कोड दर्ज करें।"
  };
  globalThis.$altcha.i18n.set("hi", i18n$f);
  const i18n$e = {
    ariaLinkLabel: "Altcha (situs web resmi, terbuka di tab baru)",
    enterCode: "Masukkan kode",
    enterCodeAria: "Masukkan kode dari gambar. Tekan Spasi untuk mendengarkan kode.",
    error: "Verifikasi gagal. Coba lagi nanti.",
    expired: "Verifikasi telah kedaluwarsa. Coba lagi.",
    footer: 'Dilindungi oleh <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (situs web resmi, terbuka di tab baru)">ALTCHA</a>',
    getAudioChallenge: "Putar audio kode",
    label: "Saya bukan robot",
    loading: "Memuat...",
    reload: "Dapatkan kode baru",
    verify: "Verifikasi",
    verificationRequired: "Verifikasi diperlukan!",
    verified: "Terverifikasi",
    verifying: "Memverifikasi...",
    waitAlert: "Memverifikasi... harap tunggu.",
    cancel: "Batal",
    close: "Tutup jendela verifikasi",
    audioError: "Audio tidak dapat diputar. Dapatkan kode baru untuk mencoba lagi.",
    codeImageAlt: "Gambar CAPTCHA berisi kode yang harus dimasukkan",
    enterCodeFromImage: "Untuk memastikan Anda bukan robot, masukkan kode dari gambar di bawah ini."
  };
  globalThis.$altcha.i18n.set("id", i18n$e);
  const i18n$d = {
    ariaLinkLabel: "Altcha (公式ウェブサイト、新しいタブで開きます)",
    enterCode: "コードを入力",
    enterCodeAria: "画像のコードを入力してください。スペースキーを押すとコードを音声で再生します。",
    error: "認証に失敗しました。後でもう一度試してください。",
    expired: "認証が期限切れです。再試行してください。",
    footer: '保護されています <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (公式ウェブサイト、新しいタブで開きます)">ALTCHA</a>',
    getAudioChallenge: "コードの音声を再生",
    label: "私はロボットではありません",
    loading: "読み込み中...",
    reload: "新しいコードを表示",
    verify: "確認",
    verificationRequired: "認証が必要です！",
    verified: "確認済み",
    verifying: "確認中...",
    waitAlert: "確認中...少々お待ちください。",
    cancel: "キャンセル",
    close: "認証ウィンドウを閉じる",
    audioError: "音声を再生できませんでした。新しいコードを表示して、もう一度お試しください。",
    codeImageAlt: "入力するコードのCAPTCHA画像",
    enterCodeFromImage: "ロボットではないことを確認するため、下の画像のコードを入力してください。"
  };
  globalThis.$altcha.i18n.set("ja", i18n$d);
  const i18n$c = {
    ariaLinkLabel: "Altcha (공식 웹사이트, 새 탭에서 열림)",
    enterCode: "코드 입력",
    enterCodeAria: "이미지의 코드를 입력하세요. 스페이스 바를 누르면 코드를 들을 수 있습니다.",
    error: "인증 실패. 나중에 다시 시도해주세요.",
    expired: "인증이 만료되었습니다. 다시 시도해주세요.",
    footer: 'ALTCHA에서 보호됨 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (공식 웹사이트, 새 탭에서 열림)">ALTCHA</a>',
    getAudioChallenge: "코드 오디오 재생",
    label: "저는 로봇이 아닙니다",
    loading: "로딩 중...",
    reload: "새 코드 받기",
    verify: "확인",
    verificationRequired: "인증이 필요합니다!",
    verified: "확인됨",
    verifying: "확인 중...",
    waitAlert: "확인 중... 잠시만 기다려주세요.",
    cancel: "취소",
    close: "인증 창 닫기",
    audioError: "오디오를 재생할 수 없습니다. 새 코드를 받아 다시 시도하세요.",
    codeImageAlt: "입력할 코드의 CAPTCHA 이미지",
    enterCodeFromImage: "로봇이 아님을 확인하려면 아래 이미지의 코드를 입력하세요."
  };
  globalThis.$altcha.i18n.set("ko", i18n$c);
  const i18n$b = {
    ariaLinkLabel: "Altcha (ресми веб-сайт, жаңа қойындыда ашылады)",
    enterCode: "Кодты енгізіңіз",
    enterCodeAria: "Суреттегі кодты енгізіңіз. Кодты тыңдау үшін Бос орынды басыңыз.",
    error: "Тексеру сәтсіз аяқталды. Кейінірек қайталаңыз.",
    expired: "Тексеру мерзімі аяқталды. Қайталаңыз.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ресми веб-сайт, жаңа қойындыда ашылады)">ALTCHA</a> қорғайды',
    getAudioChallenge: "Кодты аудио түрінде ойнату",
    label: "Мен робот емеспін",
    loading: "Жүктелуде...",
    reload: "Жаңа код алу",
    verify: "Тексеру",
    verificationRequired: "Тексеру талап етіледі!",
    verified: "Тексерілді",
    verifying: "Тексеруде...",
    waitAlert: "Тексерілуде... күте тұрыңыз.",
    cancel: "Болдыру",
    close: "Тексеру терезесін жабу",
    audioError: "Аудионы ойнату мүмкін болмады. Қайталап көру үшін жаңа код алыңыз.",
    codeImageAlt: "Енгізілетін кодтың CAPTCHA суреті",
    enterCodeFromImage: "Робот емес екеніңізді растау үшін төмендегі суреттегі кодты енгізіңіз."
  };
  globalThis.$altcha.i18n.set("kk", i18n$b);
  const i18n$a = {
    ariaLinkLabel: "Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)",
    enterCode: "कोड टाकाा",
    enterCodeAria: "प्रतिमेतील कोड टाका. कोड ऐकण्यासाठी स्पेस दाबा.",
    error: "पुष्टीकरण अयशस्वी झाले. कृपया नंतर पुन्हा प्रयत्न करा.",
    expired: "पुष्टीकरण कालबाह्य झाले आहे. कृपया पुन्हा प्रयत्न करा.",
    footer: 'द्वारे संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)">ALTCHA</a>',
    getAudioChallenge: "कोडचा ऑडिओ प्ले करा",
    label: "मी रोबोट नाही",
    loading: "लोड होत आहे...",
    reload: "नवीन कोड मिळवा",
    verify: "पुष्टीकरण करा",
    verificationRequired: "पडताळणी आवश्यक आहे!",
    verified: "पुष्टीकरण झाले",
    verifying: "पुष्टीकरण करत आहे...",
    waitAlert: "पुष्टीकरण करत आहे... कृपया थोडा वेळ थांबा.",
    cancel: "रद्द करा",
    close: "पडताळणी विंडो बंद करा",
    audioError: "ऑडिओ प्ले करता आला नाही. पुन्हा प्रयत्न करण्यासाठी नवीन कोड मिळवा.",
    codeImageAlt: "टाकायच्या कोडची CAPTCHA प्रतिमा",
    enterCodeFromImage: "तुम्ही रोबोट नाही याची पुष्टी करण्यासाठी, कृपया खालील प्रतिमेतील कोड प्रविष्ट करा."
  };
  globalThis.$altcha.i18n.set("mr", i18n$a);
  const i18n$9 = {
    ariaLinkLabel: "Altcha (அதிகாரப்பூர்வ வலைத்தளம், புதிய தாவலில் திறக்கும்)",
    enterCode: "குறியீட்டை உள்ளிடவும்",
    enterCodeAria: "படத்தில் உள்ள குறியீட்டை உள்ளிடவும். குறியீட்டைக் கேட்க Space ஐ அழுத்தவும்.",
    error: "சரிபார்ப்பு தோல்வி. பிறகு மீண்டும் முயற்சிக்கவும்.",
    expired: "சரிபார்ப்பு காலாவதியானது. மீண்டும் முயற்சிக்கவும்.",
    footer: 'மூலமாக பாதுகாக்கப்பட்டவை <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (அதிகாரப்பூர்வ வலைத்தளம், புதிய தாவலில் திறக்கும்)">ALTCHA</a>',
    getAudioChallenge: "குறியீட்டின் ஒலியை இயக்கவும்",
    label: "நான் ரோபோடான அல்ல",
    loading: "செயலாக்கம்...",
    reload: "புதிய குறியீட்டைப் பெறவும்",
    verify: "சரிபார்க்கவும்",
    verificationRequired: "சரிபார்ப்பு தேவை!",
    verified: "சரிபார்க்கப்பட்டது",
    verifying: "சரிபார்க்கப்படுகிறது...",
    waitAlert: "சரிபார்க்கப்படுகிறது... தயவுசெய்து காத்திருக்கவும்.",
    cancel: "ரத்துசெய்",
    close: "சரிபார்ப்பு சாளரத்தை மூடவும்",
    audioError: "ஒலியை இயக்க முடியவில்லை. மீண்டும் முயற்சிக்க புதிய குறியீட்டைப் பெறவும்.",
    codeImageAlt: "உள்ளிட வேண்டிய குறியீட்டின் CAPTCHA படம்",
    enterCodeFromImage: "நீங்கள் ரோபோ அல்ல என்பதை உறுதிப்படுத்த, கீழே உள்ள படத்திலிருந்து குறியீட்டை உள்ளிடவும்."
  };
  globalThis.$altcha.i18n.set("ta", i18n$9);
  const i18n$8 = {
    ariaLinkLabel: "Altcha (అధికారిక వెబ్‌సైట్, కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
    enterCode: "కోడ్‌ని నమోదు చేయండి",
    enterCodeAria: "చిత్రంలో ఉన్న కోడ్‌ను నమోదు చేయండి. కోడ్ వినడానికి స్పేస్‌ను నొక్కండి.",
    error: "చెకింగ్ విఫలమైంది. దయచేసి మరల ప్రయత్నించండి.",
    expired: "చెకింగ్ కాలం ముగిసింది. దయచేసి మరల ప్రయత్నించండి.",
    footer: 'ఈ సైట్ రక్షించబడింది <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (అధికారిక వెబ్‌సైట్, కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)">ALTCHA</a>',
    getAudioChallenge: "కోడ్ ఆడియోను ప్లే చేయండి",
    label: "నేను రోబోట్ కాదు",
    loading: "లోడ్ అవుతోంది...",
    reload: "కొత్త కోడ్ పొందండి",
    verify: "ధ్రువీకరించు",
    verificationRequired: "ధృవీకరణ అవసరం!",
    verified: "ధ్రువీకరించబడింది",
    verifying: "ధ్రువీకరణ జరుగుతుంది...",
    waitAlert: "ధ్రువీకరణ జరుగుతుంది... దయచేసి వేచి ఉండండి.",
    cancel: "రద్దు చేయండి",
    close: "ధృవీకరణ విండోను మూసివేయండి",
    audioError: "ఆడియోను ప్లే చేయడం సాధ్యపడలేదు. మళ్లీ ప్రయత్నించడానికి కొత్త కోడ్ పొందండి.",
    codeImageAlt: "నమోదు చేయవలసిన కోడ్ యొక్క CAPTCHA చిత్రం",
    enterCodeFromImage: "మీరు రోబోట్ కాదని నిర్ధారించడానికి, దయచేసి క్రింది చిత్రంలో ఉన్న కోడ్‌ను నమోదు చేయండి."
  };
  globalThis.$altcha.i18n.set("te", i18n$8);
  const i18n$7 = {
    ariaLinkLabel: "Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)",
    enterCode: "ป้อนรหัส",
    enterCodeAria: "ป้อนรหัสจากรูปภาพ กด Space เพื่อฟังรหัส",
    error: "การตรวจสอบล้มเหลว กรุณาลองอีกครั้งภายหลัง",
    expired: "การตรวจสอบหมดอายุ กรุณาลองใหม่",
    footer: 'ป้องกันโดย <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)">ALTCHA</a>',
    getAudioChallenge: "เล่นเสียงรหัส",
    label: "ฉันไม่ใช่บอท",
    loading: "กำลังโหลด...",
    reload: "รับรหัสใหม่",
    verify: "ตรวจสอบ",
    verificationRequired: "จำเป็นต้องตรวจสอบ!",
    verified: "ตรวจสอบแล้ว",
    verifying: "กำลังตรวจสอบ...",
    waitAlert: "กำลังตรวจสอบ... กรุณารอ",
    cancel: "ยกเลิก",
    close: "ปิดหน้าต่างการยืนยัน",
    audioError: "ไม่สามารถเล่นเสียงได้ รับรหัสใหม่เพื่อลองอีกครั้ง",
    codeImageAlt: "รูปภาพ CAPTCHA ของรหัสที่ต้องป้อน",
    enterCodeFromImage: "เพื่อยืนยันว่าคุณไม่ใช่บอท โปรดป้อนรหัสจากรูปภาพด้านล่าง"
  };
  globalThis.$altcha.i18n.set("th", i18n$7);
  const i18n$6 = {
    ariaLinkLabel: "Altcha (سرکاری ویب سائٹ، نئے ٹیب میں کھلتی ہے)",
    enterCode: "کوڈ درج کریں",
    enterCodeAria: "تصویر سے کوڈ درج کریں۔ کوڈ سننے کے لیے اسپیس دبائیں۔",
    error: "توثیق ناکام ہو گئی۔ براہ کرم بعد میں دوبارہ کوشش کریں۔",
    expired: "توثیق کی مدت ختم ہو گئی ہے۔ براہ کرم دوبارہ کوشش کریں۔",
    footer: 'کے ذریعے محفوظ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (سرکاری ویب سائٹ، نئے ٹیب میں کھلتی ہے)">ALTCHA</a>',
    getAudioChallenge: "کوڈ کی آڈیو چلائیں",
    label: "میں روبوٹ نہیں ہوں",
    loading: "لوڈ ہو رہا ہے...",
    reload: "نیا کوڈ حاصل کریں",
    verify: "توثیق کریں",
    verificationRequired: "تصدیق ضروری ہے!",
    verified: "توثیق شدہ",
    verifying: "توثیق ہو رہی ہے...",
    waitAlert: "توثیق ہو رہی ہے... براہ کرم انتظار کریں۔",
    cancel: "منسوخ کریں",
    close: "تصدیقی ونڈو بند کریں",
    audioError: "آڈیو نہیں چلائی جا سکی۔ دوبارہ کوشش کرنے کے لیے نیا کوڈ حاصل کریں۔",
    codeImageAlt: "درج کیے جانے والے کوڈ کی CAPTCHA تصویر",
    enterCodeFromImage: "یہ تصدیق کرنے کے لیے کہ آپ روبوٹ نہیں ہیں، براہ کرم نیچے دی گئی تصویر سے کوڈ درج کریں۔"
  };
  globalThis.$altcha.i18n.set("ur", i18n$6);
  const i18n$5 = {
    ariaLinkLabel: "Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)",
    enterCode: "Kodni kiriting",
    enterCodeAria: "Rasmdagi kodni kiriting. Kodni eshitish uchun Boʻsh joy tugmasini bosing.",
    error: "Tekshiruv muvaffaqiyatsiz tugadi. Keyinroq qayta urinib koʻring.",
    expired: "Tekshiruv muddati tugadi. Qayta urinib koʻring.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)">ALTCHA</a> tomonidan himoyalangan',
    getAudioChallenge: "Kodni audio shaklda tinglash",
    label: "Men robot emasman",
    loading: "Yuklanmoqda...",
    reload: "Yangi kod olish",
    verify: "Tekshirish",
    verificationRequired: "Tekshiruv talab qilinadi!",
    verified: "Tekshirildi",
    verifying: "Tekshirilmoqda...",
    waitAlert: "Tekshirilmoqda... iltimos kuting.",
    cancel: "Bekor qilish",
    close: "Tekshiruv oynasini yopish",
    audioError: "Audioni ijro etib boʻlmadi. Qayta urinish uchun yangi kod oling.",
    codeImageAlt: "Kiritiladigan kodning CAPTCHA rasmi",
    enterCodeFromImage: "Robot emasligingizni tasdiqlash uchun quyidagi rasmda koʻrsatilgan kodni kiriting."
  };
  globalThis.$altcha.i18n.set("uz", i18n$5);
  const i18n$4 = {
    ariaLinkLabel: "Altcha (resmi web sahypa, täze goýmada açylýar)",
    enterCode: "Kody giriziň",
    enterCodeAria: "Suratdaky kody giriziň. Kody diňlemek üçin Space basyň.",
    error: "Barlamak şowsuz boldy. Has soňrak synanyşyň.",
    expired: "Barlamanyň möhleti gutardy. Gaýtadan synanyşyň.",
    footer: 'Goralan <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sahypa, täze goýmada açylýar)">ALTCHA</a> tarapyndan',
    getAudioChallenge: "Kody sesli diňle",
    label: "Men robot däl",
    loading: "Ýüklenýär...",
    reload: "Täze kod al",
    verify: "Barla",
    verificationRequired: "Barlamak zerurdyr!",
    verified: "Barlandy",
    verifying: "Barlanýar...",
    waitAlert: "Barlanýar... garaşyň.",
    cancel: "Ýapmak",
    close: "Barlag penjiresini ýap",
    audioError: "Ses oýnadylyp bilmedi. Täzeden synanyşmak üçin täze kod alyň.",
    codeImageAlt: "Girizilmeli kodyň CAPTCHA suraty",
    enterCodeFromImage: "Robot däldigiňizi tassyklamak üçin aşakdaky suratdaky kody giriziň."
  };
  globalThis.$altcha.i18n.set("tk", i18n$4);
  const i18n$3 = {
    ariaLinkLabel: "Altcha (trang web chính thức, mở trong tab mới)",
    enterCode: "Nhập mã",
    enterCodeAria: "Nhập mã từ hình ảnh. Nhấn Phím cách để nghe mã.",
    error: "Xác minh thất bại. Vui lòng thử lại sau.",
    expired: "Xác minh đã hết hạn. Vui lòng thử lại.",
    footer: 'Được bảo vệ bởi <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (trang web chính thức, mở trong tab mới)">ALTCHA</a>',
    getAudioChallenge: "Phát âm thanh mã",
    label: "Tôi không phải là robot",
    loading: "Đang tải...",
    reload: "Lấy mã mới",
    verify: "Xác minh",
    verificationRequired: "Yêu cầu xác minh!",
    verified: "Đã xác minh",
    verifying: "Đang xác minh...",
    waitAlert: "Đang xác minh... vui lòng chờ.",
    cancel: "Hủy bỏ",
    close: "Đóng cửa sổ xác minh",
    audioError: "Không thể phát âm thanh. Hãy lấy mã mới để thử lại.",
    codeImageAlt: "Hình ảnh CAPTCHA chứa mã cần nhập",
    enterCodeFromImage: "Để xác nhận bạn không phải là robot, vui lòng nhập mã từ hình ảnh bên dưới."
  };
  globalThis.$altcha.i18n.set("vi", i18n$3);
  const i18n$2 = {
    ariaLinkLabel: "Altcha (官方网站，在新标签页中打开)",
    enterCode: "输入代码",
    enterCodeAria: "请输入图片中的验证码。按空格键收听验证码。",
    error: "验证失败。稍后再试。",
    expired: "验证已过期。请重试。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方网站，在新标签页中打开)">ALTCHA</a> 保护',
    getAudioChallenge: "播放验证码音频",
    label: "我不是机器人",
    loading: "加载中...",
    reload: "获取新验证码",
    verify: "验证",
    verificationRequired: "需要验证！",
    verified: "已验证",
    verifying: "正在验证...",
    waitAlert: "正在验证... 请稍等。",
    cancel: "取消",
    close: "关闭验证窗口",
    audioError: "无法播放音频。请获取新验证码后重试。",
    codeImageAlt: "包含待输入验证码的 CAPTCHA 图片",
    enterCodeFromImage: "为确认您不是机器人，请输入下图中显示的验证码。"
  };
  globalThis.$altcha.i18n.set("zh-cn", i18n$2);
  const i18n$1 = {
    ariaLinkLabel: "Altcha (官方網站，在新分頁中開啟)",
    cancel: "取消",
    close: "關閉驗證視窗",
    audioError: "無法播放音訊。請取得新代碼後再試。",
    codeImageAlt: "包含要輸入代碼嘅 CAPTCHA 圖片",
    enterCode: "輸入代碼",
    enterCodeAria: "輸入圖片入面嘅代碼。按空格鍵收聽代碼。",
    enterCodeFromImage: "為確認你唔係機械人，請輸入下面圖片入面嘅代碼。",
    error: "驗證失敗。請稍後再試。",
    expired: "驗證已過期。請再試一次。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 提供保護',
    getAudioChallenge: "播放代碼音訊",
    label: "我唔係機械人",
    loading: "載入中...",
    reload: "取得新代碼",
    verify: "驗證",
    verificationRequired: "需要驗證！",
    verified: "已驗證",
    verifying: "驗證中...",
    waitAlert: "驗證中... 請稍候。"
  };
  globalThis.$altcha.i18n.set("zh-hk", i18n$1);
  const i18n = {
    ariaLinkLabel: "Altcha (官方網站，在新分頁中開啟)",
    enterCode: "輸入代碼",
    enterCodeAria: "請輸入圖片中的驗證碼。按空格鍵收聽驗證碼。",
    error: "驗證失敗。稍後再試。",
    expired: "驗證已過期。請重試。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 保護',
    getAudioChallenge: "播放驗證碼音訊",
    label: "我不是機器人",
    loading: "載入中...",
    reload: "取得新驗證碼",
    verify: "驗證",
    verificationRequired: "需要驗證！",
    verified: "已驗證",
    verifying: "正在驗證...",
    waitAlert: "正在驗證... 請稍等。",
    cancel: "取消",
    close: "關閉驗證視窗",
    audioError: "無法播放音訊。請取得新驗證碼後再試一次。",
    codeImageAlt: "包含待輸入驗證碼的 CAPTCHA 圖片",
    enterCodeFromImage: "為確認您不是機器人，請輸入下方圖片中的驗證碼。"
  };
  globalThis.$altcha.i18n.set("zh-tw", i18n);
}));
