// Checkpoint: Hands-on 2 SOLVED — passkeys via a CDP virtual authenticator.
// Run with: npm run test:passkeys  (Chromium only)

describe('Passkeys with a virtual authenticator', () => {
  let authenticatorId: string

  before(function () {
    if (Cypress.browser.family !== 'chromium') this.skip()
  })

  beforeEach(() => {
    cy.addVirtualAuthenticator().then((id) => {
      authenticatorId = id
    })
  })

  afterEach(() => {
    if (authenticatorId) cy.removeVirtualAuthenticator(authenticatorId)
  })

  it('registers a passkey (navigator.credentials.create)', () => {
    cy.visit('/webauthn-playground.html')
    cy.get('[data-testid="register"]').click()
    cy.get('[data-testid="register-status"]').should('have.text', 'registered')
    cy.get('[data-testid="credential-id"]').invoke('text').should('have.length.greaterThan', 0)
  })

  it('registers and then authenticates with the passkey (navigator.credentials.get)', () => {
    cy.visit('/webauthn-playground.html')

    cy.get('[data-testid="register"]').click()
    cy.get('[data-testid="register-status"]').should('have.text', 'registered')

    cy.get('[data-testid="authenticate"]').click()
    cy.get('[data-testid="auth-status"]').should('have.text', 'authenticated')
  })
})
