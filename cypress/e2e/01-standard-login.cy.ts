/**
 * Exercise 1 — Standard login (username + password)   [STARTER]
 * -------------------------------------------------------------
 * Log in through Auth0's Universal Login form and assert the app shows the
 * authenticated state. First encounter with cy.origin(): the form lives on the
 * Auth0 domain, a different origin than our app.
 *
 * The first test is given as a worked example. Implement the TODOs in the rest.
 * Full solution: `complete` branch. Needs .env (see README).
 */
describe('Exercise 1 — Standard login', () => {
  // ✅ Worked example — a plain, same-origin test to anchor the pattern.
  it('shows the anonymous state before login', () => {
    cy.visit('/')
    cy.get('[data-testid="anon-message"]').should('be.visible')
    cy.get('[data-testid="login-button"]').should('be.visible')
  })

  it('logs in via the Auth0 Universal Login form', () => {
    const username = Cypress.env('AUTH0_USERNAME')
    const password = Cypress.env('AUTH0_PASSWORD')
    const domain = Cypress.env('AUTH0_DOMAIN')

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    // STEP 1 — run the spec NOW, as-is. It will FAIL, and that failure IS the
    // lesson: after the click we are on the Auth0 origin, and Cypress refuses to
    // run commands against a different origin. Read the error — it names the
    // origin and literally tells you to use cy.origin(), snippet included.
    // (Keep the default timeout so it fails fast; don't add a long { timeout }.)
    cy.get('input[name="username"], input[name="email"]').type(username)
    cy.get('input[name="password"]').type(password, { log: false })
    cy.get('button[type="submit"]').click()

    // STEP 2 — the fix: MOVE the three lines above into a cy.origin() block. The
    // callback runs in an isolated context, so pass data via { args }:
    //   cy.origin(domain, { args: { username, password } }, ({ username, password }) => {
    //     ...the three form lines...
    //   })
    void domain

    // GOAL (make it green): back on our app, the header shows the user and the
    // home page shows the welcome message.
    cy.get('[data-testid="user-email"]', { timeout: 20000 })
      .should('be.visible')
      .and('contain', username)
    cy.get('[data-testid="welcome-message"]').should('be.visible')
  })

  it('reuses the cached session via the custom command', () => {
    // TODO: implement loginViaAuth0Ui in cypress/support/commands.ts, then this
    //       second login should be instant (restored by cy.session).
    cy.loginViaAuth0Ui()
    cy.visit('/profile')
    cy.get('[data-testid="profile-email"]').should('contain', Cypress.env('AUTH0_USERNAME'))
  })
})
