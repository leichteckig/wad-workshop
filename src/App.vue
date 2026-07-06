<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'
import { RouterLink, RouterView } from 'vue-router'

const { loginWithRedirect, logout, isAuthenticated, isLoading, user } = useAuth0()

function login() {
  loginWithRedirect()
}

function doLogout() {
  logout({ logoutParams: { returnTo: window.location.origin } })
}
</script>

<template>
  <header>
    <h1>🛡️ You Shall Not Pass</h1>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/profile">Profile</RouterLink>
    </nav>
    <div class="auth-actions">
      <span v-if="isLoading" data-testid="auth-loading">Loading…</span>
      <template v-else>
        <button
          v-if="!isAuthenticated"
          data-testid="login-button"
          @click="login"
        >
          Log in
        </button>
        <template v-else>
          <span data-testid="user-email">{{ user?.email }}</span>
          <button data-testid="logout-button" @click="doLogout">Log out</button>
        </template>
      </template>
    </div>
  </header>

  <main>
    <RouterView />
  </main>
</template>
