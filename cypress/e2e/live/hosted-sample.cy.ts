// Exercise: First cy.origin test against the LIVE hosted sample   [STARTER]
// ---------------------------------------------------------------------------
// Target: https://auth0-vue-sample.netlify.app/ (tenant leichteckig.eu.auth0.com).
// No credentials needed for the first two tests: we assert the app loads and
// that clicking "Log in" hands off to the REAL Auth0 Universal Login on the
// auth0.com origin — a genuine cross-origin (cy.origin) assertion.
//
// Run with: npm run cy:run:live   (overrides baseUrl to the hosted app)
// Full solution: `complete` branch.

const AUTH0_DOMAIN = 'leichteckig.eu.auth0.com'

const username = Cypress.env('LIVE_USERNAME')
const password = Cypress.env('LIVE_PASSWORD')
const hasCredentials = Boolean(username && password)

describe('Live hosted sample — auth0-vue-sample.netlify.app', () => {
  // ✅ Worked example — no auth needed.
  it('loads the app → shows a "Log in" action and no logged-in state', () => {
    cy.visit('/')
    cy.contains(/log in/i).should('be.visible')
    cy.contains(/log out/i).should('not.exist')
  })

  it('clicking "Log in" → hands off to the real Auth0 Universal Login', () => {
    cy.visit('/')
    cy.contains(/log in/i).click()

    // STEP 1 — run this NOW. It FAILS on purpose: after the click the app is on
    // https://leichteckig.eu.auth0.com, a different origin, and Cypress won't run
    // commands there. Read the error — it names the origin and tells you to use
    // cy.origin(), even printing the exact snippet. That failure is the lesson.
    // (No credentials needed — the cross-origin error happens before any login.)
    cy.get('input[name="username"], input[name="email"]')
      .filter(':visible')
      .first()
      .should('be.visible')
    cy.get('input[name="password"]').should('exist')

    // STEP 2 — the fix: MOVE the two assertions above into a cy.origin() block:
    //   cy.origin(AUTH0_DOMAIN, () => { ...the two assertions... })
    void AUTH0_DOMAIN
  })

  it('completes a full login round-trip → shows the logged-in state', function () {
    if (!hasCredentials) {
      cy.log('Skipped: set CYPRESS_LIVE_USERNAME and CYPRESS_LIVE_PASSWORD to run.')
      this.skip()
    }

    cy.visit('/')
    cy.contains(/log in/i).click()

    // TODO: cy.origin(AUTH0_DOMAIN, { args: { username, password } }, ({ username, password }) => {
    //         type username/email, type password ({ log: false }), submit
    //       })
    void username
    void password

    // GOAL:
    cy.contains(/log out/i, { timeout: 20000 }).should('be.visible')
  })
})
