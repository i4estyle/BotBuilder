<template>
  <q-page class="landing-page resources-page">
    <main>
      <template v-for="item in visibleNavSections" :key="item.id">
        <SiteHeader v-if="item.id === 'header'" />
        <section v-else-if="item.id === 'resourcesHero'" style="position: relative">
          <PageHero
            :eyebrow="resourcesPageData.eyebrow"
            :title="resourcesPageData.title"
            :eyebrow-style="getStyleOverride('resourcesPage.eyebrow')"
            :title-style="getStyleOverride('resourcesPage.title')"
          >
            <p :style="getStyleOverride('resourcesPage.paragraph')">
              {{ resourcesPageData.paragraph }}
            </p>
          </PageHero>
          <AdminSectionBlockLayer section-id="resourcesHero" />
        </section>
        <section v-else-if="item.id === 'resourcesList'" class="section">
          <div class="resource-grid">
            <RouterLink
              v-for="article in seoArticles"
              :key="article.slug"
              :to="article.path"
              class="resource-card resource-card--link"
            >
              <q-icon :name="article.icon" />
              <span class="resource-card__meta">
                {{ article.category }} • {{ article.readingMinutes }} นาที
              </span>
              <h2>{{ article.title }}</h2>
              <p>{{ article.summary }}</p>
              <span class="resource-card__cta">อ่านบทความเต็ม →</span>
            </RouterLink>
          </div>
          <AdminSectionBlockLayer section-id="resourcesList" />
        </section>
        <CustomSection
          v-else-if="item.isCustomPage && getCustomBlock(item.id)"
          :id="item.id"
          :block="getCustomBlock(item.id)!"
          data-reveal
        >
          <AdminSectionBlockLayer :section-id="item.id" />
        </CustomSection>
        <SiteFooter v-else-if="item.id === 'footer'" />
      </template>
    </main>
  </q-page>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue';
import { RouterLink } from 'vue-router';
import PageHero from '@/components/landing/PageHero.vue';
import SiteFooter from '@/components/landing/SiteFooter.vue';
import SiteHeader from '@/components/landing/SiteHeader.vue';
import CustomSection from '@/components/landing/CustomSection.vue';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import articlesData from '@/data/seo-articles.json';
import type { SeoArticle } from '@/data/seo-types';

const seoArticles: SeoArticle[] = articlesData;

const {
  resourcesPage: resourcesPageData,
  customBlocks,
  visibleNavSections,
  editorLocale,
  fetchPageData,
  getStyleOverride,
} = useWebsiteEditor();

function getCustomBlock(id: string) {
  return customBlocks.find((b) => b.id === id);
}

let liveSyncChannel: BroadcastChannel | null = null;

onMounted(async () => {
  await fetchPageData('resources', editorLocale.value);

  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    liveSyncChannel = new BroadcastChannel('botbuilder-live-sync');
    liveSyncChannel.onmessage = async (ev) => {
      if (ev.data?.type === 'content-saved') {
        await fetchPageData('resources', editorLocale.value);
      }
    };
  }
});

watch(editorLocale, async (newLoc) => {
  await fetchPageData('resources', newLoc);
});

onBeforeUnmount(() => {
  liveSyncChannel?.close();
});
</script>
