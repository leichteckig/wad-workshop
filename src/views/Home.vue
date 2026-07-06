<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'

const { isAuthenticated } = useAuth0()
</script>

<template>
  <section>
    <p v-if="!isAuthenticated" data-testid="anon-message">
      You are not logged in. None shall pass without authentication.
    </p>
    <p v-else data-testid="welcome-message">
      Welcome — you have passed. 🎉
    </p>
  </section>
</template>
