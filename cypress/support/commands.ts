/// <reference path="./index.d.ts" />
// Starting point (empty). Implement these during the passkeys exercise.
// Guided version: `guardrails` branch. Solution: `complete` branch.

Cypress.Commands.add('addVirtualAuthenticator', () => {
  return cy
      .wrap(
          Cypress.automation('remote:debugger:protocol', {
            command: 'WebAuthn.enable',
            params: { enableUI: false },
          }),
          { log: false },
      )
      .then(() =>
          Cypress.automation('remote:debugger:protocol', {
            command: 'WebAuthn.addVirtualAuthenticator',
            params: {
              options: {
                protocol: 'xx',
                transport: 'xx',
                hasResidentKey: 'xx',
                hasUserVerification: true,
                isUserVerified: 'xx',
                automaticPresenceSimulation: 'xx',
              },
            },
          }),
      )
      .then((result: { authenticatorId: string }) => {
        Cypress.log({ name: 'webauthn', message: `authenticator ${result.authenticatorId}` })
        return result.authenticatorId
      })
})

Cypress.Commands.add('removeVirtualAuthenticator', (authenticatorId: string) => {
  cy.wrap(
      Cypress.automation('remote:debugger:protocol', {
        command: 'WebAuthn.removeVirtualAuthenticator',
        params: { authenticatorId },
      }),
      { log: false },
  )
})


export {}
