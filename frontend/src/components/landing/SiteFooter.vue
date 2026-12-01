<template>
  <footer class="site-footer">
    <div class="site-footer__brand">
      <h2 :style="getStyleOverride('footer.brandTitle')">
        {{ footerData.brandTitle || 'BOTBUILDER THAILAND' }}
      </h2>
      <p :style="getStyleOverride('footer.brandText')">
        {{
          footerData.brandText ||
          'สถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก ที่เชื่อว่าการเรียนรู้ที่ดีที่สุดคือการสร้างสรรค์ด้วยมือของตัวเอง'
        }}
      </p>
    </div>
    <div>
      <h3 :style="getStyleOverride('footer.quickLinks')">
        {{ footerData.quickLinks || 'ลิงก์ด่วน' }}
      </h3>
      <RouterLink to="/courses" :style="getStyleOverride('footer.courses')">{{
        footerData.courses || 'คอร์สเรียน'
      }}</RouterLink>
      <RouterLink to="/bangsaen">สาขาบางแสน ชลบุรี</RouterLink>
      <RouterLink to="/sriracha">สาขาศรีราชา ชลบุรี</RouterLink>
      <RouterLink to="/about-us" :style="getStyleOverride('footer.aboutUs')">{{
        footerData.aboutUs || 'เกี่ยวกับเรา'
      }}</RouterLink>
      <RouterLink to="/resources" :style="getStyleOverride('footer.resources')">{{
        footerData.resources || 'คลังความรู้'
      }}</RouterLink>
    </div>
    <div>
      <h3 :style="getStyleOverride('footer.support')">{{ footerData.support || 'ช่วยเหลือ' }}</h3>
      <RouterLink to="/promotions" :style="getStyleOverride('footer.promotion')">{{
        footerData.promotion || 'โปรโมชั่น'
      }}</RouterLink>
      <a href="https://line.me/R/ti/p/@botbuilderthailand" target="_blank" rel="noopener noreferrer"
        >LINE OA: @botbuilderthailand</a
      >
      <a href="mailto:hello@botbuilder.co.th">hello@botbuilder.co.th</a>
      <RouterLink to="/privacy-policy">นโยบายความเป็นส่วนตัว</RouterLink>
    </div>
    <p class="site-footer__copyright" :style="getStyleOverride('footer.copyright')">
      {{ footerData.copyright || '© 2026 BotBuilder Thailand. All rights reserved.' }}
    </p>
    <AdminSectionBlockLayer section-id="footer" />
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';

const { footer: footerData, getStyleOverride } = useWebsiteEditor();
</script>
