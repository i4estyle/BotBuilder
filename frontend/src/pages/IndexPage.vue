<template>
  <q-page class="landing-page">
    <main ref="pageRoot">
      <PageSectionRenderer
        @open-quiz="quizOpen = true"
        @request-assessment="scrollToDiscoveryClass"
      />
    </main>
    <QuizPanel v-model="quizOpen" />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PageSectionRenderer from '@/components/landing/page-section-renderer.vue';
import QuizPanel from '@/components/landing/QuizPanel.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { useSectionReveal } from '@/composables/use-section-reveal';
import { usePublicPageSync } from '@/composables/use-public-page-sync';

const { navSections } = useWebsiteEditor();
const pageRoot = ref<HTMLElement | null>(null);
const quizOpen = ref(false);

useSectionReveal(pageRoot, () => navSections.map((section) => section.id));
usePublicPageSync('home');

function scrollToDiscoveryClass(): void {
  document
    .getElementById('discovery-class')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>
