<template>
  <section
    :id="editable ? 'preview-section-quiz' : undefined"
    class="quiz section"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    :data-reveal="editable ? undefined : ''"
    @click="editable && $emit('select', 'quiz')"
  >
    <q-icon
      name="quiz"
      class="quiz__icon"
      :class="{ 'admin-icon-clickable': editable }"
      :data-style-key="editable ? 'quiz.icon' : undefined"
      :style="getStyleOverride('quiz.icon')"
    />
    <h2
      :data-style-key="editable ? 'quiz.heading' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('quiz.heading')"
      @blur="editable && onTextChange($event, (val) => (quizData.heading = val))"
    >
      {{ quizData.heading }}
    </h2>
    <p
      :data-style-key="editable ? 'quiz.paragraph' : undefined"
      :contenteditable="editable || undefined"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('quiz.paragraph')"
      @blur="editable && onTextChange($event, (val) => (quizData.paragraph = val))"
    >
      {{ quizData.paragraph }}
    </p>
    <AppButton @click="!editable && $emit('open-quiz')">
      <span
        :data-style-key="editable ? 'quiz.cta' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('quiz.cta')"
        @blur="editable && onTextChange($event, (val) => (quizData.cta = val))"
        >{{ quizData.cta }}</span
      >
    </AppButton>
    <AdminSectionBlockLayer section-id="quiz" />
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
  (e: 'open-quiz'): void;
}>();

const { quiz: quizData, getStyleOverride } = useWebsiteEditor();
</script>
