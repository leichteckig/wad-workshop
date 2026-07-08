# 🛡️ You Shall Not Pass — Testing Authentication with Cypress

Workshop base repository for **"You Shall Not Pass — An Introduction to Testing
Authentication"** (WeAreDevelopers World Congress). A tiny **Vue 3 + Vite**
single-page app wired to **Auth0**, with one **Cypress** spec per exercise.

Every exercise lives in `cypress/e2e/`. **This `complete` branch contains all
the solutions** (`main` = empty starting point · `guardrails` = guided, with
in-file steps). Follow along, break things, and see what green looks like.

---

## What you will build tests for

| # | Exercise | Spec | Runs offline? |
|---|----------|------|---------------|
| 1 | Standard login (username + password) via Auth0 Universal Login | `01-standard-login.cy.ts` | ❌ needs Auth0 tenant |
| 2 | Cross-origin mechanics with `cy.origin()` (+ logout, social discussion) | `02-cy-origin.cy.ts` | ❌ needs Auth0 tenant |
| 3 | Passwordless email login (one-time code via Mailosaur) | `03-passwordless.cy.ts` | ❌ needs tenant + Mailosaur |
| 4 | Programmatic login + `cy.session()` | `04-programmatic-login.cy.ts` | ❌ needs tenant (ROPG) |
| 5 | **Passkeys / WebAuthn** with a virtual authenticator | `05-passkeys-playground.cy.ts` | ✅ **yes, fully local** |
| 5b | Passkeys against real Auth0 (reference, `.skip`) | `05b-passkeys-auth0.cy.ts` | ❌ reference only |
| Live | `cy.origin` against the hosted sample (`auth0-vue-sample.netlify.app`) | `live/hosted-sample.cy.ts` | ✅ **partly** (no-creds tests) |

> **Exercise 5 and the no-credentials Live tests run right now** with zero
> configuration — they prove the passkey technique offline and the `cy.origin`
> handoff against a real IdP. Everything credential-dependent talks to a real
> Auth0 tenant (a deliberate design choice for this workshop).
>
> **Running the workshop?** `FACILITATOR-SCRIPT.md` groups these into
> **Hands-on** (Live `cy.origin` + Passkeys — everyone runs to green), **Demo**
> (programmatic login), and **Discussion** (social, passwordless, Auth0
> passkeys). Run `npm run cy:run:live` for the Live tests.

---

## Prerequisites

- **Node.js ≥ 20** and npm
- **Google Chrome** (or any Chromium browser). Passkey tests need Chromium —
  the WebAuthn virtual authenticator is a Chrome DevTools Protocol feature and
  is **not** available in Firefox/WebKit.

```bash
npm install
```

### Quick smoke test (no Auth0 needed)

```bash
npm run test:passkeys
```

This starts the dev server and runs the passkey playground spec in Chrome. You
should see **2 passing**. If that works, your machine is ready.

---

## Auth0 tenant setup (for Exercises 1–4)

You need an Auth0 tenant. **Use a dedicated test tenant** — several settings
below (Password grant, disabled brute-force protection) should never touch
production.

1. **Application** → create a *Single Page Application*.
   - **Allowed Callback URLs:** `http://localhost:3000`
   - **Allowed Logout URLs:** `http://localhost:3000`
   - **Allowed Web Origins:** `http://localhost:3000`
   - Copy the **Domain** and **Client ID** into `.env`.
2. **Database connection** (`Username-Password-Authentication`) enabled for the
   app, with a **test user** you control. Put its credentials in `.env`.
3. *(Optional but recommended)* **API** (Applications → APIs) with an
   identifier; set `VITE_AUTH0_AUDIENCE` so tokens are inspectable JWTs.
4. *(Exercise 3)* **Passwordless → Email** connection enabled for the app, and a
   [Mailosaur](https://mailosaur.com) account. Point Auth0's email provider at
   your Mailosaur SMTP inbox, or use a Mailosaur inbox address as the test user.
5. *(Exercise 4)* Enable the **Password grant** on a **test-only** app
   (Advanced Settings → Grant Types → *Password*) and set a **Default
   Directory**. Put the client secret in `CYPRESS_AUTH0_CLIENT_SECRET`.
6. *(Exercise 5b)* Enable **Passkeys** (Authentication → Database → Passkeys)
   and enroll a passkey for a user. This one is a *reference*, not a guaranteed
   green test — see the spec and facilitator script.

### Configure environment

```bash
cp .env.example .env
# then fill in the values
```

`.env` is git-ignored. `VITE_*` vars reach the browser app; `CYPRESS_*` vars are
read by `cypress.config.ts` and stay out of the bundle.

---

## Running

```bash
npm run dev          # start the app on http://localhost:3000
npm run cy:open      # open Cypress interactively (Chrome)
npm run cy:run       # run all specs headless
npm test             # start server + run all specs (CI-style)
```

Specs that need configuration you haven't provided **skip themselves** rather
than failing (Exercises 3 and 4). Exercises 1 and 2 assume a configured tenant.

---

## How the pieces fit

```
src/                     # the app under test (Vue 3 + @auth0/auth0-vue)
public/
  webauthn-playground.html   # dependency-free WebAuthn page for Exercise 5
cypress/
  e2e/                   # one spec per exercise
  support/
    commands.ts          # loginViaAuth0Ui, loginByApi, addVirtualAuthenticator
    index.d.ts           # types for the custom commands
cypress.config.ts        # baseUrl, env wiring, experimental flags
```

## Honest limitations

The Auth0-dependent specs (1–4, 5b) are **correct reference solutions** written
to current best practice, but they were **not executed against a live tenant**
while preparing this repo — they depend on your tenant's configuration, UI
template, and SDK version. Selectors for Auth0 Universal Login and the
`auth0-spa-js` cache shape in `loginByApi` are the most likely things to need a
small adjustment on your tenant. The passkey playground spec (Exercise 5) **was
run and verified green.** See `FACILITATOR-SCRIPT.md` for the details.
