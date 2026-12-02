<template>
  <section
    :id="editable ? 'preview-section-coursesList' : undefined"
    class="section"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'coursesList')"
  >
    <div class="courses-grid">
      <CourseCard
        v-for="(course, index) in coursesPageData.items"
        :key="index"
        v-bind="course"
        :index="index"
        :button-text="coursesPageData.buttonText"
        :editable="editable"
        @update-badge="(val) => (course.badge = val)"
        @update-title="(val) => (course.title = val)"
        @update-description-line="(lineIdx, val) => (course.description[lineIdx] = val)"
        @update-button-text="(val) => (coursesPageData.buttonText = val)"
      />
    </div>
    <AdminSectionBlockLayer section-id="coursesList" />
  </section>
</template>

<script setup lang="ts">
import CourseCard from '@/components/landing/CourseCard.vue';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';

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

const { coursesPage: coursesPageData } = useWebsiteEditor();
</script>
