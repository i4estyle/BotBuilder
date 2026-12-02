<template>
  <div class="activities activities--photo-strip">
    <figure
      v-for="(item, index) in items"
      :key="index"
      class="activities__card"
      :data-reveal="editable ? undefined : ''"
      :style="editable ? undefined : { '--reveal-delay': `${index * 90}ms` }"
    >
      <div
        class="activities__media"
        :class="{ 'admin-image-hover-trigger': editable }"
        :data-image-key="editable ? 'activityFormats.item' : undefined"
        :data-style-key="editable ? `activityFormats.items.${index}.image` : undefined"
        :data-image-index="editable ? index : undefined"
        :style="getStyleOverride(`activityFormats.items.${index}.image`)"
      >
        <img
          :src="resolveAssetUrl(item.image)"
          :alt="item.title"
          width="960"
          height="960"
          loading="lazy"
          decoding="async"
        />
        <div v-if="editable" class="admin-image-hover-overlay">
          <q-icon name="photo_camera" size="28px" />
          <span>ปรับแต่งรูปกิจกรรม</span>
        </div>
      </div>
      <figcaption class="activities__copy">
        <strong
          :data-style-key="editable ? `activityFormats.items.${index}.title` : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`activityFormats.items.${index}.title`)"
          @blur="editable && onTextChange($event, (val) => (item.title = val))"
          >{{ item.title }}</strong
        >
        <span
          :data-style-key="editable ? `activityFormats.items.${index}.description` : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`activityFormats.items.${index}.description`)"
          @blur="editable && onTextChange($event, (val) => (item.description = val))"
          >{{ item.description }}</span
        >
      </figcaption>
    </figure>
  </div>
</template>

<script setup lang="ts">
import { useWebsiteEditor, type ActivityFormatItem } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';
import { resolveAssetUrl } from '@/utils/asset-helper';

withDefaults(
  defineProps<{
    items: ActivityFormatItem[];
    editable?: boolean;
  }>(),
  { editable: false },
);

const { getStyleOverride } = useWebsiteEditor();
</script>
