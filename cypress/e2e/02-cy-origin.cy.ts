/**
 * Exercise 2 — Cross-origin mechanics with cy.origin()
 * ----------------------------------------------------
 * Exercise 1 got us across the origin boundary. Here we dig into the three
 * things that trip people up, and harden the login into a reusable command.
 *
 *   (a) Passing data across the boundary: the cy.origin() callback runs in a
 *       fresh context. Outer variables are NOT in scope — you must pass them
 *       via { args }. This spec demonstrates the failure and the fix.
 *   (b) Logout also crosses origins (Auth0 clears its own session cookie).
 *   (c) experimentalModifyObstructiveThirdPartyCode (set in cypress.config.ts)
 *       is what lets Cypress run inside social/enterprise IdP pages. It is a
 *       no-op for the plain database login but is required the moment a social
 *       connection (Google, GitHub, …) is involved.
 *
 * ⚠️ Real-tenant exercise. See Exercise 1's caveats.
 */
describe('Exercise 2 — cy.origin cross-origin mechanics', () => {
  it('passes credentials into the origin callback via args', () => {
    const domain = Cypress.env('AUTH0_DOMAIN')
    const username = Cypress.env('AUTH0_USERNAME')
    const password = Cypress.env('AUTH0_PASSWORD')

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    // The { args } object is serialized and handed to the callback. Anything
    // you reference must arrive this way — a closure over `username` would be
    // `undefined` here and the test would fail with a confusing error.
    cy.origin(domain, { args: { username, password } }, ({ username, password }) => {
      cy.get('input[name="username"], input[name="email"]')
        .filter(':visible')
        .first()
        .type(username)
      cy.get('input[name="password"]').type(password, { log: false })
      cy.get('button[type="submit"]').filter(':visible').first().click()
    })

    cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('be.visible')
  })

  it('logs out, which clears both the app and the Auth0 session', () => {
    cy.loginViaAuth0Ui()
    cy.visit('/')
    cy.get('[data-testid="logout-button"]').click()

    // Auth0 logout redirects through its own origin before returning to us.
    cy.get('[data-testid="login-button"]', { timeout: 20000 }).should('be.visible')
    cy.get('[data-testid="anon-message"]').should('be.visible')
  })

  /**
   * Social login (Google/GitHub/…) is "the evolution of the standard": the same
   * cy.origin pattern, but you cross into a SECOND third-party origin nested in
   * the flow, and each provider has quirks (extra consent screens, bot checks).
   *
   * ⚠️ I did NOT write a runnable social-login test here on purpose. Automating
   * a real Google/GitHub login is brittle and often blocked by the provider's
   * bot detection, and it needs a provider test account + a configured social
   * connection. Doing it live in a 2h workshop is a reliability risk.
   * → See FACILITATOR-SCRIPT.md, Exercise 2, for how to demo/discuss this and
   *   the honest recommendation (prefer programmatic login for social too).
   */
  it.skip('logs in via a social connection (discussion only — see script)', () => {
    // Intentionally left unimplemented. Talking point, not a green test.
  })
})
