// Checkpoint: both hands-on exercises SOLVED. Switch here if Hands-on 2 didn't
// work out. Run with: npm run cy:run:live  (passkeys: npm run test:passkeys)

const AUTH0_DOMAIN = 'leichteckig.eu.auth0.com'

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
})
