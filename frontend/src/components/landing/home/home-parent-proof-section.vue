<template>
  <section
    :id="editable ? 'preview-section-parentProof' : undefined"
    class="section parent-proof section--muted"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'parentProof')"
  >
    <div class="parent-proof__photos" :data-reveal="editable ? undefined : ''">
      <div
        class="parent-proof__photo-wrap"
        :class="{ 'admin-image-hover-trigger': editable }"
        :data-image-key="editable ? 'parentProof.photo1' : undefined"
        :data-style-key="editable ? 'parentProof.photo1' : undefined"
        :style="getStyleOverride('parentProof.photo1')"
      >
        <img
          :src="resolveAssetUrl(parentProofData.photo1)"
          :alt="parentProofData.photo1Alt"
          loading="lazy"
          decoding="async"
        />
        <div v-if="editable" class="admin-image-hover-overlay">
          <q-icon name="photo_camera" size="24px" />
          <span>ปรับแต่งรูป</span>
        </div>
      </div>

      <div
        class="parent-proof__photo-wrap"
        :class="{ 'admin-image-hover-trigger': editable }"
        :data-image-key="editable ? 'parentProof.photo2' : undefined"
        :data-style-key="editable ? 'parentProof.photo2' : undefined"
        :style="getStyleOverride('parentProof.photo2')"
      >
        <img
          :src="resolveAssetUrl(parentProofData.photo2)"
          :alt="parentProofData.photo2Alt"
          loading="lazy"
          decoding="async"
        />
        <div v-if="editable" class="admin-image-hover-overlay">
          <q-icon name="photo_camera" size="24px" />
          <span>ปรับแต่งรูป</span>
        </div>
      </div>

      <div
        class="parent-proof__photo-wrap"
        :class="{ 'admin-image-hover-trigger': editable }"
        :data-image-key="editable ? 'parentProof.photo3' : undefined"
        :data-style-key="editable ? 'parentProof.photo3' : undefined"
        :style="getStyleOverride('parentProof.photo3')"
      >
        <img
          :src="resolveAssetUrl(parentProofData.photo3)"
          :alt="parentProofData.photo3Alt"
          loading="lazy"
          decoding="async"
        />
        <div v-if="editable" class="admin-image-hover-overlay">
          <q-icon name="photo_camera" size="24px" />
          <span>ปรับแต่งรูป</span>
        </div>
      </div>
    </div>

    <div class="parent-proof__copy" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'parentProof.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('parentProof.kicker')"
        @blur="editable && onTextChange($event, (val) => (parentProofData.kicker = val))"
      >
        {{ parentProofData.kicker }}
      </p>
      <h2
        :data-style-key="editable ? 'parentProof.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('parentProof.heading')"
        @blur="editable && onTextChange($event, (val) => (parentProofData.heading = val))"
      >
        {{ parentProofData.heading }}
      </h2>
      <p
        class="parent-proof__lead"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'parentProof.lead' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('parentProof.lead')"
        @blur="editable && onTextChange($event, (val) => (parentProofData.lead = val))"
      >
        {{ parentProofData.lead }}
      </p>
      <ul class="parent-proof__list">
        <li v-for="(item, idx) in parentProofData.items" :key="idx">
          <b>{{ item.number }}</b>
          <span>
            <strong
              :data-style-key="editable ? `parentProof.items.${idx}.title` : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride(`parentProof.items.${idx}.title`)"
              @blur="editable && onTextChange($event, (val) => (item.title = val))"
              >{{ item.title }}</strong
            ><br /><span
              :data-style-key="editable ? `parentProof.items.${idx}.description` : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride(`parentProof.items.${idx}.description`)"
              @blur="editable && onTextChange($event, (val) => (item.description = val))"
              >{{ item.description }}</span
            >
          </span>
        </li>
      </ul>
    </div>

    <AdminSectionBlockLayer section-id="parentProof" />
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

const { parentProof: parentProofData, getStyleOverride } = useWebsiteEditor();
</script>
