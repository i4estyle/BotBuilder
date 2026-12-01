<template>
  <article class="course-card">
    <div
      class="course-card__image-wrap"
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
        :style="
          index !== undefined ? getStyleOverride(`coursesPage.items.${index}.badge`) : undefined
        "
        >{{ badge }}</span
      >
    </div>
    <div class="course-card__content">
      <h2
        :style="
          index !== undefined ? getStyleOverride(`coursesPage.items.${index}.title`) : undefined
        "
      >
        {{ title }}
      </h2>
      <div v-if="Array.isArray(description)">
        <p
          v-for="(line, i) in description"
          :key="i"
          :style="
            index !== undefined
              ? getStyleOverride(`coursesPage.items.${index}.description.${i}`)
              : undefined
          "
        >
          {{ line }}
        </p>
      </div>
      <p
        v-else
        :style="
          index !== undefined
            ? getStyleOverride(`coursesPage.items.${index}.description`)
            : undefined
        "
      >
        {{ description }}
      </p>
      <AppButton variant="red" href="https://line.me/R/ti/p/@botbuilderthailand">
        <span :style="getStyleOverride('coursesPage.buttonText')">
          {{ buttonText || 'จองทดลองเรียน / สอบถามคอร์ส' }}
        </span>
      </AppButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import AppButton from './AppButton.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { resolveAssetUrl } from '@/utils/asset-helper';

defineProps<{
  image: string;
  title: string;
  description: string | string[];
  badge?: string;
  buttonText?: string;
  index?: number;
}>();

const { getStyleOverride } = useWebsiteEditor();
</script>
