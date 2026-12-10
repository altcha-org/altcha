(function(factory) {
  typeof define === "function" && define.amd ? define(factory) : factory();
})((function() {
  "use strict";
  const noop = () => {
  };
  function safe_not_equal(a, b) {
    return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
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
  const i18n = {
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
  globalThis.$altcha.i18n.set("hi", i18n);
}));
