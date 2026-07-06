import { createApp } from 'vue'
import { createAuth0 } from '@auth0/auth0-vue'
import App from './App.vue'
import { router } from './router'
import './style.css'

const app = createApp(App)

app.use(router)

app.use(
  createAuth0({
    domain: import.meta.env.VITE_AUTH0_DOMAIN,
    clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
    authorizationParams: {
      redirect_uri: window.location.origin,
      // Only request an audience if one is configured, otherwise Auth0 issues
      // an opaque token and the /profile page just shows the ID-token claims.
      ...(import.meta.env.VITE_AUTH0_AUDIENCE
        ? { audience: import.meta.env.VITE_AUTH0_AUDIENCE }
        : {}),
    },
    // localStorage is easier to seed from Cypress in the programmatic-login
    // exercise. In production, prefer the default in-memory cache.
    cacheLocation: 'localstorage',
  }),
)

app.mount('#app')
