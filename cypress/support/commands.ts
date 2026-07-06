/// <reference path="./index.d.ts" />

// ─────────────────────────────────────────────────────────────────────────────
// loginViaAuth0Ui — Exercise 1 & 2
// Drives the real Auth0 Universal Login form. Because Auth0 lives on a different
// origin than our app, every interaction with the login form must happen inside
// cy.origin(). Values are passed in via the { args } option — closures do NOT
// capture outer scope across the origin boundary.
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('loginViaAuth0Ui', (username?: string, password?: string) => {
  const user = username ?? Cypress.env('AUTH0_USERNAME')
  const pass = password ?? Cypress.env('AUTH0_PASSWORD')
  const domain: string = Cypress.env('AUTH0_DOMAIN')

  cy.session(
    ['auth0-ui', user],
    () => {
      cy.visit('/')
      cy.get('[data-testid="login-button"]').click()

      // We are now on https://<tenant>.auth0.com — a different origin.
      cy.origin(
        domain,
        { args: { user, pass } },
        ({ user, pass }) => {
          // NOTE: The Universal Login markup depends on your tenant's template
          // (New Universal Login vs Classic) and enabled connections. These
          // selectors match the default New Universal Login. Verify on YOUR
          // tenant and adjust if needed.
          cy.get('input[name="username"], input[name="email"]')
            .filter(':visible')
            .first()
            .type(user)
          cy.get('input[name="password"]').type(pass, { log: false })
          cy.get('button[type="submit"][name="action"], button[type="submit"]')
            .filter(':visible')
            .first()
            .click()
        },
      )

      // Back on our app after the callback round-trip.
      cy.get('[data-testid="user-email"]', { timeout: 20000 }).should('exist')
    },
    {
      validate() {
        // Cheap check that the cached session is still good.
        cy.visit('/')
        cy.get('[data-testid="user-email"]').should('exist')
      },
    },
  )
})

// ─────────────────────────────────────────────────────────────────────────────
// loginByApi — Exercise 4
// Skips the UI entirely: fetch tokens via the Resource Owner Password Grant,
// then seed the auth0-spa-js cache so the SPA boots authenticated.
//
// ⚠️ HONEST CAVEAT: the localStorage cache shape below mirrors
// @auth0/auth0-spa-js v2 internals. It is version-sensitive. If Auth0 bumps the
// SDK and changes the cache format, this seed must be updated. If you only need
// an access token to hit your API in cy.request, prefer that simpler path and
// skip the cache seeding (see FACILITATOR-SCRIPT.md, Exercise 4).
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('loginByApi', (username?: string, password?: string) => {
  const user = username ?? Cypress.env('AUTH0_USERNAME')
  const pass = password ?? Cypress.env('AUTH0_PASSWORD')
  const domain: string = Cypress.env('AUTH0_DOMAIN')
  const clientId: string = Cypress.env('AUTH0_CLIENT_ID')
  const clientSecret: string = Cypress.env('AUTH0_CLIENT_SECRET')
  const audience: string = Cypress.env('AUTH0_AUDIENCE') || 'default'
  const scope = 'openid profile email'

  cy.session(
    ['auth0-api', user],
    () => {
      cy.request({
        method: 'POST',
        url: `https://${domain}/oauth/token`,
        // log: false keeps the password and client_secret out of the Cypress
        // Command Log (and any CI screenshots/console dumps of it).
        log: false,
        body: {
          grant_type: 'password',
          username: user,
          password: pass,
          audience: Cypress.env('AUTH0_AUDIENCE') || undefined,
          scope,
          client_id: clientId,
          client_secret: clientSecret,
        },
      }).then(({ body }) => {
        const { access_token, id_token, expires_in, token_type } = body
        const claims = JSON.parse(
          decodeURIComponent(
            escape(window.atob(id_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))),
          ),
        )

        const cacheKey = `@@auth0spajs@@::${clientId}::${audience}::${scope}`
        const cacheValue = {
          body: {
            client_id: clientId,
            access_token,
            id_token,
            scope,
            expires_in,
            token_type: token_type || 'Bearer',
            audience,
            oauthTokenScope: scope,
            decodedToken: {
              claims: { ...claims, __raw: id_token },
              user: claims,
            },
          },
          expiresAt: Math.floor(Date.now() / 1000) + expires_in,
        }

        // Establish the app origin, then seed the cache the SDK reads on boot.
        // getTokenSilently reconstructs THIS exact key and reads it directly, so
        // seeding the single entry is normally enough.
        //
        // ⚠️ VERIFY ON YOUR TENANT: newer @auth0/auth0-spa-js versions may also
        // keep a key "manifest" entry and refuse to use a cache whose key isn't
        // listed there. If the app doesn't boot authenticated, log in for real
        // once, inspect ALL `@@auth0spajs@@*` keys in localStorage, and
        // replicate every one of them here. (I could not verify this against a
        // live tenant, so I deliberately do NOT guess the manifest key format.)
        cy.visit('/')
        cy.window({ log: false }).then((win) => {
          win.localStorage.setItem(cacheKey, JSON.stringify(cacheValue))
        })
      })
    },
    {
      validate() {
        cy.visit('/profile')
        cy.get('[data-testid="profile"]', { timeout: 15000 }).should('be.visible')
      },
    },
  )
})

// ─────────────────────────────────────────────────────────────────────────────
// Virtual WebAuthn authenticator — Exercise 5
// Uses the Chrome DevTools Protocol WebAuthn domain through Cypress's
// remote:debugger:protocol automation. Chrome-family browsers only.
// ─────────────────────────────────────────────────────────────────────────────
Cypress.Commands.add('addVirtualAuthenticator', () => {
  return cy
    .wrap(
      Cypress.automation('remote:debugger:protocol', {
        command: 'WebAuthn.enable',
        params: { enableUI: false },
      }),
      { log: false },
    )
    .then(() =>
      Cypress.automation('remote:debugger:protocol', {
        command: 'WebAuthn.addVirtualAuthenticator',
        params: {
          options: {
            protocol: 'ctap2',
            transport: 'internal',
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            automaticPresenceSimulation: true,
          },
        },
      }),
    )
    .then((result: { authenticatorId: string }) => {
      Cypress.log({ name: 'webauthn', message: `authenticator ${result.authenticatorId}` })
      return result.authenticatorId
    })
})

Cypress.Commands.add('removeVirtualAuthenticator', (authenticatorId: string) => {
  cy.wrap(
    Cypress.automation('remote:debugger:protocol', {
      command: 'WebAuthn.removeVirtualAuthenticator',
      params: { authenticatorId },
    }),
    { log: false },
  )
})

export {}
