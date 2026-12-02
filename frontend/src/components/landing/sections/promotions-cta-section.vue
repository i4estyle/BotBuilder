<template>
  <section
    :id="editable ? 'preview-section-promotionsCta' : undefined"
    class="promotion-cta"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'promotionsCta')"
  >
    <div>
      <p
        :data-style-key="editable ? 'promotionsPage.cta.eyebrow' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('promotionsPage.cta.eyebrow')"
        @blur="editable && onTextChange($event, (val) => (promotionsPageData.cta.eyebrow = val))"
      >
        {{ promotionsPageData.cta.eyebrow }}
      </p>
      <h2
        :data-style-key="editable ? 'promotionsPage.cta.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('promotionsPage.cta.heading')"
        @blur="editable && onTextChange($event, (val) => (promotionsPageData.cta.heading = val))"
      >
        {{ promotionsPageData.cta.heading }}
      </h2>
    </div>
    <a
      :href="editable ? 'javascript:void(0)' : 'https://www.facebook.com/BotBuilderThailand/'"
      :target="editable ? undefined : '_blank'"
      :rel="editable ? undefined : 'noopener noreferrer'"
      class="promotion-cta__button"
      :data-style-key="editable ? 'promotionsPage.cta.button' : undefined"
      :style="getStyleOverride('promotionsPage.cta.button')"
      @click="editable && $event.preventDefault()"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path
          d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z"
        />
      </svg>
      <span
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        @blur="editable && onTextChange($event, (val) => (promotionsPageData.cta.button = val))"
      >
        {{ promotionsPageData.cta.button }}
      </span>
    </a>
    <AdminSectionBlockLayer section-id="promotionsCta" />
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
