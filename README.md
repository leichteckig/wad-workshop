# 🛡️ You Shall Not Pass — Testing Authentication with Cypress

Workshop base repository for **"You Shall Not Pass — An Introduction to Testing
Authentication"** (WeAreDevelopers World Congress). A tiny **Vue 3 + Vite**
single-page app wired to **Auth0**, with one **Cypress** spec per exercise.

> **This is the starting point.** Every spec in `cypress/e2e/` is a guided
> scaffold — implement the `// TODO`s to make the goal assertions pass. The
> full, working solution lives on the **`complete` branch**
> (`git switch complete`). Your exercise instructions are in
> **[`EXERCISES.md`](EXERCISES.md)**.

---

## What you will build tests for

| # | Exercise | Spec | Runs offline? |
|---|----------|------|---------------|
| 🖐️ 1 | **First `cy.origin` test** against the live hosted sample | `live/hosted-sample.cy.ts` | ✅ **yes** (no-creds tests) |
| 🖐️ 2 | **Passkeys / WebAuthn** with a virtual authenticator | `05-passkeys-playground.cy.ts` | ✅ **yes, fully local** |
| 1 | Standard login (username + password) via Auth0 | `01-standard-login.cy.ts` | ❌ needs Auth0 tenant |
| 2 | Cross-origin mechanics with `cy.origin()` | `02-cy-origin.cy.ts` | ❌ needs Auth0 tenant |
| 3 | Passwordless email login (Mailosaur) | `03-passwordless.cy.ts` | ❌ needs tenant + Mailosaur |
| 4 | Programmatic login + `cy.session()` | `04-programmatic-login.cy.ts` | ❌ needs tenant (ROPG) |
| 5b | Passkeys against real Auth0 (reference, `.skip`) | `05b-passkeys-auth0.cy.ts` | ❌ reference only |

The 🖐️ two are the core hands-on exercises (they go green for everyone). The
rest need a configured Auth0 tenant and are usually facilitator demos or
follow-along at home. See **[`EXERCISES.md`](EXERCISES.md)** for the tasks.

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
npm run test:passkeys   # once you've implemented Hands-on 2
```

---

## Auth0 tenant setup (for the tenant-based exercises)

Use a **dedicated test tenant** — several settings below (Password grant,
disabled brute-force protection) should never touch production.

1. **Application** → *Single Page Application*.
   - **Allowed Callback / Logout URLs** and **Web Origins:** `http://localhost:3000`
   - Copy **Domain** and **Client ID** into `.env`.
2. **Database connection** (`Username-Password-Authentication`) with a **test
   user**. Put the credentials in `.env`.
3. *(Optional)* **API** with an identifier; set `VITE_AUTH0_AUDIENCE` for JWTs.
4. *(Exercise 3)* **Passwordless → Email** connection + a
   [Mailosaur](https://mailosaur.com) inbox.
5. *(Exercise 4)* Enable the **Password grant** on a **test-only** app + a
   **Default Directory**; set `CYPRESS_AUTH0_CLIENT_SECRET`.
6. *(Exercise 5b)* Enable **Passkeys** and enroll a passkey for a user.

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
npm run cy:run:live  # run the live hosted-sample spec (Hands-on 1)
npm run test:passkeys # dev server + passkey spec (Hands-on 2)
```

Specs that need configuration you haven't provided **skip themselves** rather
than failing (Exercises 3, 4, and the live full-login test).

---

## How the pieces fit

```
src/                     # the app under test (Vue 3 + @auth0/auth0-vue)
public/
  webauthn-playground.html   # dependency-free WebAuthn page for Hands-on 2
cypress/
  e2e/                   # one scaffolded spec per exercise (+ live/)
  support/
    commands.ts          # loginViaAuth0Ui, loginByApi, addVirtualAuthenticator (scaffolds)
    index.d.ts           # types for the custom commands
cypress.config.ts        # baseUrl, env wiring, experimental flags
EXERCISES.md             # your task list + hints
```

**Solutions:** `git switch complete`. **Come back:** `git switch main`.
