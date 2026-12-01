<template>
  <AppLoadingScreen v-if="isAdminRoute" />
  <router-view />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppLoadingScreen from '@/components/base/app-loading-screen.vue';

const route = useRoute();
// Skip blocking splash screen on public pages so Hero LCP paints immediately and scroll reveal starts at once.
const isAdminRoute = computed<boolean>(() => {
  if (route.path && route.path !== '/') {
    return route.path.startsWith('/admin');
  }
  return typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
});
</script>
