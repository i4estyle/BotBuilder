<template>
  <article class="course-card">
    <div
      class="course-card__image-wrap"
      :class="{ 'admin-image-hover-trigger': editable }"
      :data-image-key="editable ? 'coursesPage.item' : undefined"
      :data-style-key="
        editable && index !== undefined ? `coursesPage.items.${index}.image` : undefined
      "
      :data-course-index="editable && index !== undefined ? index : undefined"
      :style="
        index !== undefined ? getStyleOverride(`coursesPage.items.${index}.image`) : undefined
      "
    >
      <img
        :src="resolveAssetUrl(image)"
        :alt="title"
        width="960"
        height="960"
        loading="lazy"
        decoding="async"
        class="course-card__image"
      />
      <span
        v-if="badge"
        class="course-card__badge"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="
          editable && index !== undefined ? `coursesPage.items.${index}.badge` : undefined
        "
        :contenteditable="editable || undefined"
        :style="
          index !== undefined ? getStyleOverride(`coursesPage.items.${index}.badge`) : undefined
        "
        @blur="editable && onTextChange($event, (val) => $emit('update-badge', val))"
        >{{ badge }}</span
      >
      <div v-if="editable" class="admin-image-hover-overlay">
        <q-icon name="photo_camera" size="24px" />
        <span>คลิกเพื่อเปลี่ยนรูปภาพ</span>
      </div>
    </div>
    <div class="course-card__content">
      <h2
        :data-style-key="
          editable && index !== undefined ? `coursesPage.items.${index}.title` : undefined
        "
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="
          index !== undefined ? getStyleOverride(`coursesPage.items.${index}.title`) : undefined
        "
        @blur="editable && onTextChange($event, (val) => $emit('update-title', val))"
      >
        {{ title }}
      </h2>
      <div v-if="Array.isArray(description)">
        <p
          v-for="(line, i) in description"
          :key="i"
          :data-style-key="
            editable && index !== undefined
              ? `coursesPage.items.${index}.description.${i}`
              : undefined
          "
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="
            index !== undefined
              ? getStyleOverride(`coursesPage.items.${index}.description.${i}`)
              : undefined
          "
          @blur="
            editable && onTextChange($event, (val) => $emit('update-description-line', i, val))
          "
        >
          {{ line }}
        </p>
      </div>
      <p
        v-else
        :data-style-key="
          editable && index !== undefined ? `coursesPage.items.${index}.description` : undefined
        "
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="
          index !== undefined
            ? getStyleOverride(`coursesPage.items.${index}.description`)
            : undefined
        "
        @blur="editable && onTextChange($event, (val) => $emit('update-description-line', 0, val))"
      >
        {{ description }}
      </p>
      <AppButton
        variant="red"
        :href="editable ? undefined : 'https://line.me/R/ti/p/@botbuilderthailand'"
      >
        <span
          :data-style-key="editable ? 'coursesPage.buttonText' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('coursesPage.buttonText')"
          @blur="editable && onTextChange($event, (val) => $emit('update-button-text', val))"
        >
          {{ buttonText || 'จองทดลองเรียน / สอบถามคอร์ส' }}
        </span>
      </AppButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import AppButton from './AppButton.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';
import { resolveAssetUrl } from '@/utils/asset-helper';

withDefaults(
  defineProps<{
    image: string;
    title: string;
    description: string | string[];
    badge?: string;
    buttonText?: string;
    index?: number;
    editable?: boolean;
  }>(),
  { editable: false },
);

defineEmits<{
  (e: 'update-badge', val: string): void;
  (e: 'update-title', val: string): void;
  (e: 'update-description-line', lineIndex: number, val: string): void;
  (e: 'update-button-text', val: string): void;
}>();

const { getStyleOverride } = useWebsiteEditor();
</script>
