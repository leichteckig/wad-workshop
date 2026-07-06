/**
 * Exercise 5b — Passkeys against real Auth0 (REFERENCE, discussion)   [STARTER]
 * ----------------------------------------------------------------------------
 * Once Exercise 5 works, the SAME virtual authenticator plugs into a real Auth0
 * passkey login. This is left as a `.skip`-ed reference to adapt on your own
 * tenant — it needs Passkeys enabled + an enrolled user, and Auth0's passkey
 * markup is not stable enough to hard-code blindly.
 *
 * Full reference: `complete` branch. Discussion topic, not a graded exercise.
 */
describe('Exercise 5b — Passkeys against Auth0 (reference)', () => {
  it.skip('[reference — adapt on your tenant] passkey login via Auth0 → authenticated', () => {
    // See the `complete` branch for a starting-point body. Attach the virtual
    // authenticator BEFORE navigating to Auth0 so it is present when Auth0 calls
    // navigator.credentials.get on its own origin.
  })
})
