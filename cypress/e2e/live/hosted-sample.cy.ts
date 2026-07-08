// Exercise: First cy.origin test against the LIVE hosted sample   [STARTER]
// ---------------------------------------------------------------------------
// Target: https://auth0-vue-sample.netlify.app/ (tenant leichteckig.eu.auth0.com).
// No credentials needed: we assert the app loads and that clicking "Log in"
// hands off to the REAL Auth0 Universal Login on the auth0.com origin — a
// genuine cross-origin (cy.origin) assertion.
//
// Run with: npm run cy:run:live   (overrides baseUrl to the hosted app)
// Full solution: `complete` branch.

const AUTH0_DOMAIN = 'leichteckig.eu.auth0.com'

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
})
