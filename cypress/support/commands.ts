/// <reference path="./index.d.ts" />
// Checkpoint: Hands-on 2 SOLVED — the WebAuthn virtual authenticator commands.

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
            protocol: 'ctap2',
            transport: 'internal',
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            automaticPresenceSimulation: true,
          },
        },
      }),
    )
    .then((result: { authenticatorId: string }) => result.authenticatorId)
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
