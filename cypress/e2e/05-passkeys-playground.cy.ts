// Passkeys / WebAuthn — starting point (empty). Task list + hints: EXERCISES.md.
// Guided version with in-file steps: `guardrails` branch. Solution: `complete`.
// Run with: npm run test:passkeys  (Chromium only)

describe('Passkeys with a virtual authenticator', () => {
  it('registers a passkey (navigator.credentials.create)', () => {
    cy.visit('/webauthn-playground.html')
  })

  it('registers and then authenticates with the passkey (navigator.credentials.get)', () => {
    cy.visit('/webauthn-playground.html')
  })
})
