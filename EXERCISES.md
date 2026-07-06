# 🧩 Exercises — You Shall Not Pass

This is the **starting point**. Every spec in `cypress/e2e/` is a guided
scaffold: titles, comments, and the **goal assertions** are there — you fill in
the `// TODO` steps to make them pass. The complete, working solution lives on
the **`complete` branch** (`git switch complete`) — peek only if you're stuck.

## Setup

```bash
npm install
cp .env.example .env     # fill in from the shared tenant (ask your facilitator)
npm run cy:open          # interactive runner (Chrome)
```

Smoke test that needs no Auth0 and runs fully offline:

```bash
npm run test:passkeys
```

## The two core hands-on exercises

Everything runs from `cypress/e2e/`. Start with these two — they're the ones
designed to go green for everyone in the room.

### 🖐️ Hands-on 1 — First `cy.origin` test (live)
**File:** `cypress/e2e/live/hosted-sample.cy.ts` · **Run:** `npm run cy:run:live`

- **Goal:** click "Log in" on the live sample and assert the real Auth0 login
  form appears on the `auth0.com` origin.
- **Task:** the second test ships in a naive, *deliberately failing* state.
  **Run it first without `cy.origin` and read the error** — Cypress names the
  other origin and prints the exact `cy.origin(...)` snippet to use. Then move
  those commands into a `cy.origin()` block to make it pass. (Exercise 1 uses
  the same fail-first → refactor flow.)
- **Hints:**
  - The `cy.origin` callback runs in an **isolated context** — outer variables
    aren't visible. Pass data via the `{ args }` option.
  - No credentials needed: just assert `input[name="username"]` /
    `input[name="password"]` are there.
  - The third test (full login) is optional and needs `CYPRESS_LIVE_*` creds.

### 🖐️ Hands-on 2 — Passkeys with a virtual authenticator
**File:** `cypress/e2e/05-passkeys-playground.cy.ts` · **Run:** `npm run test:passkeys`

- **Goal:** register and authenticate a passkey against the offline playground
  page, with no real hardware.
- **Tasks:**
  1. Implement `addVirtualAuthenticator` (and `removeVirtualAuthenticator`) in
     `cypress/support/commands.ts` using
     `Cypress.automation('remote:debugger:protocol', …)`.
  2. In the spec, click **Register**, then **Authenticate**.
- **Hints:**
  - `WebAuthn.enable` (`enableUI: false`) then `WebAuthn.addVirtualAuthenticator`
    with `protocol: 'ctap2'`, `transport: 'internal'`, resident key + user
    verification pre-satisfied.
  - `Cypress.automation(...)` returns a Promise — `cy.wrap(...)` it.
  - Chromium only (the spec skips itself elsewhere).

## Optional / follow-along exercises

These need a configured Auth0 tenant and are usually shown as facilitator demos
or done at home against your own tenant.

- **Exercise 1 — Standard login** (`01-standard-login.cy.ts`): build
  `loginViaAuth0Ui` with `cy.origin` + `cy.session`.
- **Exercise 2 — cy.origin mechanics** (`02-cy-origin.cy.ts`): args passing,
  logout across origins. *Social login is discussion only — never automate real
  providers.*
- **Exercise 3 — Passwordless** (`03-passwordless.cy.ts`): read a one-time code
  from a real inbox (Mailosaur). Skips without Mailosaur env.
- **Exercise 4 — Programmatic login** (`04-programmatic-login.cy.ts`): get tokens
  via the API and seed the `auth0-spa-js` cache; cache with `cy.session`. Skips
  without a client secret.
- **Exercise 5b — Passkeys vs Auth0** (`05b-passkeys-auth0.cy.ts`): reference to
  adapt on your tenant.

## Stuck?

`git switch complete` to see the full solution for any exercise, then
`git switch main` to come back. No shame in it.
