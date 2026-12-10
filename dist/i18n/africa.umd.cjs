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
  const i18n$6 = {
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
  globalThis.$altcha.i18n.set("af", i18n$6);
  const i18n$5 = {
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
  globalThis.$altcha.i18n.set("am", i18n$5);
  const i18n$4 = {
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
  globalThis.$altcha.i18n.set("ar", i18n$4);
  const i18n$3 = {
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
  globalThis.$altcha.i18n.set("fr-fr", i18n$3);
  const i18n$2 = {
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
  globalThis.$altcha.i18n.set("pt-pt", i18n$2);
  const i18n$1 = {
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
  globalThis.$altcha.i18n.set("sw", i18n$1);
  const i18n = {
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
  globalThis.$altcha.i18n.set("yo", i18n);
}));
