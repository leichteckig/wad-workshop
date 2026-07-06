/**
 * Exercise 4 — Programmatic login + cy.session   [STARTER]
 * --------------------------------------------------------
 * Log in through the UI once (Exercise 1). Everywhere else, get tokens over the
 * API and seed them — wrapped in cy.session() so it runs once and is restored.
 *
 * Requires the Resource Owner Password Grant enabled on a TEST-ONLY Auth0 app
 * plus CYPRESS_AUTH0_CLIENT_SECRET. Skips otherwise. Full solution: `complete`.
 */
const hasRopg = Boolean(Cypress.env('AUTH0_CLIENT_SECRET'))

describe('Exercise 4 — Programmatic login', () => {
  before(function () {
    if (!hasRopg) this.skip()
  })

  it('boots the app already authenticated, without touching the UI', () => {
    // TODO: implement loginByApi in cypress/support/commands.ts (ROPG token →
    //       seed the auth0-spa-js localStorage cache), then call it here.
    cy.loginByApi()

    // GOAL:
    cy.visit('/profile')
    cy.get('[data-testid="profile"]').should('be.visible')
    cy.get('[data-testid="profile-email"]').should('contain', Cypress.env('AUTH0_USERNAME'))
  })

  it('restores the session instantly on a second test', () => {
    // GOAL: no new token request — cy.session replays the cached localStorage.
    cy.loginByApi()
    cy.visit('/')
    cy.get('[data-testid="user-email"]').should('be.visible')
  })
})
