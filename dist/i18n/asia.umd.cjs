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
  const i18n$n = {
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
  globalThis.$altcha.i18n.set("zh-cn", i18n$n);
  const i18n$m = {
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
  globalThis.$altcha.i18n.set("zh-hk", i18n$m);
  const i18n$l = {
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
  globalThis.$altcha.i18n.set("zh-tw", i18n$l);
  const i18n$k = {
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
  globalThis.$altcha.i18n.set("ja", i18n$k);
  const i18n$j = {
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
  globalThis.$altcha.i18n.set("ko", i18n$j);
  const i18n$i = {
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
  globalThis.$altcha.i18n.set("hi", i18n$i);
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
  globalThis.$altcha.i18n.set("mr", i18n$g);
  const i18n$f = {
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
  globalThis.$altcha.i18n.set("te", i18n$f);
  const i18n$e = {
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
  globalThis.$altcha.i18n.set("ta", i18n$e);
  const i18n$d = {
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
  globalThis.$altcha.i18n.set("ur", i18n$d);
  const i18n$c = {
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
  globalThis.$altcha.i18n.set("id", i18n$c);
  const i18n$b = {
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
  globalThis.$altcha.i18n.set("th", i18n$b);
  const i18n$a = {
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
  globalThis.$altcha.i18n.set("vi", i18n$a);
  const i18n$9 = {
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
  globalThis.$altcha.i18n.set("ar", i18n$9);
  const i18n$8 = {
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
  globalThis.$altcha.i18n.set("fa", i18n$8);
  const i18n$7 = {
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
  globalThis.$altcha.i18n.set("he", i18n$7);
  const i18n$6 = {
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
  globalThis.$altcha.i18n.set("tr", i18n$6);
  const i18n$5 = {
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
  globalThis.$altcha.i18n.set("az", i18n$5);
  const i18n$4 = {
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
  globalThis.$altcha.i18n.set("hy", i18n$4);
  const i18n$3 = {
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
  globalThis.$altcha.i18n.set("ka", i18n$3);
  const i18n$2 = {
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
  globalThis.$altcha.i18n.set("kk", i18n$2);
  const i18n$1 = {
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
  globalThis.$altcha.i18n.set("tk", i18n$1);
  const i18n = {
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
  globalThis.$altcha.i18n.set("uz", i18n);
}));
