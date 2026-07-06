/**
 * Exercise 4 — Programmatic login + cy.session
 * --------------------------------------------
 * You should log in through the UI once (Exercise 1) to prove it works. For
 * every OTHER test, driving the UI is slow and flaky. Instead: get tokens over
 * the API and seed them, wrapped in cy.session() so it happens once and is
 * restored from cache afterwards.
 *
 * ⚠️ REQUIRES the Resource Owner Password Grant, which must be explicitly
 * enabled on a TEST-ONLY Auth0 app (Password grant type + a Default Directory
 * connection), plus CYPRESS_AUTH0_CLIENT_SECRET. Do this only in a test tenant.
 * If the client secret is absent, the spec is skipped.
 *
 * I could not verify this against a live tenant. The localStorage seed in
 * loginByApi() mirrors @auth0/auth0-spa-js v2 internals and is version-
 * sensitive — see the caveat in cypress/support/commands.ts. See the script.
 */
const hasRopg = Boolean(Cypress.env('AUTH0_CLIENT_SECRET'))

describe('Exercise 4 — Programmatic login', () => {
  before(function () {
    if (!hasRopg) this.skip()
  })

  it('boots the app already authenticated, without touching the UI', () => {
    cy.loginByApi()
    cy.visit('/profile')
    cy.get('[data-testid="profile"]').should('be.visible')
    cy.get('[data-testid="profile-email"]').should('contain', Cypress.env('AUTH0_USERNAME'))
  })

  it('restores the session instantly on a second test', () => {
    // No new token request — cy.session replays the cached localStorage.
    cy.loginByApi()
    cy.visit('/')
    cy.get('[data-testid="user-email"]').should('be.visible')
  })

  /**
   * Alternative (simpler, version-independent): if all you need is to call your
   * own API with a valid token — not to render the SPA as logged in — skip the
   * cache seeding entirely and use the raw access token in cy.request:
   *
   *   cy.request({ method: 'POST', url: `https://${domain}/oauth/token`, body: {...} })
   *     .its('body.access_token')
   *     .then((token) => cy.request({
   *       url: 'https://your-api/endpoint',
   *       headers: { Authorization: `Bearer ${token}` },
   *     }))
   *
   * This is the most robust programmatic path and does not depend on SDK
   * internals. Shown as a talking point in the script.
   */
})
