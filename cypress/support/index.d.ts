/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Attach a CDP virtual WebAuthn authenticator to the current browser so
       * navigator.credentials.create/get resolve without real hardware.
       * Chrome-family browsers only. Returns the authenticatorId.
       */
      addVirtualAuthenticator(): Chainable<string>

      /** Remove a previously added virtual authenticator. */
      removeVirtualAuthenticator(authenticatorId: string): Chainable<void>
    }
  }
}

export {}
