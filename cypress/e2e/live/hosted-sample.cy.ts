// Generated with the Cypress Author skill — 2026-07-06.
//
// Live smoke/E2E against the PUBLIC hosted Auth0 Vue sample:
//   https://auth0-vue-sample.netlify.app/
//
// This app points at the tenant `leichteckig.eu.auth0.com` (discovered from the
// app's shipped bundle). We do NOT own credentials for it here, so this spec is
// split into two honest tiers:
//
//   TIER 1 — no credentials required (always runs):
//     • the app loads and offers a "Log in" action
//     • clicking "Log in" hands off to the REAL Auth0 Universal Login on the
//       auth0.com origin — a genuine cross-origin (cy.origin) assertion.
//
//   TIER 2 — full login round-trip (only runs if you provide credentials):
//     set CYPRESS_AUTH0_USERNAME and CYPRESS_AUTH0_PASSWORD for a user that exists
//     in the leichteckig tenant. Without them, the test skips itself (never a
//     fake green).
//
// Run with the live baseUrl:
//   npm run cy:run:live
//
// ⚠️ This talks to a third party you do not control. The sample's markup or its
// Auth0 tenant/login template can change and break selectors. That is expected
// for a live target and is itself a teaching point (prefer owned environments).

const AUTH0_DOMAIN = 'leichteckig.eu.auth0.com'

const username = Cypress.env('AUTH0_USERNAME')
const password = Cypress.env('AUTH0_PASSWORD')
const hasCredentials = Boolean(username && password)

describe('Live hosted sample — auth0-vue-sample.netlify.app', () => {
  it('loads the app → shows a "Log in" action and no logged-in state', () => {
    cy.visit('/')
    cy.contains(/log in/i).should('be.visible')
    cy.contains(/log out/i).should('not.exist')
  })

  it('clicking "Log in" → hands off to the real Auth0 Universal Login', () => {
    cy.visit('/')
    cy.contains(/log in/i).click()

    // We are now on https://leichteckig.eu.auth0.com — a different origin.
    // Assert the real login form rendered. No credentials needed for this.
    cy.origin(AUTH0_DOMAIN, () => {
      cy.get('input[name="username"], input[name="email"]', { timeout: 20000 })
        .filter(':visible')
        .first()
        .should('be.visible')
      cy.get('input[name="password"]').should('exist')
    })
  })

  it('completes a full login round-trip → shows the logged-in state', function () {
    if (!hasCredentials) {
      // Honest skip: no credentials for the leichteckig tenant were provided.
      cy.log('Skipped: set CYPRESS_AUTH0_USERNAME and CYPRESS_AUTH0_PASSWORD to run.')
      this.skip()
    }

    cy.visit('/')
    cy.contains(/log in/i).click()

    cy.origin(AUTH0_DOMAIN, { args: { username, password } }, ({ username, password }) => {
      cy.get('input[name="username"], input[name="email"]')
        .filter(':visible')
        .first()
        .type(username)
      cy.get('input[name="password"]').type(password, { log: false })
      cy.get('button[type="submit"]').filter(':visible').first().click()
    })

    // Back on the sample app: the logged-out "Log in" is replaced by "Log out".
    cy.contains(/log out/i, { timeout: 20000 }).should('be.visible')
  })
})
