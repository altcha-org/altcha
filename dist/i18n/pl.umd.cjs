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
  globalThis.$altcha.i18n.set("pl", i18n);
}));
