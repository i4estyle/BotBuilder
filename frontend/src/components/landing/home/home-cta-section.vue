<template>
  <section
    :id="editable ? 'preview-section-cta' : 'contact'"
    class="cta"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    :data-reveal="editable ? undefined : ''"
    @click="editable && $emit('select', 'cta')"
  >
    <div class="cta__dots" />
    <h2
      :data-style-key="editable ? 'cta.heading' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('cta.heading')"
      @blur="editable && onTextChange($event, (val) => (ctaData.heading = val))"
    >
      {{ ctaData.heading }}
    </h2>
    <p
      :data-style-key="editable ? 'cta.paragraph' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('cta.paragraph')"
      @blur="editable && onTextChange($event, (val) => (ctaData.paragraph = val))"
    >
      {{ ctaData.paragraph }}
    </p>
    <AppButton
      variant="green"
      :href="editable ? undefined : 'https://line.me/R/ti/p/@botbuilderthailand'"
    >
      <span
        :data-style-key="editable ? 'cta.button' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('cta.button')"
        @blur="editable && onTextChange($event, (val) => (ctaData.button = val))"
        >{{ ctaData.button }}</span
      >
    </AppButton>
    <AdminSectionBlockLayer section-id="cta" />
  </section>
</template>

<script setup lang="ts">
import AppButton from '@/components/landing/AppButton.vue';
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

const { cta: ctaData, getStyleOverride } = useWebsiteEditor();
</script>
