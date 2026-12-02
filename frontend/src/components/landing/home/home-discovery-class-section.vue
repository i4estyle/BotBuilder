<template>
  <section
    :id="editable ? 'preview-section-discoveryClass' : 'discovery-class'"
    class="section discovery-class"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'discoveryClass')"
  >
    <div
      class="discovery-class__photo"
      :class="{ 'admin-image-hover-trigger': editable }"
      :data-image-key="editable ? 'discoveryClass.photo' : undefined"
      :data-style-key="editable ? 'discoveryClass.photo' : undefined"
      :data-reveal="editable ? undefined : ''"
      :style="getStyleOverride('discoveryClass.photo')"
    >
      <img
        :src="resolveAssetUrl(discoveryClassData.photo)"
        :alt="discoveryClassData.photoAlt"
        loading="lazy"
        decoding="async"
      />
      <div class="discovery-class__photo-caption">
        <span
          :data-style-key="editable ? 'discoveryClass.photoTag' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('discoveryClass.photoTag')"
          @blur="editable && onTextChange($event, (val) => (discoveryClassData.photoTag = val))"
          >{{ discoveryClassData.photoTag }}</span
        >
        <strong
          :data-style-key="editable ? 'discoveryClass.photoCaption' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('discoveryClass.photoCaption')"
          @blur="editable && onTextChange($event, (val) => (discoveryClassData.photoCaption = val))"
          >{{ discoveryClassData.photoCaption }}</strong
        >
      </div>
      <div v-if="editable" class="admin-image-hover-overlay">
        <q-icon name="photo_camera" size="28px" />
        <span>ปรับแต่งรูป</span>
      </div>
    </div>

    <div class="discovery-class__panel" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'discoveryClass.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('discoveryClass.kicker')"
        @blur="editable && onTextChange($event, (val) => (discoveryClassData.kicker = val))"
      >
        {{ discoveryClassData.kicker }}
      </p>
      <h2
        :data-style-key="editable ? 'discoveryClass.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('discoveryClass.heading')"
        @blur="editable && onTextChange($event, (val) => (discoveryClassData.heading = val))"
      >
        {{ discoveryClassData.heading }}
      </h2>
      <p
        class="discovery-class__lead"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'discoveryClass.lead' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('discoveryClass.lead')"
        @blur="editable && onTextChange($event, (val) => (discoveryClassData.lead = val))"
      >
        {{ discoveryClassData.lead }}
      </p>
      <form class="discovery-class__form" @submit.prevent>
        <div class="discovery-class__form-grid">
          <label>
            {{ editorLocale === 'en-US' ? 'Child Age' : 'อายุของน้อง' }}
            <select
              :aria-label="editorLocale === 'en-US' ? 'Child Age' : 'อายุของน้อง'"
              :disabled="editable"
            >
              <option>3–5 ปี</option>
              <option>6–9 ปี</option>
              <option>10–12 ปี</option>
              <option>13–16 ปี</option>
            </select>
          </label>
          <label>
            {{ editorLocale === 'en-US' ? 'Main Interest' : 'น้องสนใจอะไรที่สุด?' }}
            <select
              :aria-label="editorLocale === 'en-US' ? 'Main Interest' : 'สิ่งที่น้องสนใจ'"
              :disabled="editable"
            >
              <option>ต่อของ / สร้างของ</option>
              <option>หุ่นยนต์ / เครื่องจักร</option>
              <option>เกม / Coding</option>
              <option>การแข่งขัน / ภารกิจ</option>
              <option>ยังไม่แน่ใจ</option>
            </select>
          </label>
          <label>
            {{ editorLocale === 'en-US' ? 'Parent Name' : 'ชื่อผู้ปกครอง' }}
            <input
              type="text"
              :placeholder="editorLocale === 'en-US' ? 'Name' : 'ชื่อ'"
              :disabled="editable"
            />
          </label>
          <label>
            {{ editorLocale === 'en-US' ? 'LINE / Phone' : 'LINE / เบอร์โทร' }}
            <input
              type="text"
              :placeholder="editorLocale === 'en-US' ? '@LINE or phone' : '@LINE หรือเบอร์โทร'"
              :disabled="editable"
            />
          </label>
        </div>
        <AppButton
          :href="editable ? undefined : 'https://line.me/R/ti/p/@botbuilderthailand'"
          class="discovery-class__cta"
        >
          <span
            :data-style-key="editable ? 'discoveryClass.ctaLabel' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('discoveryClass.ctaLabel')"
            @blur="editable && onTextChange($event, (val) => (discoveryClassData.ctaLabel = val))"
          >
            {{ discoveryClassData.ctaLabel }}
          </span>
        </AppButton>
        <small
          :data-style-key="editable ? 'discoveryClass.helperText' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('discoveryClass.helperText')"
          @blur="editable && onTextChange($event, (val) => (discoveryClassData.helperText = val))"
          >{{ discoveryClassData.helperText }}</small
        >
      </form>
    </div>

    <AdminSectionBlockLayer section-id="discoveryClass" />
  </section>
</template>

<script setup lang="ts">
import AppButton from '@/components/landing/AppButton.vue';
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

const { discoveryClass: discoveryClassData, editorLocale, getStyleOverride } = useWebsiteEditor();
</script>
