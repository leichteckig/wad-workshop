/// <reference path="./index.d.ts" />
//
// ┌───────────────────────────────────────────────────────────────────────────┐
// │ STARTER SCAFFOLD — you implement the TODOs during the workshop.             │
// │ The full, working solution lives on the `complete` branch.                  │
// └───────────────────────────────────────────────────────────────────────────┘

// ─────────────────────────────────────────────────────────────────────────────
// Virtual WebAuthn authenticator — used by the passkeys exercise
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
