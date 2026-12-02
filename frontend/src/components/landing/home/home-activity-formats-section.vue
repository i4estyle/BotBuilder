<template>
  <section
    :id="editable ? 'preview-section-activityFormats' : 'activity-formats'"
    class="section activity-experience"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'activityFormats')"
  >
    <div class="activity-experience__intro" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'activityFormats.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('activityFormats.kicker')"
        @blur="editable && onTextChange($event, (val) => (activityFormatsData.kicker = val))"
      >
        {{ activityFormatsData.kicker }}
      </p>
      <div class="section-heading">
        <h2
          :data-style-key="editable ? 'activityFormats.heading' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('activityFormats.heading')"
          @blur="editable && onTextChange($event, (val) => (activityFormatsData.heading = val))"
        >
          {{ activityFormatsData.heading }}
        </h2>
        <span class="section-heading__line" />
      </div>
      <p
        :data-style-key="editable ? 'activityFormats.intro' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('activityFormats.intro')"
        @blur="editable && onTextChange($event, (val) => (activityFormatsData.intro = val))"
      >
        {{ activityFormatsData.intro }}
      </p>
    </div>

    <ActivityFormats :items="activityFormatsData.items" :editable="editable" />
    <AdminSectionBlockLayer section-id="activityFormats" />
  </section>
</template>

<script setup lang="ts">
import ActivityFormats from '@/components/landing/ActivityFormats.vue';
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

const { activityFormats: activityFormatsData, getStyleOverride } = useWebsiteEditor();
</script>
