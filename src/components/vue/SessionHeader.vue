<script setup lang="ts">
import { useAuthentication } from '@/stores/vue/useAuthentication';

const props = defineProps<{ signedIn: boolean }>();
const authentication = useAuthentication();
const toggleSession = () => {
  if (props.signedIn) authentication.endDemoSession();
  else authentication.startDemoSession();
  window.location.reload();
};
</script>

<template>
  <header class="shell-header">
    <a href="/sample-one">SSR Microfrontend Architecture</a>
    <nav aria-label="Sample routes">
      <a href="/sample-one">React sample</a>
      <a href="/sample-two">Vue sample</a>
    </nav>
    <span>{{ signedIn ? 'Demo session active' : 'Anonymous visitor' }}</span>
    <button type="button" @click="toggleSession">
      {{ signedIn ? 'End demo session' : 'Start demo session' }}
    </button>
  </header>
</template>
