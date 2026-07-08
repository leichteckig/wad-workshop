# 🧩 Exercises — You Shall Not Pass

This is the **starting point**. The specs in `cypress/e2e/` are **empty stubs**
(just `describe`/`it` titles) — you build the tests from the tasks below. Want
more scaffolding? The **`guardrails` branch** has the same exercises with
in-file step-by-step guidance (including the fail-first walkthrough). The full,
working solutions live on the **`complete` branch** — peek only if stuck.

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
- **Task:** write the test. **Try it first *without* `cy.origin`** (just
  `cy.get` the form fields after the click) and run it — read the error: Cypress
  names the other origin and prints the exact `cy.origin(...)` snippet. Then wrap
  your commands in a `cy.origin()` block to make it pass.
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

## More exercises (on the `complete` branch)

`main` intentionally ships only the two hands-on exercises above. The rest need
a configured Auth0 tenant and live on the **`complete` branch** as full, working
reference solutions — `git switch complete` to explore them:

- **Standard login** — build `loginViaAuth0Ui` with `cy.origin` + `cy.session`.
- **cy.origin mechanics** — args passing, logout across origins. *Social login
  is discussion only — never automate real providers.*
- **Passwordless** — read a one-time code from a real inbox (Mailosaur).
- **Programmatic login** — get tokens via the API and seed the `auth0-spa-js`
  cache; cache with `cy.session`.
- **Passkeys vs Auth0** — reference to adapt on your own tenant.

## Stuck? Jump to a checkpoint

Don't get left behind — each exercise has a checkpoint branch with it already
solved, so you can move on:

- Couldn't finish **Hands-on 1**? `git switch checkpoint-1` (Hands-on 1 solved,
  Hands-on 2 still open) and continue with Hands-on 2.
- Stuck on **Hands-on 2**? `git switch checkpoint-2` (both solved).

`git switch main` brings you back to the empty start. To see the full solution
with explanations, `git switch complete`. No shame in any of it.
