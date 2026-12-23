# Change Log

## [3.9.2] - 2026-12-24

- Fix: the `ARGON2ID` and `SCRYPT` workers reuse their WebAssembly instances instead of creating new ones for every hash, which browsers freed late, so a solve could use many times its `memoryCost` or fail with an out-of-memory error [#215]

## [3.9.1] - 2026-12-20

- Fix: a custom `verifyFunction` is called after the proof-of-work is solved, also without a code challenge, instead of only after a code challenge; `verifyUrl` takes precedence when both are set [#213]

## [3.9.0] - 2026-12-11

- Fix: the bundled proof-of-work workers (`SHA-*`, `PBKDF2/*`) keep loading in WebKit after its network process restarts (e.g. iOS Safari after the tab sat in the background): each worker now starts from a freshly created `Blob` instead of one created at page load, which WebKit could no longer read, so every verification failed until a reload [#212]
- Fix: with `display="bar"`, the bar slides in by its own height instead of from a viewport height away, so after a reset it is visible from the start of the next verification instead of only appearing at its end (when an `auto="onsubmit"` form may already be submitted)
- Fix: the `altcha/external` UMD builds (`altcha.umd.cjs`, `altcha.umd.min.cjs`) no longer inject the widget styles as an inline `<style>` element, matching the ESM build: they are now CSP-friendly, no longer duplicate `altcha/altcha.css`, and can be required during SSR without `document is not defined`. Load `altcha/altcha.css` (`dist/external/altcha.css`) alongside them
- Fix: `altcha/i18n/all` and the `altcha/i18n` bundle include Armenian (`hy`), Azerbaijani (`az`), Georgian (`ka`), Macedonian (`mk`), Montenegrin (`me`) and Turkmen (`tk`), which were only available as individual imports
- Fix: with `auto="onsubmit"`, completing a code challenge (or server verification via `verifyUrl`) after clicking the checkbox no longer submits the form; the form is only re-submitted when a form submission started the verification, and only once
- Fix: `altcha/types/{generic,jsx,react,svelte}` import their dependencies with explicit `.js` extensions, so importing them in native Node ESM no longer fails with `ERR_MODULE_NOT_FOUND`, and their declarations resolve with `moduleResolution: "nodenext"` [#210]
- Fix: labels longer than the default (e.g. some translations) keep a gap from the checkbox and the logo instead of touching them [#211]
- Change: widget styles use CSS logical properties, so the right-to-left layout follows the computed text direction (`dir` attribute or CSS `direction`) of the widget and its ancestors; in RTL, the overlay close button now also moves to the left. Supported browsers updated to Chrome/Edge 107+, Firefox 104+, Safari 15.4+ [#208]
- Fix: `serverVerificationFields` no longer fails in Safari before 16.4 when a sent field contains a line break
- Fix (accessibility): the code-challenge input placeholder and border meet WCAG contrast (4.5:1 and 3:1 on the default light theme); new CSS variables `--altcha-input-border-color` and `--altcha-input-placeholder-color`
- Fix (accessibility): built-in themes meet WCAG contrast in light and dark color schemes: `wireframe` audio/reload icons and secondary button text, `aqua` and `cyberpunk` primary button text, `aqua` switch toggle (light) and input/checkbox borders (dark), `business`, `cupcake` and `lime` input/checkbox borders, `cyberpunk` and `lime` input placeholder, `caramel` footer text
- Fix (accessibility): the code-challenge modal (`codeChallengeDisplay: 'overlay'` or `'bottomsheet'`) has `aria-modal="true"`, keeps Tab and Shift+Tab inside the modal, and closes with Escape from anywhere (the `standard` popover closes with Escape when focus is inside it); focus returns to the checkbox when the popover closes
- Fix (accessibility): the close buttons of the code-challenge modal and of the overlay widget (`display: 'overlay'`) are keyboard-reachable buttons named by the new `close` string
- Fix (accessibility): the code-challenge title is a level-2 heading that names the modal dialog (`aria-labelledby`), and the instruction a paragraph
- Fix (accessibility): the code-challenge image has a text alternative (new `codeImageAlt` string) instead of being hidden from screen readers
- Fix (accessibility): audio loading and audio errors (new `audioError` string) are announced in a status region instead of changing the input label, and the audio button stays focusable (`aria-disabled`) while the audio loads or after it fails, so keyboard focus is no longer lost
- Fix: a failed code-challenge audio now shows the error icon instead of reverting to the play icon, and no longer raises an unhandled `NotSupportedError` rejection
- Fix (accessibility): the logo is a keyboard-reachable link only when the footer is hidden (`hideFooter`); next to the footer link it is a decorative icon. `ariaLinkLabel` now says the link opens in a new tab
- Change: clearer code-challenge strings in all languages: the input label describes the image code and the Space shortcut, the reload and audio buttons read "Get a new code" and "Play the code audio", and the instruction explains why the code is needed. Without an audio challenge, the input no longer announces the Space shortcut
- Feature: `codeChallengeButtonsPlacement: 'start'` places the audio and reload buttons before the code input and autofocuses the audio button when an audio challenge is available (default `'end'`)

## [3.8.0] - 2026-12-02

- Fix: the checkbox (`checkbox`, `switch` and `native` types) stays focused after a mouse click, including in Safari, so keyboard actions such as Enter work right away [#206]
- Feature: `--altcha-checkbox-native-accent-color` CSS variable sets the `accent-color` of the native checkbox (`type="native"`); default `auto` keeps the browser's color [#207]

## [3.7.0] - 2026-11-20

- Feature: `serverVerificationFieldsSelector` option configures which form fields are sent with `serverVerificationFields`; the default now includes `input[type="email"]` fields
- Feature: `serverVerificationFieldNames` option selects the sent form fields by name (overrides `serverVerificationFieldsSelector` when non-empty)

## [3.6.0] - 2026-11-12

- Network failures and API error responses show the actual error message (`Error: <message>`) instead of the generic "Verification failed" string
- New `formatError` option customizes the displayed error message; a falsy return value shows the translated "Verification failed" string
- Fix: a failed code challenge verification request no longer leaves the widget stuck in the `verifying` state
- Fix: translations use the typographic apostrophe (`’`, U+2019) instead of the ASCII `'` (en, af, fr-fr, fr-ca, it, lb, mt); Uzbek `oʻ` uses the modifier letter turned comma (`ʻ`, U+02BB) [#205]
- Feature: HIS collector payload v2 (`v: 2`) adds `click` samples (`[x, y, t, hold, offsetX, offsetY, pointerType, moves]`), `key` samples (`[t, hold]`, no key values), an `untrusted` counter and a `webdriver` flag (`navigator.webdriver === true`); untrusted (script-dispatched) events are counted and no longer sampled. Existing fields are unchanged.

## [3.5.0] - 2026-10-22

- Fix: footer link is keyboard-focusable (removed `tabindex="-1"`) and its `aria-label` announces that it opens in a new tab, in all translations [#204]

## [3.4.1] - 2026-10-19

- Fix: regression in V1 challenge detection [#202]

## [3.4.0] - 2026-10-15

- Fix: `./i18n/*` export `types` condition points to `dist/i18n/*.d.ts` instead of the non-existent `dist/external/*.d.ts` [#200]
- Fix: support the `form` attribute to associate the widget with a `<form>` it is not nested in [#201]

## [3.3.0] - 2026-10-05

- Fix: SHA key derivation hashes the full digest each round and truncates once, matching altcha-lib and the server ports (SHA-384/512 and any `keyLength` below the digest size with `cost > 1` previously failed server verification)
- Fix: PBKDF2 supports any `keyLength` (uses `deriveBits` instead of an AES-GCM key)
- Fix: built-in `deriveKey` functions reject unsupported algorithm names
- Fix: `verifySolution` requires the re-derived key to match the signed `keyPrefix`, rejects malformed `derivedKey`/`counter` values, and validates secrets and `hmacAlgorithm`
- Fix: `createChallenge` validates its options (`keyPrefixLength` below the derived key length, non-empty hex `keyPrefix` lowercased before signing, positive integer `cost`/`keyLength`, valid `counter` and `expiresAt`)
- Fix: `solveChallenge` fails fast on an invalid `keyPrefix`
- Fix: `hexToBuffer` rejects non-hex input; canonical JSON keeps `__proto__` keys
- Fix: `verifyServerSignature` validates `algorithm` and `hmacSecret`, handles a missing signature, and uses exact expiry
- Fix: obfuscation plugin encrypts with the full derived key instead of a `keyPrefixLength`-sized prefix

## [3.2.4] - 2026-09-30

- Fix: unhandled AbortError when audio challenge `play()` is interrupted by `pause()` [#199]

## [3.2.3] - 2026-09-20

- Fix: add rel=noopener attribute to external links [#198]

## [3.2.2] - 2026-08-19

- Fix: theme attribute (widget types and HTML attribute)

## [3.2.1] - 2026-07-12

- Fix: checkbox focus outline in safari [#194]

## [3.2.0] - 2026-07-08

- Fix: i18n load-order [#193]

## [3.1.0] - 2026-06-11

- Fix: TypeScript errors on id/aria attrs for altcha-widget [#190]

## [3.0.11] - 2026-06-01

- Fix: guard customElements.define against duplicate registration [#187]

## [3.0.10] - 2026-05-23

- Fix: injectCss - auto detect CSP nonce

## [3.0.9] - 2026-05-12

- Fix: challenge parameter - allow URLs without origin

## [3.0.8] - 2026-05-06

- Fix: request form submit with code-challenge when auto=onsubmit [#183]

## [3.0.7] - 2026-05-06

- Fix: floating display mode - top placement arrow [#182]

## [3.0.6] - 2026-05-04

- Fix: pageshow event handler [#181]
- Fix: abort verification on reset

## [3.0.5] - 2026-05-02

- Fix: resolve issues with display mode changes
- Fix: popover repositioning after updateUI calls
- Fix: use capture for click handlers to improve compatibility (e.g., WordPress)

## [3.0.4] - 2026-04-19

- Fix: verified event name typo [#178]

## [3.0.3] - 2026-04-18

- Fix: Accessibility improvements [#175]

## [3.0.2] - 2026-04-10

- Fix: solveChallenge yielding and timeout

## [3.0.1] - 2026-04-07

- Version bump to re-release in stable npm channel

## [3.0.0] - 2026-04-07

- Stable release

## [3.0.0-beta.4] - 2026-04-06

- Fix: Plugin registration in the global variable

## [3.0.0-beta.3] - 2026-03-21

- Fix: Challenge v1 compatibility when using configure() method
- Fix: ALTCHA Sentinel compatibility
- Fix: Solve challenge timeout
- Fix: Widget attributes types
- New: Human Interaction Signature (HIS) collector (https://altcha.org/docs/v2/sentinel/features/human-interaction-signature)
- Improvements: General type and other improvements

## [3.0.0-beta.2] - 2026-03-12

- Fix: Left-to-right popover alignment
- Fix: Spinner color in the lime theme when used in dark mode
- Fix: Reset audio challenge after a language change
- New: Added `setCookie` configuration option
- New: Added Cantonese translation
- New: Added server-side signature verification functions to the library
- Improvements: General type and package improvements

## [3.0.0-beta.1] - 2026-02-22

- Initial release of the v3 in Beta.
