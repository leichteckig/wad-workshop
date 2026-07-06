/**
 * Exercise 1 — Standard login (username + password)
 * -------------------------------------------------
 * Goal: log in through the Auth0 Universal Login form and assert the app shows
 * the authenticated state. This is the first encounter with cy.origin(): the
 * login form lives on the Auth0 domain, a different origin than our app.
 *
 * ⚠️ Runs against a REAL Auth0 tenant. Requires .env with VITE_AUTH0_* and
 * CYPRESS_AUTH0_USERNAME / CYPRESS_AUTH0_PASSWORD. Selectors match the default
 * New Universal Login — verify against your tenant. See FACILITATOR-SCRIPT.md.
 */
describe('Exercise 1 — Standard login', () => {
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

    cy.origin(
      domain,
      { args: { username, password } },
      ({ username, password }) => {
        cy.get('input[name="username"], input[name="email"]')
          .filter(':visible')
          .first()
          .type(username)
        cy.get('input[name="password"]').type(password, { log: false })
        cy.get('button[type="submit"]').filter(':visible').first().click()
      },
    )

    // Back on the app: header shows the user, home shows the welcome message.
    cy.get('[data-testid="user-email"]', { timeout: 20000 })
      .should('be.visible')
      .and('contain', username)
    cy.get('[data-testid="welcome-message"]').should('be.visible')
  })

  it('reuses the cached session via the custom command', () => {
    // Second login is instant — cy.session restores it instead of re-driving UI.
    cy.loginViaAuth0Ui()
    cy.visit('/profile')
    cy.get('[data-testid="profile-email"]').should('contain', Cypress.env('AUTH0_USERNAME'))
  })
})
