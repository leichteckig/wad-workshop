<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'

// This route is guarded by authGuard in the router, so reaching it at all
// means the user is authenticated. We render the claims for assertions.
const { user } = useAuth0()
</script>

<template>
  <section data-testid="profile">
    <h2>Profile</h2>
    <img v-if="user?.picture" :src="user.picture" alt="avatar" width="64" />
    <dl>
      <dt>Name</dt>
      <dd data-testid="profile-name">{{ user?.name }}</dd>
      <dt>Email</dt>
      <dd data-testid="profile-email">{{ user?.email }}</dd>
    </dl>
    <pre data-testid="profile-json">{{ JSON.stringify(user, null, 2) }}</pre>
  </section>
</template>
