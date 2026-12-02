<template>
  <section
    :id="editable ? 'preview-section-learningMethod' : undefined"
    class="section learning-method section--muted"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'learningMethod')"
  >
    <div class="learning-method__content">
      <div class="learning-method__copy" :data-reveal="editable ? undefined : ''">
        <p
          class="section-kicker"
          :class="{ 'admin-inline-editable': editable }"
          :data-style-key="editable ? 'learningMethod.kicker' : undefined"
          :contenteditable="editable || undefined"
          :style="getStyleOverride('learningMethod.kicker')"
          @blur="editable && onTextChange($event, (val) => (learningMethodData.kicker = val))"
        >
          {{ learningMethodData.kicker }}
        </p>
        <h2
          :data-style-key="editable ? 'learningMethod.heading' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('learningMethod.heading')"
          @blur="editable && onTextChange($event, (val) => (learningMethodData.heading = val))"
        >
          {{ learningMethodData.heading }}
        </h2>
        <p
          :data-style-key="editable ? 'learningMethod.lead' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('learningMethod.lead')"
          @blur="editable && onTextChange($event, (val) => (learningMethodData.lead = val))"
        >
          {{ learningMethodData.lead }}
        </p>
      </div>
      <ol class="learning-method__steps" :data-reveal="editable ? undefined : ''">
        <li v-for="(step, idx) in learningMethodData.steps" :key="idx">
          <span>{{ step.number }}</span>
          <h3
            :data-style-key="editable ? `learningMethod.steps.${idx}.title` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`learningMethod.steps.${idx}.title`)"
            @blur="editable && onTextChange($event, (val) => (step.title = val))"
          >
            {{ step.title }}
          </h3>
          <p
            :data-style-key="editable ? `learningMethod.steps.${idx}.description` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`learningMethod.steps.${idx}.description`)"
            @blur="editable && onTextChange($event, (val) => (step.description = val))"
          >
            {{ step.description }}
          </p>
        </li>
      </ol>
    </div>

    <div
      class="learning-method__photo"
      :class="{ 'admin-image-hover-trigger': editable }"
      :data-image-key="editable ? 'learningMethod.photo' : undefined"
      :data-style-key="editable ? 'learningMethod.photo' : undefined"
      :data-reveal="editable ? undefined : ''"
      :style="getStyleOverride('learningMethod.photo')"
    >
      <img
        :src="resolveAssetUrl(learningMethodData.photo)"
        :alt="learningMethodData.photoAlt"
        loading="lazy"
        decoding="async"
      />
      <div v-if="editable" class="admin-image-hover-overlay">
        <q-icon name="photo_camera" size="28px" />
        <span>ปรับแต่งรูป</span>
      </div>
    </div>

    <AdminSectionBlockLayer section-id="learningMethod" />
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

const { learningMethod: learningMethodData, getStyleOverride } = useWebsiteEditor();
</script>
