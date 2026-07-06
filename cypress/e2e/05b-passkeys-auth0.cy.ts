/**
 * Exercise 5b — Passkeys against real Auth0 (REFERENCE, flagged)
 * --------------------------------------------------------------
 * This shows how the virtual authenticator from Exercise 5 plugs into a real
 * Auth0 passkey flow. It is deliberately `.skip()`-ed and left as a reference,
 * NOT a guaranteed-green test, for honest reasons:
 *
 *   1. It needs Passkeys enabled on your tenant (Authentication > Database >
 *      Passkeys, or the passwordless passkey connection) AND a user who has
 *      already enrolled a passkey — or the flow starts with enrollment.
 *   2. The virtual authenticator must be attached BEFORE navigating to Auth0,
 *      and the credential must survive the cross-origin redirect. Whether
 *      Auth0's Universal Login triggers navigator.credentials.get in a way the
 *      virtual authenticator satisfies depends on tenant config and can be
 *      flaky. I could not verify this against a live tenant.
 *   3. Auth0's passkey UI/markup is not stable enough to hard-code selectors
 *      blindly.
 *
 * Treat the body below as a STARTING POINT to adapt on your tenant. See
 * FACILITATOR-SCRIPT.md, Exercise 5, for how to present this honestly.
 */
describe('Exercise 5b — Passkeys against Auth0 (reference)', () => {
  it.skip('[reference — adapt selectors on your tenant] passkey login via Auth0 Universal Login → authenticated', () => {
    const domain = Cypress.env('AUTH0_DOMAIN')

    // Attach the virtual authenticator up front so it is present when Auth0
    // calls navigator.credentials.get on its own origin.
    cy.addVirtualAuthenticator()

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    cy.origin(domain, () => {
      // ⚠️ Selectors below are placeholders — inspect your tenant's passkey
      // screen and replace them. On many tenants the passkey prompt fires
      // automatically once the email/identifier is known.
      cy.get('input[name="username"], input[name="email"]')
        .filter(':visible')
        .first()
        .type('passkey-user@example.com')
      // e.g. a "Continue with a passkey" button, then the browser ceremony
      // resolves via the virtual authenticator with no further interaction.
      cy.contains('button', /passkey/i).click()
    })

    cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('be.visible')
  })
})
