/**
 * Exercise 3 — Passwordless (email OTP / magic link)
 * --------------------------------------------------
 * The user enters an email, Auth0 sends a one-time code (or magic link), and
 * the test must READ THE EMAIL to continue. The interesting part is not the
 * form — it is getting the code out of a real inbox.
 *
 * We use Mailosaur: a real, API-addressable mailbox. Auth0's passwordless email
 * connection is pointed at a Mailosaur inbox address, and the test fetches the
 * message and extracts the code.
 *
 * ⚠️ REQUIRES:
 *   - An Auth0 "Email" passwordless connection enabled for the app, sending a
 *     numeric one-time code (not the magic link — see the note below).
 *   - A Mailosaur account + server. Set CYPRESS_MAILOSAUR_API_KEY and
 *     CYPRESS_MAILOSAUR_SERVER_ID in .env.
 * If those are absent the spec is skipped rather than failing.
 *
 * I could not verify this against a live tenant/Mailosaur during preparation.
 * The Auth0 email TEMPLATE controls the code's format and where it sits in the
 * message — the regex below assumes a 6-digit code. Verify on your tenant.
 * See FACILITATOR-SCRIPT.md.
 */
const serverId = Cypress.env('MAILOSAUR_SERVER_ID')
const hasMailosaur = Boolean(Cypress.env('MAILOSAUR_API_KEY') && serverId)

describe('Exercise 3 — Passwordless email login', () => {
  before(function () {
    if (!hasMailosaur) {
      // Honest skip: no mailbox configured, so there is nothing real to test.
      this.skip()
    }
  })

  it('logs in with a one-time code delivered by email', () => {
    const domain = Cypress.env('AUTH0_DOMAIN')
    // Any address @<serverId>.mailosaur.net is captured by the Mailosaur server.
    const email = `passwordless@${serverId}.mailosaur.net`

    cy.visit('/')
    cy.get('[data-testid="login-button"]').click()

    // Step 1: on Auth0, choose email + request the code.
    cy.origin(domain, { args: { email } }, ({ email }) => {
      cy.get('input[name="username"], input[name="email"]')
        .filter(':visible')
        .first()
        .type(email)
      cy.get('button[type="submit"]').filter(':visible').first().click()
    })

    // Step 2: read the code from the inbox (Mailosaur waits for the message).
    cy.mailosaurGetMessage(serverId, { sentTo: email }).then((message) => {
      const body = message.html?.body ?? message.text?.body ?? ''
      const match = body.match(/\b(\d{6})\b/)
      expect(match, 'a 6-digit code in the email').to.not.be.null
      const code = match![1]

      // Step 3: back on Auth0, submit the code.
      cy.origin(domain, { args: { code } }, ({ code }) => {
        // Target the OTP field by its stable `name` attribute only. A previous
        // `input[type="text"]` fallback was removed: on tenants that render a
        // segmented one-box-per-digit OTP control, `.first()` would have typed
        // all six digits into the first box. Verify the name on your tenant.
        cy.get('input[name="code"]').type(code)
        cy.get('button[type="submit"]').filter(':visible').first().click()
      })
    })

    cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('be.visible')
  })

  /**
   * MAGIC LINK variant: instead of a code, the email contains a link. You would
   * pull the URL out of message.html.links and cy.visit() it. I left this as a
   * note rather than a second green test because whether your tenant sends a
   * code or a link is a template choice — pick one. See the script for the
   * magic-link snippet.
   */
})
