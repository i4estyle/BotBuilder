<template>
  <section
    :id="editable ? 'preview-section-hero' : 'about'"
    class="hero"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'hero')"
  >
    <div class="hero__copy" :data-reveal="editable ? undefined : ''">
      <h1
        class="hero__kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'hero.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('hero.kicker')"
        @blur="editable && onTextChange($event, (val) => (heroData.kicker = val))"
      >
        {{ heroData.kicker }}
      </h1>
      <div class="hero__slogan">
        <span
          :data-style-key="editable ? 'hero.titleHighlight' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('hero.titleHighlight')"
          @blur="editable && onTextChange($event, (val) => (heroData.titleHighlight = val))"
          >{{ heroData.titleHighlight }}</span
        ><span
          :data-style-key="editable ? 'hero.titleRest' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('hero.titleRest')"
          @blur="editable && onTextChange($event, (val) => (heroData.titleRest = val))"
          >{{ heroData.titleRest }}</span
        >
      </div>
      <p
        :data-style-key="editable ? 'hero.paragraph' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('hero.paragraph')"
        @blur="editable && onTextChange($event, (val) => (heroData.paragraph = val))"
      >
        {{ heroData.paragraph }}
      </p>
      <div class="hero__actions">
        <AppButton
          :href="editable ? undefined : 'https://line.me/R/ti/p/@botbuilderthailand'"
          class="app-button--stacked"
        >
          <span
            :data-style-key="editable ? 'hero.ctaLabel' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('hero.ctaLabel')"
            @blur="editable && onTextChange($event, (val) => (heroData.ctaLabel = val))"
            >{{ heroData.ctaLabel }}</span
          ><span
            :data-style-key="editable ? 'hero.ctaBangsaen' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('hero.ctaBangsaen')"
            @blur="editable && onTextChange($event, (val) => (heroData.ctaBangsaen = val))"
            >{{ heroData.ctaBangsaen }}</span
          >
        </AppButton>
        <AppButton
          variant="outline"
          :href="editable ? undefined : 'https://line.me/R/ti/p/@botbuilderthailand'"
          class="app-button--stacked"
        >
          <span
            :data-style-key="editable ? 'hero.ctaLabel' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('hero.ctaLabel')"
            @blur="editable && onTextChange($event, (val) => (heroData.ctaLabel = val))"
            >{{ heroData.ctaLabel }}</span
          ><span
            :data-style-key="editable ? 'hero.ctaSriracha' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('hero.ctaSriracha')"
            @blur="editable && onTextChange($event, (val) => (heroData.ctaSriracha = val))"
            >{{ heroData.ctaSriracha }}</span
          >
        </AppButton>
      </div>
    </div>

    <div class="hero__image-frame">
      <div
        class="hero__image-inner"
        :class="{ 'admin-image-hover-trigger': editable }"
        :data-image-key="editable ? 'hero.image' : undefined"
        :data-style-key="editable ? 'hero.image' : undefined"
        :style="getStyleOverride('hero.image')"
      >
        <img
          :src="resolveAssetUrl(heroData.image)"
          :alt="heroData.imageAlt"
          width="1280"
          height="1581"
          fetchpriority="high"
          decoding="async"
        />
        <p
          class="hero__image-caption"
          :class="{ 'admin-inline-editable': editable }"
          :data-style-key="editable ? 'hero.imageCaption' : undefined"
          :contenteditable="editable || undefined"
          :style="getStyleOverride('hero.imageCaption')"
          @blur="editable && onTextChange($event, (val) => (heroData.imageCaption = val))"
        >
          {{ heroData.imageCaption }}
        </p>
        <div v-if="editable" class="admin-image-hover-overlay">
          <q-icon name="photo_camera" size="32px" />
          <span>คลิกปรับแต่งรูป Hero</span>
        </div>
      </div>
    </div>

    <AdminSectionBlockLayer section-id="hero" />
  </section>

  <div class="hero__brandline" aria-label="BotBuilder highlights">
    <div class="hero__brandline-grid">
      <div v-for="(highlight, idx) in heroData.highlights" :key="idx">
        <strong
          :data-style-key="editable ? `hero.highlights.${idx}.title` : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`hero.highlights.${idx}.title`)"
          @blur="editable && onTextChange($event, (val) => (highlight.title = val))"
          >{{ highlight.title }}</strong
        ><span
          :data-style-key="editable ? `hero.highlights.${idx}.text` : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`hero.highlights.${idx}.text`)"
          @blur="editable && onTextChange($event, (val) => (highlight.text = val))"
          >{{ highlight.text }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppButton from '@/components/landing/AppButton.vue';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';
import { resolveAssetUrl } from '@/utils/asset-helper';

withDefaults(
  defineProps<{
    editable?: boolean;
    isActive?: boolean;
  }>(),
  { editable: false, isActive: false },
);

defineEmits<{
  (e: 'select', id: string): void;
}>();

const { hero: heroData, getStyleOverride } = useWebsiteEditor();
</script>
