<template>
  <q-page class="landing-page promotions-page">
    <main>
      <PageSectionRenderer />
    </main>
  </q-page>
</template>

<script setup lang="ts">
import PageSectionRenderer from '@/components/landing/page-section-renderer.vue';
import { usePublicPageSync } from '@/composables/use-public-page-sync';

usePublicPageSync('promotions');
</script>
