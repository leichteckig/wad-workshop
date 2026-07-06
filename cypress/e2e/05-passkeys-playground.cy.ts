/**
 * Exercise 5 — Passkeys / WebAuthn   [STARTER]
 * --------------------------------------------
 * You cannot type a passkey — it needs a real authenticator. The fix is a
 * VIRTUAL AUTHENTICATOR from the Chrome DevTools Protocol: a fake authenticator
 * that auto-approves credential creation and assertions.
 *
 * This runs against a dependency-free, offline page
 * (public/webauthn-playground.html) — no tenant, no network, no hardware.
 * Chromium-family browsers only. Full solution: `complete` branch.
 */
describe('Exercise 5 — Passkeys with a virtual authenticator', () => {
  let authenticatorId: string

  before(function () {
    if (Cypress.browser.family !== 'chromium') this.skip()
  })

  beforeEach(() => {
    // TODO: implement addVirtualAuthenticator in cypress/support/commands.ts,
    //       then attach one here and keep its id for cleanup.
    cy.addVirtualAuthenticator().then((id) => {
      authenticatorId = id
    })
  })

  afterEach(() => {
    if (authenticatorId) cy.removeVirtualAuthenticator(authenticatorId)
  })

  it('registers a passkey (navigator.credentials.create)', () => {
    cy.visit('/webauthn-playground.html')

    // TODO: click [data-testid="register"] to trigger navigator.credentials.create.
    //       With the virtual authenticator attached, it resolves with no prompt.

    // GOAL:
    cy.get('[data-testid="register-status"]').should('have.text', 'registered')
    cy.get('[data-testid="credential-id"]').invoke('text').should('have.length.greaterThan', 0)
  })

  it('registers and then authenticates with the passkey (navigator.credentials.get)', () => {
    cy.visit('/webauthn-playground.html')

    // TODO: click [data-testid="register"], wait for 'registered', then click
    //       [data-testid="authenticate"] to trigger navigator.credentials.get.

    // GOAL:
    cy.get('[data-testid="auth-status"]').should('have.text', 'authenticated')
  })
})
