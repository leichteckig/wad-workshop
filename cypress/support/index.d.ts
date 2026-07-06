/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Log in through the Auth0 Universal Login UI, crossing into the Auth0
       * origin with cy.origin(). Wrapped in cy.session() so the login only runs
       * once per (username) across the run.
       */
      loginViaAuth0Ui(username?: string, password?: string): Chainable<void>

      /**
       * Log in programmatically via the Resource Owner Password Grant and seed
       * the @auth0/auth0-spa-js cache in localStorage, so the SPA boots already
       * authenticated. Wrapped in cy.session().
       */
      loginByApi(username?: string, password?: string): Chainable<void>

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
