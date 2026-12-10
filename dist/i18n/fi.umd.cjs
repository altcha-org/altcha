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
  const i18n = {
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
  globalThis.$altcha.i18n.set("fi", i18n);
}));
