/**
 * Exercise 3 — Passwordless (email OTP)   [STARTER]
 * -------------------------------------------------
 * The user enters an email, Auth0 sends a one-time code, and the test must READ
 * THE EMAIL to continue. The interesting part is getting the code out of a real
 * inbox — here via Mailosaur.
 *
 * Requires an Auth0 Email passwordless connection + a Mailosaur account
 * (CYPRESS_MAILOSAUR_API_KEY / CYPRESS_MAILOSAUR_SERVER_ID). Skips otherwise.
 * Full solution: `complete` branch.
 */
const serverId = Cypress.env('MAILOSAUR_SERVER_ID')
const hasMailosaur = Boolean(Cypress.env('MAILOSAUR_API_KEY') && serverId)

describe('Exercise 3 — Passwordless email login', () => {
  before(function () {
    if (!hasMailosaur) this.skip()
  })

  it('logs in with a one-time code delivered by email', () => {
    const domain = Cypress.env('AUTH0_DOMAIN')
    const email = `passwordless@${serverId}.mailosaur.net`

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    // TODO 1: On Auth0, type the email into the identifier field and submit to
    //         request the code. (cy.origin(domain, { args: { email } }, ...))
    // TODO 2: Read the message: cy.mailosaurGetMessage(serverId, { sentTo: email })
    //         then extract a 6-digit code from message.html.body with a regex.
    // TODO 3: Back on Auth0, type the code into input[name="code"] and submit.
    void domain
    void email

    // GOAL:
    cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('be.visible')
  })
})
