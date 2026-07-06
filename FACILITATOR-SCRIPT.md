# 🎤 Facilitator Script — "You Shall Not Pass"

**Format:** 2 hours · max 18 participants · hands-on Cypress workshop
**Repo:** this one. `main` = all solutions.

This script is for **you, the presenter**. It tells you what to do and say per
exercise, what to type live, and — importantly — where a test is **not reliably
possible** so you don't oversell it. Those spots are marked **⚠️ HONEST NOTE**.

---

## 0. Before the workshop (do this the day before)

Running 18 people through real Auth0 in 2 hours only works if you remove setup
friction. Decisions to make in advance:

- **Shared test tenant vs. self-service.** 18 people each creating an Auth0
  tenant will burn your whole session. **Recommendation:** prepare **one shared
  test tenant** and hand out a ready `.env` (domain, client id, a test user).
  Participants clone, `npm install`, drop in the `.env`, done.
- **⚠️ HONEST NOTE — rate limits & brute-force protection.** 18 machines
  hammering the *same* test user through the UI **will** trip Auth0's
  brute-force / suspicious-IP protection, and logins start failing mid-demo.
  Mitigations, pick one:
  - Create **several test users** (`test01@…` … `test18@…`) and hand out
    different ones per table.
  - In the test tenant, **turn off Brute-force Protection and Suspicious IP
    Throttling** (Security → Attack Protection). *Test tenant only.*
  - Lean hard on **Exercise 4 (programmatic login)** so most logins never touch
    the UI.
  - If someone gets blocked anyway: Auth0 Dashboard → the user → unblock, or
    Management API `DELETE /api/v2/anomaly/blocks/ip/{ip}`.
- **Pre-install.** Ask participants to run `npm install` and `npm run
  test:passkeys` **before** they arrive (put it in the joining instructions).
  Cypress' first-run binary download over conference Wi-Fi is a classic
  time-sink.
- **Verify the Auth0 specs on YOUR tenant beforehand.** I could not run
  Exercises 1–4 against a live tenant when building this repo. **Open
  `cy:open`, run specs 1–4 on your shared tenant, and fix any selector or cache
  mismatch before the room does.** Budget 30–45 min for this. The two usual
  fixes: (a) Universal Login selectors, (b) the `auth0-spa-js` cache shape in
  `loginByApi` (see Exercise 4).

**Room reality:** if Wi-Fi dies, Exercise 5 (passkeys) still runs fully offline.
Keep it in your back pocket as the guaranteed-live demo.

---

## Timing plan (~2h)

| Time | Segment |
|------|---------|
| 0:00–0:10 | Intro: why dedicate a workshop to login |
| 0:10–0:20 | Project setup & the app under test |
| 0:20–0:40 | **Ex 1** — Standard login + first `cy.origin` |
| 0:40–0:55 | **Ex 2** — `cy.origin` mechanics + logout + social discussion |
| 0:55–1:15 | **Ex 3** — Passwordless (email code) |
| 1:15–1:35 | **Ex 4** — Programmatic login + `cy.session` |
| 1:35–1:55 | **Ex 5** — Passkeys with a virtual authenticator |
| 1:55–2:00 | Wrap-up & the decision tree |

Buffer is thin. If you fall behind, **Ex 3 is the first to cut to a demo** (it
has the most external moving parts). Ex 5 should never be cut — it's the fresh,
memorable content.

---

## Intro (0:00–0:10) — Why bother?

Talking points (carried over from v1, still true):

- Login is a **high-frequency, high-blast-radius** test case: common, and when
  it breaks in production the damage is severe.
- It's genuinely **hard to automate** — multi-domain redirects, third-party
  code, one-time secrets, and now hardware-backed credentials (passkeys).
- The three factors: **…know** (password), **…have** (device/passkey), **…are**
  (biometric). We'll touch all three.
- This is *not* only a Cypress workshop — the techniques transfer. But Cypress
  makes the cross-origin and CDP parts unusually approachable.

Show the app: `npm run dev`, click **Log in**, land on Auth0, come back. Point
out the origin change in the URL bar — that's the whole plot.

---

## Setup (0:10–0:20)

Live:

```bash
npm install
cp .env.example .env      # (already filled from your shared tenant)
npm run dev
```

Walk the structure: the app is deliberately tiny (`src/`), the interesting code
is in `cypress/`. Show `data-testid` attributes in `App.vue` and why we test
against them instead of CSS/text.

Create the very first test live via `npm run cy:open` if you like the classic
"wizard" moment — but the repo already has the solutions, so mainly you're
*reading* solutions together and running them.

---

## Exercise 1 — Standard login (0:20–0:40)

**Spec:** `cypress/e2e/01-standard-login.cy.ts`
**Goal:** Log in through Auth0's form; meet `cy.origin`.

Teach, in order:

1. The anonymous-state test — trivial, builds confidence, shows `data-testid`.
2. The login test. **The key idea:** the form is on `your-tenant.auth0.com`, a
   *different origin*. Cypress refuses cross-origin interaction unless you wrap
   it in `cy.origin(domain, () => { … })`.
3. Values must be passed via `{ args }` — a closure does **not** survive the
   origin jump. (You'll prove this the hard way in Ex 2.)
4. Refactor into the `loginViaAuth0Ui` custom command wrapped in `cy.session`,
   so the third test is instant.

Run it live in `cy:open` so they see the redirect and return.

- **⚠️ HONEST NOTE — selectors.** The selectors target the **default New
  Universal Login**. If your tenant uses the Classic experience or a customized
  template, the input `name`s/buttons differ. I verified the *structure* of the
  test, not against your tenant. Have the corrected selectors ready (you fixed
  these in step 0).
- **⚠️ HONEST NOTE — rate limits.** See section 0. If the room's logins start
  failing, this is almost certainly it. Have your mitigation ready and *say so
  out loud* — it's a real-world lesson, not a bug.

---

## Exercise 2 — `cy.origin` mechanics (0:40–0:55)

**Spec:** `cypress/e2e/02-cy-origin.cy.ts`
**Goal:** The three cross-origin gotchas + logout, and an honest take on social.

1. **Passing args.** Demo the failure first if time allows: reference an outer
   variable inside the callback → `undefined`. Then fix with `{ args }`. This is
   the single most common `cy.origin` mistake.
2. **Logout crosses origins too.** Auth0 clears its own session cookie on its
   origin before returning. The test asserts we're back to anonymous.
3. **`experimentalModifyObstructiveThirdPartyCode`** (set in
   `cypress.config.ts`). Explain: social/enterprise IdP pages ship code that
   Cypress would otherwise block. It's a no-op for the plain DB login but
   becomes necessary the moment a social provider is in the flow.

### Social login — ⚠️ HONEST NOTE (this is a talking point, not a green test)

The `it.skip('logs in via a social connection …')` in the spec is **empty on
purpose.** I did not write a runnable Google/GitHub login test, because:

- Real social providers **actively block automation** (bot detection, device
  checks, CAPTCHAs). A live social-login E2E is flaky by nature and can lock the
  provider account.
- It needs a provider **test account** and a configured social connection.

**What to say:** "Social login is the *same* `cy.origin` pattern, just crossing
into a second third-party origin with its own quirks. But you generally should
**not** drive the real provider UI in your suite — it's brittle and against most
providers' terms. Prefer **programmatic login** (Exercise 4) for social, or test
only *your* handling of the callback with a stubbed provider." Then move on.

*(If you want a live cross-origin-into-a-second-provider demo, the most reliable
choice is an Auth0 **enterprise/OIDC test connection you control**, not a
consumer provider. Set that up in advance if you want to show it — I did not
include it because it depends on infrastructure you'd have to provide.)*

---

## Exercise 3 — Passwordless email (0:55–1:15)

**Spec:** `cypress/e2e/03-passwordless.cy.ts`
**Goal:** Get a one-time secret **out of a real inbox** and complete login.

The teaching arc:

1. The form part is boring; the **email retrieval** is the point.
2. **Mailosaur** gives you an API-addressable mailbox. The spec requests a code,
   `cy.mailosaurGetMessage` waits for the email, a regex pulls the 6-digit code,
   and we submit it back on the Auth0 origin.
3. Contrast with the open-source route from the old workshop: a local SMTP
   catcher (Mailpit / `smtp-tester`). Same idea, you host the mailbox. Mention
   the v1 guidance still holds: **prefer using a mail tool over mocking**, and
   **keep paid-service (Mailosaur) usage to a minimum** in a real suite.

- **⚠️ HONEST NOTE — not verified live.** I could not run this against a tenant
  + Mailosaur. Two things depend on *your* config and will likely need a tweak:
  - The connection must send a **numeric code**. If your tenant is set to send a
    **magic link** instead, the code regex won't match — use the magic-link
    variant below.
  - The **email template** decides the code's format/placement; adjust the
    `\b(\d{6})\b` regex to match your template.
- **⚠️ HONEST NOTE — skip behavior.** Without `CYPRESS_MAILOSAUR_*` set, the
  spec **skips itself**. That's intentional so it never shows a fake green.

**Magic-link variant** (say this / show on a slide; swap the code step for):

```ts
cy.mailosaurGetMessage(serverId, { sentTo: email }).then((message) => {
  const link = message.html.links.find((l) => l.href.includes('/passwordless'))
  cy.visit(link.href) // completes the login on our origin
})
```

---

## Exercise 4 — Programmatic login + `cy.session` (1:15–1:35)

**Spec:** `cypress/e2e/04-programmatic-login.cy.ts`
**Command:** `loginByApi` in `cypress/support/commands.ts`
**Goal:** Log in **once via UI**, then everywhere else via the **API** — fast.

Teach:

1. **Why:** driving the UI on every test is slow and flaky. Do the real UI login
   in Exercise 1's dedicated test; everywhere else, get tokens over the API.
2. **How:** Resource Owner Password Grant → `/oauth/token` → seed the
   `auth0-spa-js` cache in `localStorage` → the SPA boots authenticated.
3. **`cy.session`** caches the whole thing so it runs once and is *restored*
   afterwards. Show the second test being instant.

- **⚠️ HONEST NOTE — ROPG must be enabled, test tenant only.** The Password
  grant is off by default and is a sensitive setting. Enable it only on a
  test-only app with a Default Directory. Without `CYPRESS_AUTH0_CLIENT_SECRET`
  the spec **skips itself**.
- **⚠️ HONEST NOTE — the cache shape is SDK-version-sensitive AND unverified.**
  The `localStorage` seed in `loginByApi` mirrors `@auth0/auth0-spa-js` v2
  internals. **I could not verify it against a live tenant/SDK.** If it doesn't
  boot authenticated on your tenant, the cache key or body shape changed —
  inspect a *real* logged-in session's `localStorage` (`@@auth0spajs@@::…`) and
  match it. **Do this in your step-0 dry run.**
- **The robust fallback (mention this honestly):** if you only need a token to
  call *your API* (not to render the SPA as logged-in), skip the cache seeding
  entirely and use the token directly in `cy.request` — no SDK internals
  involved. The snippet is in the spec's closing comment. For teaching "session
  reuse" the cache-seed version is nicer; for production robustness the
  token-only version wins.

---

## Exercise 5 — Passkeys / WebAuthn (1:35–1:55) 🌟

**Spec:** `cypress/e2e/05-passkeys-playground.cy.ts` (green, verified)
**Page:** `public/webauthn-playground.html`
**Command:** `addVirtualAuthenticator` in `cypress/support/commands.ts`
**Goal:** Test a passkey flow without any real hardware.

This is the new headline content. It **runs green live, offline** — I verified
it (`2 passing`, Chrome). Do this one *in the room*.

Teach:

1. **The problem.** A passkey is "…have" + "…are": a private key on a device,
   unlocked by biometrics. You cannot type it, and there's no password field.
   Naive UI automation is impossible.
2. **The solution: a virtual authenticator.** Chrome's DevTools Protocol can
   inject a *fake* authenticator that auto-approves credential creation and
   assertions. Cypress reaches CDP through
   `Cypress.automation('remote:debugger:protocol', …)`. Walk through
   `addVirtualAuthenticator`: `WebAuthn.enable` then
   `WebAuthn.addVirtualAuthenticator` with `internal` transport, resident key,
   user verification pre-satisfied.
3. **Run the spec live.** Register (`navigator.credentials.create`) →
   authenticate (`navigator.credentials.get`), both resolve with no prompt.
4. **Chromium only.** The spec `this.skip()`s on non-Chromium browsers — say
   why (CDP WebAuthn is a Chrome-family feature; Firefox/WebKit have no
   equivalent here).

- **⚠️ HONEST NOTE — Auth0 passkeys (spec `05b`) is a reference, not a green
  test.** I deliberately did **not** promise a working end-to-end passkey login
  against Auth0 Universal Login. Reasons in the spec header: it needs Passkeys
  enabled + an enrolled user, the virtual credential must survive the
  cross-origin redirect, and Auth0's passkey markup isn't stable enough to
  hard-code blind. **I could not verify it.** Present `05b` as "here's exactly
  where the same tool plugs in; adapt it on your tenant." If you get it working
  before the workshop, great — promote it to a live demo. If not, be honest:
  the *technique* is proven (Ex 5), the *Auth0 integration* is left as adaptable
  reference.

---

## Wrap-up (1:55–2:00) — the decision tree

Leave them with the mental model (this mirrors the closing slides):

- **`cy.origin`** for anything multi-domain. Pass data via `{ args }`.
- **Social login ≈ standard login**, one origin deeper — but prefer *not* to
  drive real providers; go programmatic.
- **Prefer tool usage over mocking** for email (Mailosaur / Mailpit), and keep
  paid-tool usage minimal.
- **Programmatic login + `cy.session`** for speed; UI login once, in its own
  dedicated test.
- **Passkeys** are testable *today* via a CDP virtual authenticator — prove the
  technique locally, then adapt to your IdP.

---

## Appendix — what's verified vs. what you must check

| Item | Status |
|------|--------|
| Passkey playground spec (Ex 5) | ✅ Run & verified green (Chrome 149) |
| Whole project TypeScript compile | ✅ `vue-tsc --noEmit` clean |
| Ex 1, 2 (standard / cy.origin) | ⚠️ Reference; verify selectors on your tenant |
| Ex 3 (passwordless) | ⚠️ Reference; verify email template + Mailosaur |
| Ex 4 (programmatic) | ⚠️ Reference; verify ROPG + `auth0-spa-js` cache shape |
| Ex 5b (Auth0 passkeys) | ⚠️ Reference only, `.skip`; adapt on your tenant |
| Social login | ❌ Intentionally no live test — discussion only |

**Bottom line to yourself:** do the step-0 dry run against your shared tenant.
The specs are written correctly to current best practice, but only Exercise 5
was executable without your tenant, so that's the only one I can call *proven*.
