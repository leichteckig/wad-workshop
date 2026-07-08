// Checkpoint: Hands-on 1 SOLVED. If Hands-on 1 didn't work out, switch here and
// continue with Hands-on 2 (the passkeys spec is still empty on this branch).
// Run with: npm run cy:run:live

const AUTH0_DOMAIN = 'leichteckig.eu.auth0.com'
const username = Cypress.env('LIVE_USERNAME')
const password = Cypress.env('LIVE_PASSWORD')
const hasCredentials = Boolean(username && password)

describe('Live hosted sample — auth0-vue-sample.netlify.app', () => {
  it('loads the app and shows a "Log in" action', () => {
    cy.visit('/')
    cy.contains(/log in/i).should('be.visible')
    cy.contains(/log out/i).should('not.exist')
  })

  it('clicking "Log in" hands off to the Auth0 Universal Login', () => {
    cy.visit('/')
    cy.contains(/log in/i).click()

    // The form lives on a different origin — wrap interactions in cy.origin().
    cy.origin(AUTH0_DOMAIN, () => {
      cy.get('input[name="username"], input[name="email"]', { timeout: 20000 })
        .filter(':visible')
        .first()
        .should('be.visible')
      cy.get('input[name="password"]').should('exist')
    })
  })

  it('completes a full login round-trip', function () {
    if (!hasCredentials) {
      cy.log('Skipped: set CYPRESS_LIVE_USERNAME and CYPRESS_LIVE_PASSWORD to run.')
      this.skip()
    }

    cy.visit('/')
    cy.contains(/log in/i).click()

    // Data must cross the origin boundary via { args } — closures don't.
    cy.origin(AUTH0_DOMAIN, { args: { username, password } }, ({ username, password }) => {
      cy.get('input[name="username"], input[name="email"]').filter(':visible').first().type(username)
      cy.get('input[name="password"]').type(password, { log: false })
      cy.get('button[type="submit"]').filter(':visible').first().click()
    })

    cy.contains(/log out/i, { timeout: 20000 }).should('be.visible')
  })
})
