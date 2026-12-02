<template>
  <section
    :id="editable ? 'preview-section-faq' : 'faq'"
    class="section faq"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'faq')"
  >
    <div class="faq__intro" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'faq.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('faq.kicker')"
        @blur="editable && onTextChange($event, (val) => (faqData.kicker = val))"
      >
        {{ faqData.kicker }}
      </p>
      <h2
        :data-style-key="editable ? 'faq.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('faq.heading')"
        @blur="editable && onTextChange($event, (val) => (faqData.heading = val))"
      >
        {{ faqData.heading }}
      </h2>
      <p
        :data-style-key="editable ? 'faq.lead' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('faq.lead')"
        @blur="editable && onTextChange($event, (val) => (faqData.lead = val))"
      >
        {{ faqData.lead }}
      </p>
    </div>

    <div class="faq__items" :data-reveal="editable ? undefined : ''">
      <article
        v-for="(item, index) in faqData.items"
        :key="index"
        class="faq__item"
        :class="{ 'is-open': openItemIndex === index }"
      >
        <button
          type="button"
          class="faq__question"
          :aria-expanded="openItemIndex === index"
          @click.stop="toggleItem(index)"
        >
          <strong
            :data-style-key="editable ? `faq.items.${index}.question` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`faq.items.${index}.question`)"
            @click="editable && $event.stopPropagation()"
            @blur="editable && onTextChange($event, (val) => (item.question = val))"
            >{{ item.question }}</strong
          ><i aria-hidden="true" />
        </button>
        <div class="faq__answer">
          <p
            :data-style-key="editable ? `faq.items.${index}.answer` : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride(`faq.items.${index}.answer`)"
            @blur="editable && onTextChange($event, (val) => (item.answer = val))"
          >
            {{ item.answer }}
          </p>
        </div>
      </article>
    </div>

    <AdminSectionBlockLayer section-id="faq" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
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
}>();

const { faq: faqData, getStyleOverride } = useWebsiteEditor();
const openItemIndex = ref<number | null>(null);

function toggleItem(index: number): void {
  openItemIndex.value = openItemIndex.value === index ? null : index;
}
</script>
