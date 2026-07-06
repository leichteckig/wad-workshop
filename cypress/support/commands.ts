/// <reference path="./index.d.ts" />
//
// ┌───────────────────────────────────────────────────────────────────────────┐
// │ STARTER SCAFFOLD — you implement the TODOs during the workshop.             │
// │ The full, working solution lives on the `complete` branch.                  │
// └───────────────────────────────────────────────────────────────────────────┘

// ─────────────────────────────────────────────────────────────────────────────
// loginViaAuth0Ui — used by Exercises 1 & 2
// Drives the real Auth0 Universal Login form. Auth0 is a DIFFERENT ORIGIN than
// our app, so every interaction with the form must happen inside cy.origin().
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('loginViaAuth0Ui', (username?: string, password?: string) => {
  const user = username ?? Cypress.env('AUTH0_USERNAME')
  const pass = password ?? Cypress.env('AUTH0_PASSWORD')
  const domain: string = Cypress.env('AUTH0_DOMAIN')

  // TODO 1: Wrap everything in cy.session(['auth0-ui', user], setup, { validate })
  //         so the UI login only runs once and is restored on later calls.
  // TODO 2: In the setup function: cy.visit('/'), click [data-testid="login-button"].
  // TODO 3: cy.origin(domain, { args: { user, pass } }, ({ user, pass }) => { ... })
  //         Remember: the callback is an ISOLATED context — outer variables are
  //         not in scope, data must arrive through { args }.
  // TODO 4: Inside the callback, type the username/email + password and submit.
  // TODO 5: Back on our app, assert [data-testid="user-email"] exists.
  // Hint: password field — use { log: false } so it stays out of the log.
  void user
  void pass
  void domain
})

// ─────────────────────────────────────────────────────────────────────────────
// loginByApi — used by Exercise 4 (programmatic login)
// Skips the UI: fetch tokens via the Resource Owner Password Grant, then seed
// the @auth0/auth0-spa-js cache in localStorage so the SPA boots authenticated.
// (Only works because our app uses cacheLocation: 'localstorage'.)
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('loginByApi', (username?: string, password?: string) => {
  const user = username ?? Cypress.env('AUTH0_USERNAME')
  const pass = password ?? Cypress.env('AUTH0_PASSWORD')

  // TODO 1: Wrap in cy.session(['auth0-api', user], setup, { validate }).
  // TODO 2: cy.request POST https://<AUTH0_DOMAIN>/oauth/token with
  //         grant_type 'password', username, password, client_id, client_secret,
  //         scope 'openid profile email'. Use { log: false } (secrets!).
  // TODO 3: Decode the id_token payload to get the user claims.
  // TODO 4: Build the cache key `@@auth0spajs@@::<clientId>::<audience>::<scope>`
  //         and a cache value { body: {...}, expiresAt }.
  // TODO 5: cy.visit('/'), then set the item in window.localStorage.
  // Hint: the exact cache shape mirrors auth0-spa-js internals — inspect a real
  //       logged-in session's localStorage if it doesn't boot authenticated.
  void user
  void pass
})

// ─────────────────────────────────────────────────────────────────────────────
// Virtual WebAuthn authenticator — used by Exercise 5 (passkeys)
// Chrome DevTools Protocol lets us attach a FAKE authenticator so
// navigator.credentials.create/get resolve with no real hardware.
// Reach CDP via Cypress.automation('remote:debugger:protocol', { command, params }).
// Chrome-family browsers only.
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('addVirtualAuthenticator', () => {
  // TODO 1: Cypress.automation('remote:debugger:protocol', {
  //           command: 'WebAuthn.enable', params: { enableUI: false } })
  //         It returns a Promise — wrap with cy.wrap(...) to enter the queue.
  // TODO 2: .then(() => Cypress.automation('remote:debugger:protocol', {
  //           command: 'WebAuthn.addVirtualAuthenticator',
  //           params: { options: { protocol: 'ctap2', transport: 'internal',
  //             hasResidentKey: true, hasUserVerification: true,
  //             isUserVerified: true, automaticPresenceSimulation: true } } }))
  // TODO 3: .then(result => return result.authenticatorId) so callers can remove it.
})

Cypress.Commands.add('removeVirtualAuthenticator', (authenticatorId: string) => {
  // TODO: Cypress.automation('remote:debugger:protocol', {
  //   command: 'WebAuthn.removeVirtualAuthenticator', params: { authenticatorId } })
  void authenticatorId
})

export {}
