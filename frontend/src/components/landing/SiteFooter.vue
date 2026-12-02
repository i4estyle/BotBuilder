<template>
  <footer
    :id="editable ? 'preview-section-footer' : undefined"
    class="site-footer"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'footer')"
  >
    <div class="site-footer__brand">
      <h2
        data-style-key="footer.brandTitle"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('footer.brandTitle')"
        @blur="editable && onTextChange($event, (val) => (footerData.brandTitle = val))"
      >
        {{ footerData.brandTitle || 'BOTBUILDER THAILAND' }}
      </h2>
      <p
        data-style-key="footer.brandText"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('footer.brandText')"
        @blur="editable && onTextChange($event, (val) => (footerData.brandText = val))"
      >
        {{ footerData.brandText }}
      </p>
    </div>

    <div>
      <h3
        data-style-key="footer.quickLinks"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('footer.quickLinks')"
        @blur="editable && onTextChange($event, (val) => (footerData.quickLinks = val))"
      >
        {{ footerData.quickLinks || 'ลิงก์ด่วน' }}
      </h3>
      <template v-if="editable">
        <a
          v-for="link in quickLinkItems"
          :key="link.key"
          href="javascript:void(0)"
          :data-style-key="`footer.${link.key}`"
          contenteditable="true"
          class="admin-inline-editable"
          :style="getStyleOverride(`footer.${link.key}`)"
          @click.prevent
          @blur="(e) => onTextChange(e, (val) => (footerData[link.key] = val))"
          >{{ footerData[link.key] || link.fallback }}</a
        >
      </template>
      <template v-else>
        <RouterLink
          v-for="link in quickLinkItems"
          :key="link.key"
          :to="link.to"
          :style="getStyleOverride(`footer.${link.key}`)"
          >{{ footerData[link.key] || link.fallback }}</RouterLink
        >
      </template>
    </div>

    <div>
      <h3
        data-style-key="footer.support"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('footer.support')"
        @blur="editable && onTextChange($event, (val) => (footerData.support = val))"
      >
        {{ footerData.support || 'ช่วยเหลือ' }}
      </h3>
      <template v-if="editable">
        <a
          href="javascript:void(0)"
          data-style-key="footer.promotion"
          contenteditable="true"
          class="admin-inline-editable"
          :style="getStyleOverride('footer.promotion')"
          @click.prevent
          @blur="(e) => onTextChange(e, (val) => (footerData.promotion = val))"
          >{{ footerData.promotion || 'โปรโมชั่น' }}</a
        >
        <a
          href="javascript:void(0)"
          data-style-key="footer.lineLabel"
          contenteditable="true"
          class="admin-inline-editable"
          :style="getStyleOverride('footer.lineLabel')"
          @click.prevent
          @blur="(e) => onTextChange(e, (val) => (footerData.lineLabel = val))"
          >{{ footerData.lineLabel || 'LINE OA: @botbuilderthailand' }}</a
        >
        <a
          href="javascript:void(0)"
          data-style-key="footer.privacyLabel"
          contenteditable="true"
          class="admin-inline-editable"
          :style="getStyleOverride('footer.privacyLabel')"
          @click.prevent
          @blur="(e) => onTextChange(e, (val) => (footerData.privacyLabel = val))"
          >{{ footerData.privacyLabel || 'นโยบายความเป็นส่วนตัว' }}</a
        >
      </template>
      <template v-else>
        <RouterLink to="/promotions" :style="getStyleOverride('footer.promotion')">{{
          footerData.promotion || 'โปรโมชั่น'
        }}</RouterLink>
        <a
          href="https://line.me/R/ti/p/@botbuilderthailand"
          target="_blank"
          rel="noopener noreferrer"
          :style="getStyleOverride('footer.lineLabel')"
          >{{ footerData.lineLabel || 'LINE OA: @botbuilderthailand' }}</a
        >
        <RouterLink to="/privacy-policy" :style="getStyleOverride('footer.privacyLabel')">{{
          footerData.privacyLabel || 'นโยบายความเป็นส่วนตัว'
        }}</RouterLink>
      </template>
    </div>

    <p
      data-style-key="footer.copyright"
      :contenteditable="editable || undefined"
      class="site-footer__copyright"
      :class="{ 'admin-inline-editable': editable }"
      :style="getStyleOverride('footer.copyright')"
      @blur="editable && onTextChange($event, (val) => (footerData.copyright = val))"
    >
      {{ footerData.copyright || '© 2026 BotBuilder Thailand. All rights reserved.' }}
    </p>
    <AdminSectionBlockLayer section-id="footer" />
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor, type FooterState } from '@/composables/use-website-editor';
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

const quickLinkItems: Array<{ key: keyof FooterState; to: string; fallback: string }> = [
  { key: 'courses', to: '/courses', fallback: 'คอร์สเรียน' },
  { key: 'bangsaenLabel', to: '/bangsaen', fallback: 'สาขาบางแสน ชลบุรี' },
  { key: 'srirachaLabel', to: '/sriracha', fallback: 'สาขาศรีราชา ชลบุรี' },
  { key: 'aboutUs', to: '/about-us', fallback: 'เกี่ยวกับเรา' },
  { key: 'resources', to: '/resources', fallback: 'คลังความรู้' },
];

const { footer: footerData, getStyleOverride } = useWebsiteEditor();
</script>
