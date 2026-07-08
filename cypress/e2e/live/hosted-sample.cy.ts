// Live hosted sample — auth0-vue-sample.netlify.app
// The first test is a complete WORKED EXAMPLE (your starting point).
// You build the other two — task list + hints: EXERCISES.md.
// Guided version with in-file steps: `guardrails` branch. Solution: `complete`.
// Run with: npm run cy:run:live

describe('Live hosted sample — auth0-vue-sample.netlify.app', () => {
  // ✅ Worked example — no cy.origin, no credentials. Use it as your template.
  it('loads the app → shows a "Log in" action and no logged-in state', () => {
    cy.visit('/')
    cy.contains(/log in/i).should('be.visible')
    cy.contains(/log out/i).should('not.exist')
  })

  it('clicking "Log in" → hands off to the real Auth0 Universal Login', () => {})

  it('completes a full login round-trip → shows the logged-in state', () => {})
})
