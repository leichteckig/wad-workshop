# 🎤 Facilitator Script — "You Shall Not Pass"

**Format:** 2 hours · max 18 participants · hands-on Cypress workshop
**Repo:** this one. `main` = all solutions. The live exercise lives on the
`live-hosted-sample` branch (merge it into `main` to make this the canonical setup).

This script is for **you, the presenter**. It tells you what to run, what to say,
and — importantly — where a test is **not reliably possible** so you don't
oversell it. Those spots are marked **⚠️ HONEST NOTE**.

## Design philosophy (read this first)

With 18 people in 2 hours on real Auth0, the risk is **not** "too little
content" — it's that half the room gets stuck on setup, rate limits, or
tenant-specific selectors and never sees green. So this workshop is tiered:

- **Hands-on** — a small set that *everyone* can run to green. Two rock-solid
  ones, both verified during prep.
- **Demo** — you drive, they watch. Real, working, but too setup-heavy or
  fragile-at-scale for 18 simultaneous runs.
- **Discussion** — "here's the approach, here's the catch." No live run.

Everyone clones the repo with **all** solutions, so the demo/discussion topics
are not lost — they're "run it at home against your own tenant."

> **Only two things were verified green during prep:** the passkey playground
> (Hands-on 2) and the no-credentials live `cy.origin` handoff (Hands-on 1).
> Everything Auth0-credential-dependent (full login, programmatic, passwordless)
> is a correct reference that **you must verify on your tenant** — see Section 0.

---

## 0. Before the workshop (do this the day before)

- **Pre-install.** Put this in the joining instructions: `npm install` **and**
  `npm run test:passkeys` before arriving. The first-run Cypress binary download
  over conference Wi-Fi is a classic time-sink. If they see `2 passing`, they're
  ready.
- **Shared test tenant (only needed for the optional/demo tiers).** 18 people
  each creating an Auth0 tenant would burn the session. If you run the
  credentialed tiers, prepare **one shared test tenant** and hand out a ready
  `.env`.
- **⚠️ HONEST NOTE — rate limits.** 18 machines logging in as the *same* user
  will trip Auth0 brute-force / suspicious-IP protection. This is exactly why
  the full UI login is **not** a default hands-on. If you do run it: create
  several test users, or disable Attack Protection **on the test tenant only**,
  or lean on the demo tier. Unblock via Dashboard → user, or Management API
  `DELETE /api/v2/anomaly/blocks/ip/{ip}`.
- **⚠️ HONEST NOTE — verify the credentialed specs on YOUR tenant.** Specs 01–04
  were not run against a live tenant when this repo was built. Do a dry run in
  `npm run cy:open` and fix any Universal-Login selector or `auth0-spa-js` cache
  mismatch **before** the room does. Budget 30–45 min.
- **Wi-Fi died? Hands-on 2 (passkeys) runs fully offline.** Keep it in your back
  pocket as the guaranteed live moment.

---

## Timing plan (~2h, 18 people)

| Time | Segment | Tier |
|------|---------|------|
| 0:00–0:12 | Intro: why test login, the three factors | talk |
| 0:12–0:25 | Setup + passkey smoke test (confirm everyone is green) | setup |
| 0:25–0:55 | **Hands-on 1** — first `cy.origin` test against the live app | hands-on |
| 0:55–1:30 | **Hands-on 2** — passkeys with a virtual authenticator | hands-on |
| 1:30–1:50 | **Demo** — programmatic login + `cy.session` | demo |
| 1:50–2:00 | **Discussion** — social, passwordless, Auth0 passkeys + wrap | talk |

If you fall behind: cut the Demo first, never Hands-on 2. If a table pre-provisioned
tenants and you have time, slot the **optional Hands-on 3** (full login command)
between Hands-on 1 and 2.

---

## Intro (0:00–0:12) — Why bother?

- Login is a **high-frequency, high-blast-radius** test case: common, and severe
  when it breaks in production.
- It's genuinely **hard to automate**: multi-domain redirects, third-party code,
  one-time secrets, and now hardware-backed credentials (passkeys).
- The three factors: **…know** (password), **…have** (device/passkey), **…are**
  (biometric). We touch all three.
- Not only a Cypress workshop — but Cypress makes the cross-origin and CDP parts
  unusually approachable.

Show the plot in one move: open the live sample, click **Log in**, land on
Auth0, point at the origin change in the URL bar. That origin jump *is* the
whole story of Hands-on 1.

---

## Setup + smoke (0:12–0:25)

```bash
npm install          # ideally already done as pre-work
npm run test:passkeys
```

Goal of this block: **everyone sees `2 passing`** before we start. That both
warms up their machine and proves the passkey technique they'll use in Hands-on 2.
Walk the repo structure briefly: tiny app in `src/`, the interesting code in
`cypress/`, `data-testid` selectors, solutions on `main`.

---

## 🖐️ Hands-on 1 — First `cy.origin` test against the live app (0:25–0:55)

**Spec:** `cypress/e2e/live/hosted-sample.cy.ts`
**Run:** `npm run cy:run:live` (or `cy:open` and pick the spec)
**Target:** the public `https://auth0-vue-sample.netlify.app/` (tenant
`leichteckig.eu.auth0.com`).

**Why this is the opener:** it teaches the single most important and most
misunderstood concept — crossing origins — and it's **robust for 18 people**
because it needs no credentials and never submits a login, so **no rate-limit
risk** (brute-force triggers on failed logins, not on page loads).

Teach, in order:

1. **Test 1 (no auth):** the app loads, a "Log in" action is visible, no
   logged-in state. Trivial, builds confidence, shows `cy.contains`.
2. **Test 2 (the point):** click "Log in" → the app hands off to
   `leichteckig.eu.auth0.com`, a **different origin**. Cypress refuses
   cross-origin interaction unless you wrap it in `cy.origin(domain, () => {…})`.
   We assert the real Universal Login form rendered — without logging in.
3. Emphasize: the `cy.origin` callback runs in an **isolated context**; outer
   variables aren't in scope. When you *do* pass data (Test 3), it goes through
   the `{ args }` option. Show the third test's `{ args: { username, password } }`.

- ✅ **Verified green during prep:** Test 1 + Test 2 (`2 passing`). Test 3 (full
  login) is `pending` unless credentials are set.
- **Test 3 is credential-gated:** set `CYPRESS_LIVE_USERNAME` /
  `CYPRESS_LIVE_PASSWORD` for a user in the `leichteckig` tenant to run it; it
  skips itself otherwise (no fake green). This is the user's own tenant, so if
  you have a test user you can make it green live.
- **⚠️ HONEST NOTE — third-party target.** This runs against a site you don't
  control; its markup or Auth0 template can change and break selectors. Say this
  out loud — it's the reason real suites prefer owned environments.

---

## 🖐️ Hands-on 2 — Passkeys with a virtual authenticator (0:55–1:30) 🌟

**Spec:** `cypress/e2e/05-passkeys-playground.cy.ts`
**Page:** `public/webauthn-playground.html`
**Command:** `addVirtualAuthenticator` in `cypress/support/commands.ts`
**Run:** `npm run test:passkeys`

The headline. **Runs green live, offline** — verified during prep (`2 passing`,
Chrome). Give it the most time.

Teach:

1. **The problem.** A passkey is "…have" + "…are": a private key on a device,
   unlocked by biometrics. You can't type it; there's no password field. Naive
   UI automation is impossible.
2. **The solution: a virtual authenticator.** Chrome's DevTools Protocol injects
   a *fake* authenticator that auto-approves credential creation and assertions.
   Cypress reaches CDP via `Cypress.automation('remote:debugger:protocol', …)`.
   Walk `addVirtualAuthenticator`: `WebAuthn.enable` then
   `WebAuthn.addVirtualAuthenticator` (internal transport, resident key, user
   verification pre-satisfied).
3. **Run it live.** Register (`navigator.credentials.create`) → authenticate
   (`navigator.credentials.get`), both resolve with no prompt.
4. **Chromium only.** The spec `this.skip()`s on non-Chromium browsers — say why
   (CDP WebAuthn is a Chrome-family feature; no Firefox/WebKit equivalent here).

- **⚠️ HONEST NOTE — Auth0 passkeys (`05b`) is a reference, not a green test.**
  Deliberately `.skip`-ed and titled as reference. It needs Passkeys enabled + an
  enrolled user, the virtual credential must survive the cross-origin redirect,
  and Auth0's passkey markup isn't stable enough to hard-code blind. **Not
  verified.** Present it as "here's exactly where the same tool plugs in; adapt
  on your tenant." Promote it to a live demo only if you got it working in prep.

---

## 🖐️ (Optional) Hands-on 3 — Reusable login command + `cy.session`

**Specs:** `cypress/e2e/01-standard-login.cy.ts`, `02-cy-origin.cy.ts`;
command `loginViaAuth0Ui`.
**Only run this if you did the Section-0 pre-provisioning** (multiple test users
+ brute-force off + selectors verified). Otherwise keep it as a talking point.

Arc: take the raw `cy.origin` login from Hands-on 1 → refactor into the
`loginViaAuth0Ui` custom command → wrap in `cy.session` so it runs once and
restores instantly. Show the second call being instant.

- **⚠️ HONEST NOTE — selectors + rate limits.** Universal Login markup is
  tenant/template-specific; verify beforehand. 18 simultaneous real logins is
  the exact scenario that trips brute-force protection — this is why it's
  optional, not default.

---

## 📽️ Demo — Programmatic login + `cy.session` (1:30–1:50)

**Spec:** `cypress/e2e/04-programmatic-login.cy.ts`; command `loginByApi`.
**Run against OUR workshop app** (`npm run dev` + the spec), not the hosted
sample. You drive; they watch.

Teach:

1. **Why:** driving the UI on every test is slow and flaky. Do the real UI login
   once (Hands-on 1/3); everywhere else, get tokens over the API.
2. **How:** Resource Owner Password Grant → `/oauth/token` → seed the
   `auth0-spa-js` cache in `localStorage` → the SPA boots authenticated,
   cached by `cy.session`.

- **⚠️ HONEST NOTE — why our app and not the hosted one.** The seeding trick only
  works if the app uses `cacheLocation: 'localstorage'`. **Our** app sets that
  on purpose. The **hosted** sample uses the default in-memory cache (confirmed
  from its bundle) — there is nothing in `localStorage` to seed, so programmatic
  cache-seeding is impossible against it. Great teaching point about how an app's
  own config decides what's testable.
- **⚠️ HONEST NOTE — sensitive setup, unverified.** ROPG must be enabled on a
  **test-only** app (Password grant + Default Directory) with a client secret;
  don't enable it on a production tenant. The cache shape mirrors
  `@auth0/auth0-spa-js` v2 internals and was **not verified live** — if it
  doesn't boot authenticated, inspect a real session's `@@auth0spajs@@*` keys and
  match them. The robust fallback (token in `cy.request`, no seeding) is in the
  spec's closing comment.

*(Optional second demo if you prepared Mailosaur: passwordless email, spec
`03-passwordless.cy.ts` — request code → read inbox → submit. Heavy external
deps, so demo-only.)*

---

## 💬 Discussion (1:50–2:00) + wrap-up

No live runs — "here's the approach, here's the catch":

- **Social login** (spec `02`, the empty `it.skip`): same `cy.origin` pattern,
  one origin deeper. But **don't** drive real Google/GitHub — bot detection,
  ToS, flakiness. Prefer programmatic login, or test only your callback handling.
- **Passwordless internals:** OTP vs magic link is a template choice; the hard
  part is reading a real inbox (Mailosaur / Mailpit). Prefer a mail tool over
  mocking; keep paid-tool usage minimal.
- **Passkeys vs real Auth0** (`05b`): technique proven in Hands-on 2; the Auth0
  integration is adaptable reference.

**The decision tree to leave them with:**

- `cy.origin` for anything multi-domain; pass data via `{ args }`.
- Social ≈ standard login, one origin deeper — but go programmatic, don't drive
  real providers.
- Prefer tool usage over mocking for email; keep paid tools minimal.
- Programmatic login + `cy.session` for speed; UI login once, in its own test.
- Passkeys are testable **today** via a CDP virtual authenticator — prove the
  technique locally, then adapt to your IdP.
- What an app is *built* with (e.g. cache location) decides what's testable.

---

## Appendix — verified vs. what you must check

| Item | Status |
|------|--------|
| Passkey playground (Hands-on 2) | ✅ Run & verified green (Chrome 149) |
| Live `cy.origin` handoff, no creds (Hands-on 1, tests 1–2) | ✅ Run & verified green |
| Whole project TypeScript compile | ✅ `vue-tsc --noEmit` clean |
| Live full login (Hands-on 1, test 3) | ⚠️ Gated on `CYPRESS_LIVE_*`; not run |
| Standard / cy.origin command (Hands-on 3, specs 01/02) | ⚠️ Reference; verify selectors + rate limits |
| Programmatic (Demo, spec 04) | ⚠️ Reference; verify ROPG + cache shape; needs `localstorage` app |
| Passwordless (Demo, spec 03) | ⚠️ Reference; verify email template + Mailosaur |
| Auth0 passkeys (spec 05b) | ⚠️ Reference only, `.skip`; adapt on tenant |
| Social login | ❌ Intentionally no live test — discussion only |

**Bottom line:** two hands-on exercises everyone completes green (1 & 2), real
working demos for the rest, and honest discussion where a live run would be a
lie. Do the Section-0 dry run for anything credentialed.
