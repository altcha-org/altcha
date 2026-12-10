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
  const i18n$A = {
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
  globalThis.$altcha.i18n.set("ca", i18n$A);
  const i18n$z = {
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
  globalThis.$altcha.i18n.set("fr-fr", i18n$z);
  const i18n$y = {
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
  globalThis.$altcha.i18n.set("de", i18n$y);
  const i18n$x = {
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
  globalThis.$altcha.i18n.set("lb", i18n$x);
  const i18n$w = {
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
  globalThis.$altcha.i18n.set("nl", i18n$w);
  const i18n$v = {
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
  globalThis.$altcha.i18n.set("ga", i18n$v);
  const i18n$u = {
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
  globalThis.$altcha.i18n.set("it", i18n$u);
  const i18n$t = {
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
  globalThis.$altcha.i18n.set("pt-pt", i18n$t);
  const i18n$s = {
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
  globalThis.$altcha.i18n.set("es-es", i18n$s);
  const i18n$r = {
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
  globalThis.$altcha.i18n.set("eu", i18n$r);
  const i18n$q = {
    ariaLinkLabel: "Altcha (official website, opens in new tab)",
    audioError: "The audio could not be played. Get a new code to try again.",
    cancel: "Cancel",
    close: "Close verification window",
    codeImageAlt: "CAPTCHA image of the code to enter",
    enterCode: "Enter code",
    enterCodeAria: "Enter the code from the image. Press Space to hear the code.",
    enterCodeFromImage: "To confirm you’re not a robot, enter the code from the image below.",
    error: "Verification failed. Try again later.",
    expired: "Verification expired. Try again.",
    footer: 'Protected by <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (official website, opens in new tab)">ALTCHA</a>',
    getAudioChallenge: "Play the code audio",
    label: "I’m not a robot",
    loading: "Loading...",
    reload: "Get a new code",
    verify: "Verify",
    verificationRequired: "Verification required!",
    verified: "Verified",
    verifying: "Verifying...",
    waitAlert: "Verifying... please wait."
  };
  globalThis.$altcha.i18n.set("en", i18n$q);
  const i18n$p = {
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
  globalThis.$altcha.i18n.set("da", i18n$p);
  const i18n$o = {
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
  globalThis.$altcha.i18n.set("sv", i18n$o);
  const i18n$n = {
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
  globalThis.$altcha.i18n.set("fi", i18n$n);
  const i18n$m = {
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
  globalThis.$altcha.i18n.set("et", i18n$m);
  const i18n$l = {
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
  globalThis.$altcha.i18n.set("nb", i18n$l);
  const i18n$k = {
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
  globalThis.$altcha.i18n.set("is", i18n$k);
  const i18n$j = {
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
  globalThis.$altcha.i18n.set("lt", i18n$j);
  const i18n$i = {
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
  globalThis.$altcha.i18n.set("lv", i18n$i);
  const i18n$h = {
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
  globalThis.$altcha.i18n.set("be", i18n$h);
  const i18n$g = {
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
  globalThis.$altcha.i18n.set("bs", i18n$g);
  const i18n$f = {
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
  globalThis.$altcha.i18n.set("cs", i18n$f);
  const i18n$e = {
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
  globalThis.$altcha.i18n.set("pl", i18n$e);
  const i18n$d = {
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
  globalThis.$altcha.i18n.set("hu", i18n$d);
  const i18n$c = {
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
  globalThis.$altcha.i18n.set("sk", i18n$c);
  const i18n$b = {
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
  globalThis.$altcha.i18n.set("sl", i18n$b);
  const i18n$a = {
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
  globalThis.$altcha.i18n.set("hr", i18n$a);
  const i18n$9 = {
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
  globalThis.$altcha.i18n.set("ro", i18n$9);
  const i18n$8 = {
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
  globalThis.$altcha.i18n.set("bg", i18n$8);
  const i18n$7 = {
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
  globalThis.$altcha.i18n.set("el", i18n$7);
  const i18n$6 = {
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
  globalThis.$altcha.i18n.set("sr", i18n$6);
  const i18n$5 = {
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
  globalThis.$altcha.i18n.set("ru", i18n$5);
  const i18n$4 = {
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
  globalThis.$altcha.i18n.set("me", i18n$4);
  const i18n$3 = {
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
  globalThis.$altcha.i18n.set("mk", i18n$3);
  const i18n$2 = {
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
  globalThis.$altcha.i18n.set("sq", i18n$2);
  const i18n$1 = {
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
  globalThis.$altcha.i18n.set("af", i18n$1);
  const i18n = {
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
  globalThis.$altcha.i18n.set("mt", i18n);
}));
