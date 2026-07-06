import { defineConfig } from 'cypress'

// Cypress reads OS env vars prefixed with CYPRESS_ into Cypress.env().
// Load a local .env file (git-ignored) so `npm test` picks up secrets too.
// We parse it manually to avoid adding dotenv as a hard dependency for the app.
import { readFileSync } from 'node:fs'

function loadDotEnv(): Record<string, string> {
  try {
    const raw = readFileSync(new URL('.env', import.meta.url), 'utf8')
    const out: Record<string, string> = {}
    for (const line of raw.split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m && !line.trimStart().startsWith('#')) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
    return out
  } catch {
    return {}
  }
}

const dotenv = loadDotEnv()
const fromEnv = (key: string) =>
  process.env[`CYPRESS_${key}`] ?? dotenv[`CYPRESS_${key}`] ?? dotenv[`VITE_${key}`]

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    // Social/enterprise IdPs and some Auth0 screens ship code that Cypress would
    // otherwise refuse to run across origins. Needed for Exercise 2 (cy.origin).
    experimentalModifyObstructiveThirdPartyCode: true,
    // Passkeys/CDP virtual authenticator only works in Chromium-family browsers.
    // The passkey specs guard on this at runtime as well.
    setupNodeEvents(_on, config) {
      config.env = {
        ...config.env,
        AUTH0_DOMAIN: fromEnv('AUTH0_DOMAIN') ?? dotenv['VITE_AUTH0_DOMAIN'],
        AUTH0_CLIENT_ID: fromEnv('AUTH0_CLIENT_ID') ?? dotenv['VITE_AUTH0_CLIENT_ID'],
        AUTH0_AUDIENCE: fromEnv('AUTH0_AUDIENCE') ?? dotenv['VITE_AUTH0_AUDIENCE'] ?? '',
        AUTH0_CLIENT_SECRET: fromEnv('AUTH0_CLIENT_SECRET') ?? '',
        AUTH0_USERNAME: fromEnv('AUTH0_USERNAME') ?? '',
        AUTH0_PASSWORD: fromEnv('AUTH0_PASSWORD') ?? '',
        MAILOSAUR_API_KEY: fromEnv('MAILOSAUR_API_KEY') ?? '',
        MAILOSAUR_SERVER_ID: fromEnv('MAILOSAUR_SERVER_ID') ?? '',
      }
      return config
    },
  },
})
