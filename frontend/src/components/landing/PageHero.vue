<template>
  <section class="page-hero">
    <p
      class="page-hero__eyebrow"
      :class="{ 'admin-inline-editable': editable }"
      :data-style-key="editable ? eyebrowStyleKey : undefined"
      :contenteditable="editable || undefined"
      :style="eyebrowStyle"
      @blur="editable && onTextChange($event, (val) => $emit('update-eyebrow', val))"
    >
      {{ eyebrow }}
    </p>
    <h1
      :class="{ 'admin-inline-editable': editable }"
      :data-style-key="editable ? titleStyleKey : undefined"
      :contenteditable="editable || undefined"
      :style="titleStyle"
      @blur="editable && onTextChange($event, (val) => $emit('update-title', val))"
    >
      {{ title }}
    </h1>
    <span />
    <div class="page-hero__subtitle"><slot /></div>
  </section>
</template>

<script setup lang="ts">
import { onTextChange } from '@/utils/admin-helpers';

withDefaults(
  defineProps<{
    eyebrow: string;
    title: string;
    eyebrowStyle?: Record<string, string | undefined>;
    titleStyle?: Record<string, string | undefined>;
    editable?: boolean;
    eyebrowStyleKey?: string;
    titleStyleKey?: string;
  }>(),
  { editable: false },
);

defineEmits<{
  (e: 'update-eyebrow', val: string): void;
  (e: 'update-title', val: string): void;
}>();
</script>
