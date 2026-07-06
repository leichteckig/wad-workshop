/**
 * Exercise 5 — Passkeys / WebAuthn (the reliable technique)
 * ---------------------------------------------------------
 * The hard part of testing passkeys is that they need a real authenticator
 * (fingerprint, security key, phone). You cannot type a passkey. The solution
 * is a VIRTUAL AUTHENTICATOR provided by the Chrome DevTools Protocol: a fake
 * authenticator that auto-approves credential creation and assertions.
 *
 * This spec proves the technique end-to-end against a dependency-free, offline
 * WebAuthn page (public/webauthn-playground.html). It runs GREEN locally with
 * no tenant, no network, no hardware — just Chrome. Once you understand this,
 * the same virtual authenticator applies to a real passkey login (see
 * 05b-passkeys-auth0.cy.ts and the script).
 *
 * Requires a Chromium-family browser (Chrome/Edge/Electron). CDP WebAuthn is
 * not available in Firefox/WebKit.
 */
describe('Exercise 5 — Passkeys with a virtual authenticator', () => {
  let authenticatorId: string

  before(function () {
    if (Cypress.browser.family !== 'chromium') {
      // Honest skip: the virtual authenticator is a Chromium/CDP feature.
      this.skip()
    }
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
