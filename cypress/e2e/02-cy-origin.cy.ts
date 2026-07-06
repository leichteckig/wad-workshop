/**
 * Exercise 2 — Cross-origin mechanics with cy.origin()   [STARTER]
 * ----------------------------------------------------------------
 * Dig into the three things that trip people up:
 *   (a) passing data across the boundary via { args } (closures don't cross),
 *   (b) logout also crosses origins,
 *   (c) experimentalModifyObstructiveThirdPartyCode (set in cypress.config.ts)
 *       is what lets Cypress run inside social/enterprise IdP pages.
 *
 * Full solution: `complete` branch.
 */
describe('Exercise 2 — cy.origin cross-origin mechanics', () => {
  it('passes credentials into the origin callback via args', () => {
    const domain = Cypress.env('AUTH0_DOMAIN')
    const username = Cypress.env('AUTH0_USERNAME')
    const password = Cypress.env('AUTH0_PASSWORD')

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    // TODO: cy.origin(domain, { args: { username, password } }, ({ username, password }) => { ... })
    //       Try referencing `username` WITHOUT putting it in args first — see it
    //       become undefined. That's the lesson. Then fix it with { args }.
    void domain
    void username
    void password

    // GOAL:
    cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('be.visible')
  })

  it('logs out, which clears both the app and the Auth0 session', () => {
    cy.loginViaAuth0Ui()
    cy.visit('/')

    // TODO: click [data-testid="logout-button"]. Logout redirects THROUGH the
    //       Auth0 origin before returning — you do NOT need cy.origin here
    //       because you never interact with the Auth0 page, only pass through it.

    // GOAL: we are anonymous again.
    cy.get('[data-testid="login-button"]', { timeout: 20000 }).should('be.visible')
    cy.get('[data-testid="anon-message"]').should('be.visible')
  })

  /**
   * Social login (Google/GitHub/…) is the SAME cy.origin pattern, one origin
   * deeper — but you should NOT automate real providers (bot detection, ToS).
   * Discussion only; there is intentionally no runnable test here.
   */
  it.skip('logs in via a social connection (discussion only — see EXERCISES.md)', () => {})
})
