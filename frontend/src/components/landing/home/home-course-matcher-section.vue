<template>
  <section
    :id="editable ? 'preview-section-courseMatcher' : 'course-matcher'"
    class="section course-matcher course-matcher--interactive"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'courseMatcher')"
  >
    <div
      class="course-matcher__photo"
      :class="{ 'admin-image-hover-trigger': editable }"
      :data-image-key="editable ? 'courseMatcher.photo' : undefined"
      :data-style-key="editable ? 'courseMatcher.photo' : undefined"
      :data-reveal="editable ? undefined : ''"
      :style="getStyleOverride('courseMatcher.photo')"
    >
      <img
        :src="resolveAssetUrl(courseMatcherData.photo)"
        :alt="courseMatcherData.photoAlt"
        loading="lazy"
        decoding="async"
      />
      <div v-if="editable" class="admin-image-hover-overlay">
        <q-icon name="photo_camera" size="28px" />
        <span>ปรับแต่งรูป</span>
      </div>
    </div>

    <div class="course-matcher__content" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'courseMatcher.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('courseMatcher.kicker')"
        @blur="editable && onTextChange($event, (val) => (courseMatcherData.kicker = val))"
      >
        {{ courseMatcherData.kicker }}
      </p>
      <h2
        :data-style-key="editable ? 'courseMatcher.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('courseMatcher.heading')"
        @blur="editable && onTextChange($event, (val) => (courseMatcherData.heading = val))"
      >
        {{ courseMatcherData.heading }}
      </h2>
      <p
        class="course-matcher__lead"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'courseMatcher.lead' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('courseMatcher.lead')"
        @blur="editable && onTextChange($event, (val) => (courseMatcherData.lead = val))"
      >
        {{ courseMatcherData.lead }}
      </p>

      <div class="course-matcher__tabs" role="tablist" aria-label="เลือกช่วงอายุ">
        <button
          v-for="option in courseMatcherData.options"
          :key="option.id"
          type="button"
          :class="{ 'is-active': selectedOptionId === option.id }"
          role="tab"
          :aria-selected="selectedOptionId === option.id"
          @click.stop="selectedOptionId = option.id"
        >
          {{ option.age }}
        </button>
      </div>

      <article v-if="selectedOption" class="course-matcher__result">
        <p
          :data-style-key="
            editable ? `courseMatcher.options.${selectedOptionIndex}.tag` : undefined
          "
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`courseMatcher.options.${selectedOptionIndex}.tag`)"
          @blur="editable && onTextChange($event, (val) => updateSelectedOption({ tag: val }))"
        >
          {{ selectedOption.tag }}
        </p>
        <h3
          :data-style-key="
            editable ? `courseMatcher.options.${selectedOptionIndex}.title` : undefined
          "
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`courseMatcher.options.${selectedOptionIndex}.title`)"
          @blur="editable && onTextChange($event, (val) => updateSelectedOption({ title: val }))"
        >
          {{ selectedOption.title }}
        </h3>
        <span
          :data-style-key="
            editable ? `courseMatcher.options.${selectedOptionIndex}.description` : undefined
          "
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride(`courseMatcher.options.${selectedOptionIndex}.description`)"
          @blur="
            editable && onTextChange($event, (val) => updateSelectedOption({ description: val }))
          "
          >{{ selectedOption.description }}</span
        >
        <div class="course-matcher__skills">
          <span
            v-for="(skill, sIdx) in selectedOption.skills"
            :key="sIdx"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            @blur="editable && onTextChange($event, (val) => updateSelectedSkill(sIdx, val))"
            >{{ skill }}</span
          >
        </div>
        <div class="course-matcher__path">
          <b>Learning path:</b>
          <span
            :data-style-key="
              editable ? `courseMatcher.options.${selectedOptionIndex}.path` : undefined
            "
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`courseMatcher.options.${selectedOptionIndex}.path`)"
            @blur="editable && onTextChange($event, (val) => updateSelectedOption({ path: val }))"
          >
            {{ selectedOption.path }}
          </span>
        </div>
        <AppButton class="course-matcher__cta" @click="!editable && $emit('request-assessment')">
          <span
            :data-style-key="editable ? 'courseMatcher.ctaLabel' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('courseMatcher.ctaLabel')"
            @blur="editable && onTextChange($event, (val) => (courseMatcherData.ctaLabel = val))"
          >
            {{ courseMatcherData.ctaLabel }}
          </span>
        </AppButton>
      </article>
    </div>

    <AdminSectionBlockLayer section-id="courseMatcher" />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import AppButton from '@/components/landing/AppButton.vue';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor, type CourseMatcherOptionItem } from '@/composables/use-website-editor';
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
  (e: 'request-assessment'): void;
}>();

const { courseMatcher: courseMatcherData, getStyleOverride } = useWebsiteEditor();
const selectedOptionId = ref<CourseMatcherOptionItem['id']>('little');

const selectedOptionIndex = computed((): number => {
  const idx = courseMatcherData.options.findIndex((option) => option.id === selectedOptionId.value);
  return idx >= 0 ? idx : 0;
});

const selectedOption = computed(
  (): CourseMatcherOptionItem | undefined => courseMatcherData.options[selectedOptionIndex.value],
);

function updateSelectedOption(patch: Partial<CourseMatcherOptionItem>): void {
  const option = selectedOption.value;
  if (option) {
    Object.assign(option, patch);
  }
}

function updateSelectedSkill(skillIndex: number, value: string): void {
  const option = selectedOption.value;
  if (option) {
    option.skills[skillIndex] = value;
  }
}
</script>
