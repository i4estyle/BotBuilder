<template>
  <div class="faq__intro" data-reveal>
    <p class="section-kicker">PARENT FAQ</p>
    <h2>คำถามที่พบบ่อยก่อนเริ่มเรียนต่อหุ่นยนต์และเขียนโค้ด</h2>
    <p>เรื่องที่ผู้ปกครองมักสงสัยก่อนพาเด็ก ๆ มาลองสร้าง คิด และเขียนโค้ดจริงที่ BotBuilder</p>
  </div>
  <div class="faq__items" data-reveal>
    <article
      v-for="(item, index) in faqItems"
      :key="item.question"
      class="faq__item"
      :class="{ 'is-open': openItemIndex === index }"
    >
      <button
        type="button"
        class="faq__question"
        :aria-expanded="openItemIndex === index"
        @click="toggleItem(index)"
      >
        <strong>{{ item.question }}</strong
        ><i aria-hidden="true" />
      </button>
      <div class="faq__answer">
        <p>{{ item.answer }}</p>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import faqData from '@/data/seo-faq.json';
import type { SeoFaqItem } from '@/data/seo-types';

const faqItems: SeoFaqItem[] = faqData;
const openItemIndex = ref<number | null>(null);

function toggleItem(index: number): void {
  openItemIndex.value = openItemIndex.value === index ? null : index;
}
</script>
