<template>
  <section
    :id="editable ? 'preview-section-resourcesList' : undefined"
    class="section"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'resourcesList')"
  >
    <div class="resource-grid">
      <template v-for="(res, rIdx) in resourcesPageData.items" :key="res.slug || rIdx">
        <article v-if="editable || !res.path" class="resource-card resource-card--link">
          <div
            :class="{ 'admin-icon-clickable': editable }"
            :data-style-key="editable ? `resourcesPage.items.${rIdx}.icon` : undefined"
            :style="getStyleOverride(`resourcesPage.items.${rIdx}.icon`)"
            @click="
              editable &&
              ($event.stopPropagation(),
              $emit('open-icon-picker', (iconName: string) => (res.icon = iconName)))
            "
          >
            <q-icon :name="res.icon || 'article'" />
            <q-tooltip v-if="editable">คลิกเพื่อเปลี่ยนไอคอน</q-tooltip>
          </div>
          <span v-if="res.category || res.readingMinutes" class="resource-card__meta">
            {{ res.category }}{{ res.category && res.readingMinutes ? ' • ' : ''
            }}{{
              res.readingMinutes
                ? `${res.readingMinutes} ${editorLocale === 'en-US' ? 'min' : 'นาที'}`
                : ''
            }}
          </span>
          <h2
            :data-style-key="editable ? `resourcesPage.items.${rIdx}.title` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`resourcesPage.items.${rIdx}.title`)"
            @blur="editable && onTextChange($event, (val) => (res.title = val))"
          >
            {{ res.title }}
          </h2>
          <p
            :data-style-key="editable ? `resourcesPage.items.${rIdx}.text` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`resourcesPage.items.${rIdx}.text`)"
            @blur="editable && onTextChange($event, (val) => (res.text = val))"
          >
            {{ res.text }}
          </p>
          <span v-if="res.path" class="resource-card__cta">
            {{ editorLocale === 'en-US' ? 'Read full article →' : 'อ่านบทความเต็ม →' }}
          </span>
        </article>

        <RouterLink v-else :to="res.path" class="resource-card resource-card--link">
          <q-icon
            :name="res.icon || 'article'"
            :style="getStyleOverride(`resourcesPage.items.${rIdx}.icon`)"
          />
          <span v-if="res.category || res.readingMinutes" class="resource-card__meta">
            {{ res.category }}{{ res.category && res.readingMinutes ? ' • ' : ''
            }}{{
              res.readingMinutes
                ? `${res.readingMinutes} ${editorLocale === 'en-US' ? 'min' : 'นาที'}`
                : ''
            }}
          </span>
          <h2 :style="getStyleOverride(`resourcesPage.items.${rIdx}.title`)">{{ res.title }}</h2>
          <p :style="getStyleOverride(`resourcesPage.items.${rIdx}.text`)">{{ res.text }}</p>
          <span class="resource-card__cta">
            {{ editorLocale === 'en-US' ? 'Read full article →' : 'อ่านบทความเต็ม →' }}
          </span>
        </RouterLink>
      </template>
    </div>
    <AdminSectionBlockLayer section-id="resourcesList" />
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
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
  (e: 'open-icon-picker', cb: (iconName: string) => void): void;
}>();

const { resourcesPage: resourcesPageData, editorLocale, getStyleOverride } = useWebsiteEditor();
</script>
