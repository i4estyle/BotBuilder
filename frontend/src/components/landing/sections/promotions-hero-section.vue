<template>
  <section
    :id="editable ? 'preview-section-promotionsHero' : undefined"
    class="promotions-hero"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'promotionsHero')"
  >
    <p
      class="promotions-hero__eyebrow"
      :class="{ 'admin-inline-editable': editable }"
      :data-style-key="editable ? 'promotionsPage.eyebrow' : undefined"
      :contenteditable="editable || undefined"
      :style="getStyleOverride('promotionsPage.eyebrow')"
      @blur="editable && onTextChange($event, (val) => (promotionsPageData.eyebrow = val))"
    >
      {{ promotionsPageData.eyebrow }}
    </p>
    <h1
      :data-style-key="editable ? 'promotionsPage.title' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('promotionsPage.title')"
      @blur="editable && onTextChange($event, (val) => (promotionsPageData.title = val))"
    >
      {{ promotionsPageData.title }}
    </h1>
    <span class="promotions-hero__line" />
    <p
      :data-style-key="editable ? 'promotionsPage.subtitle' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('promotionsPage.subtitle')"
      @blur="editable && onTextChange($event, (val) => (promotionsPageData.subtitle = val))"
    >
      {{ promotionsPageData.subtitle }}
    </p>
    <AdminSectionBlockLayer section-id="promotionsHero" />
  </section>
</template>

<script setup lang="ts">
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';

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

const { promotionsPage: promotionsPageData, getStyleOverride } = useWebsiteEditor();
</script>
