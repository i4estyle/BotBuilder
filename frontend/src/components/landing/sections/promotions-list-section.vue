<template>
  <div
    :id="editable ? 'preview-section-promotionsList' : undefined"
    class="promotion-list-wrapper"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'promotionsList')"
  >
    <section class="promotion-list" aria-labelledby="promotion-list-title">
      <h2
        id="promotion-list-title"
        :data-style-key="editable ? 'promotionsPage.listHeading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('promotionsPage.listHeading')"
        @blur="editable && onTextChange($event, (val) => (promotionsPageData.listHeading = val))"
      >
        {{ promotionsPageData.listHeading }}
      </h2>
    </section>

    <section
      v-for="(promotion, index) in promotionsPageData.items"
      :key="index"
      class="promotion-course"
      :class="{ 'promotion-course--alt': index % 2 === 1 }"
    >
      <div class="promotion-course__inner">
        <div
          class="promotion-course__image"
          :class="{ 'admin-image-hover-trigger': editable }"
          :data-image-key="editable ? 'promotionsPage.item' : undefined"
          :data-style-key="editable ? `promotionsPage.items.${index}.image` : undefined"
          :data-promo-index="editable ? index : undefined"
          :style="getStyleOverride(`promotionsPage.items.${index}.image`)"
        >
          <img
            :src="resolveAssetUrl(promotion.image)"
            :alt="promotion.title"
            loading="lazy"
            decoding="async"
          />
          <div v-if="editable" class="admin-image-hover-overlay">
            <q-icon name="photo_camera" size="28px" />
            <span>เปลี่ยนรูป</span>
          </div>
        </div>
        <div class="promotion-course__content">
          <span
            :data-style-key="editable ? `promotionsPage.items.${index}.label` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`promotionsPage.items.${index}.label`)"
            @blur="editable && onTextChange($event, (val) => (promotion.label = val))"
            >{{ promotion.label }}</span
          >
          <h3
            :data-style-key="editable ? `promotionsPage.items.${index}.title` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`promotionsPage.items.${index}.title`)"
            @blur="editable && onTextChange($event, (val) => (promotion.title = val))"
          >
            {{ promotion.title }}
          </h3>
          <p
            v-for="(line, i) in promotion.description"
            :key="i"
            :data-style-key="
              editable ? `promotionsPage.items.${index}.description.${i}` : undefined
            "
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`promotionsPage.items.${index}.description.${i}`)"
            @blur="editable && onTextChange($event, (val) => (promotion.description[i] = val))"
          >
            {{ line }}
          </p>
          <ul v-if="promotion.details" class="promotion-course__details">
            <li
              v-for="(detail, dIdx) in promotion.details"
              :key="dIdx"
              :data-style-key="
                editable ? `promotionsPage.items.${index}.details.${dIdx}` : undefined
              "
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride(`promotionsPage.items.${index}.details.${dIdx}`)"
              @blur="editable && onTextChange($event, (val) => (promotion.details![dIdx] = val))"
            >
              {{ detail }}
            </li>
          </ul>
          <p
            v-if="promotion.price"
            class="promotion-course__price"
            :class="{ 'admin-inline-editable': editable }"
            :data-style-key="editable ? `promotionsPage.items.${index}.price` : undefined"
            :contenteditable="editable || undefined"
            :style="getStyleOverride(`promotionsPage.items.${index}.price`)"
            @blur="editable && onTextChange($event, (val) => (promotion.price = val))"
          >
            {{ promotion.price }}
          </p>
          <p
            v-if="promotion.note"
            class="promotion-course__note"
            :class="{ 'admin-inline-editable': editable }"
            :data-style-key="editable ? `promotionsPage.items.${index}.note` : undefined"
            :contenteditable="editable || undefined"
            :style="getStyleOverride(`promotionsPage.items.${index}.note`)"
            @blur="editable && onTextChange($event, (val) => (promotion.note = val))"
          >
            {{ promotion.note }}
          </p>
        </div>
      </div>
    </section>
    <AdminSectionBlockLayer section-id="promotionsList" />
  </div>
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

const { promotionsPage: promotionsPageData, getStyleOverride } = useWebsiteEditor();
</script>
