<template>
  <section
    :id="editable ? 'preview-section-aboutMission' : undefined"
    class="section section--muted about-grid"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'aboutMission')"
  >
    <div>
      <div class="section-heading section-heading--start">
        <h2
          :data-style-key="editable ? 'aboutPage.missionHeading' : undefined"
          :contenteditable="editable || undefined"
          class="section-heading__title"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('aboutPage.missionHeading')"
          @blur="editable && onTextChange($event, (val) => (aboutPageData.missionHeading = val))"
        >
          {{ aboutPageData.missionHeading }}
        </h2>
        <span class="section-heading__line" />
      </div>
      <p
        :data-style-key="editable ? 'aboutPage.missionText' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('aboutPage.missionText')"
        @blur="editable && onTextChange($event, (val) => (aboutPageData.missionText = val))"
      >
        {{ aboutPageData.missionText }}
      </p>
    </div>
    <div
      :class="{ 'admin-image-hover-trigger': editable }"
      :data-image-key="editable ? 'aboutPage.image' : undefined"
      :data-style-key="editable ? 'aboutPage.image' : undefined"
      :style="getStyleOverride('aboutPage.image')"
    >
      <img
        :src="resolveAssetUrl(aboutPageData.image)"
        :alt="aboutPageData.imageAlt"
        width="1280"
        height="1581"
        loading="lazy"
        decoding="async"
      />
      <div v-if="editable" class="admin-image-hover-overlay">
        <q-icon name="photo_camera" size="32px" />
        <span>คลิกเพื่อเปลี่ยนรูปภาพ</span>
      </div>
    </div>
    <AdminSectionBlockLayer section-id="aboutMission" />
  </section>
</template>

<script setup lang="ts">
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

const { aboutPage: aboutPageData, getStyleOverride } = useWebsiteEditor();
</script>
