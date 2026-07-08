# 🛡️ You Shall Not Pass — Testing Authentication with Cypress

Workshop base repository for **"You Shall Not Pass — An Introduction to Testing
Authentication"** (WeAreDevelopers World Congress). A tiny **Vue 3 + Vite**
single-page app wired to **Auth0**, with one **Cypress** spec per exercise.

> **This is the starting point.** The specs in `cypress/e2e/` are empty stubs —
> you build the tests. Your instructions and hints are in
> **[`EXERCISES.md`](EXERCISES.md)**.
>
> Two other branches: **`guardrails`** has the same exercises with in-file
> step-by-step guidance (incl. the fail-first walkthrough); **`complete`** has
> the full, working solutions. `git switch guardrails` / `git switch complete`.

---

## What you will build tests for

| # | Exercise | Spec | Runs offline? |
|---|----------|------|---------------|
| 🖐️ 1 | **First `cy.origin` test** against the live hosted sample | `live/hosted-sample.cy.ts` | ✅ **yes** (no-creds tests) |
| 🖐️ 2 | **Passkeys / WebAuthn** with a virtual authenticator | `05-passkeys-playground.cy.ts` | ✅ **yes, fully local** |

These are the two hands-on exercises for the 2-hour workshop — both go green for
everyone with no Auth0 tenant required. See **[`EXERCISES.md`](EXERCISES.md)** for
the tasks.

> **More exercises on the `complete` branch.** Standard login, deeper
> `cy.origin` mechanics, passwordless email, programmatic login + `cy.session`,
> and passkeys-against-Auth0 all live there as full, working reference solutions
> (they need a configured Auth0 tenant). `git switch complete` to explore them.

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

## Configuration

Neither hands-on exercise needs your own Auth0 tenant:

- **Hands-on 2 (passkeys)** runs fully offline.
- **Hands-on 1 (live)** targets the public hosted sample; the first two tests
  need no credentials. Only its optional full-login test needs credentials for
  the sample's tenant — set `CYPRESS_LIVE_USERNAME` / `CYPRESS_LIVE_PASSWORD`.

```bash
cp .env.example .env   # optional — only for the live full-login test
```

`.env` is git-ignored. `VITE_*` vars reach the browser app; `CYPRESS_*` vars are
read by `cypress.config.ts` and stay out of the bundle.

> The tenant-based exercises on the `complete` branch (standard login,
> passwordless, programmatic) come with their own full Auth0 setup notes.

---

## Running

```bash
npm run cy:open       # open Cypress interactively (Chrome)
npm run cy:run:live   # run the live hosted-sample spec (Hands-on 1)
npm run test:passkeys # dev server + passkey spec (Hands-on 2)
```

The live full-login test **skips itself** unless `CYPRESS_LIVE_*` is set.

---

## How the pieces fit

```
public/
  webauthn-playground.html   # dependency-free WebAuthn page for Hands-on 2
cypress/
  e2e/
    live/hosted-sample.cy.ts # Hands-on 1 (live cy.origin)
    05-passkeys-playground.cy.ts # Hands-on 2
  support/
    commands.ts          # addVirtualAuthenticator / removeVirtualAuthenticator (empty stubs)
    index.d.ts           # types for the custom commands
cypress.config.ts        # baseUrl, env wiring, experimental flags
EXERCISES.md             # your task list + hints
```

`src/` still holds the Vue app used by the tenant-based exercises on `complete`.

**Solutions:** `git switch complete`. **Come back:** `git switch main`.
