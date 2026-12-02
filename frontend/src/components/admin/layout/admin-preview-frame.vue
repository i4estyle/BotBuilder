<template>
  <div
    ref="previewContainerRef"
    class="admin-preview-container"
    :class="`admin-preview-container--${viewportMode}`"
  >
    <input
      ref="fileInputRef"
      type="file"
      accept="image/*"
      style="display: none"
      @change="onFilePicked"
    />

    <q-dialog v-model="showIconPicker">
      <q-card style="min-width: 320px; border-radius: 14px">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6 text-weight-bold">เลือกไอคอนใหม่</div>
          <q-space />
          <q-btn v-close-popup icon="close" flat round dense />
        </q-card-section>

        <q-card-section class="admin-icon-picker-grid">
          <div
            v-for="iconName in availableIcons"
            :key="iconName"
            class="admin-icon-picker-grid__item"
            @click="selectNewIcon(iconName)"
          >
            <q-icon :name="iconName" size="24px" />
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>

    <div
      ref="previewScaleWrapperRef"
      class="admin-preview-scale-wrapper"
      :style="scaleWrapperStyle"
    >
      <div
        ref="previewScrollRoot"
        :class="[
          'admin-preview-scroll-wrapper',
          `admin-preview-scroll-wrapper--${viewportMode}`,
          'landing-page',
          activePageClass,
        ]"
      >
        <PageSectionRenderer
          editable
          :active-section-id="activeSectionId"
          @select="selectSection"
          @open-icon-picker="openIconPicker"
        />
        <div v-if="visibleNavSections.length === 0" class="admin-preview-empty">
          ทุกส่วนของหน้านี้ถูกซ่อนอยู่ เปิดการแสดงผลได้จากแถบโครงสร้างหน้าด้านซ้าย
        </div>
      </div>
    </div>

    <teleport to="body">
      <div
        v-if="activeInlineEl && !isAnyModalOpen"
        ref="inlineOverlayRef"
        class="admin-active-inline-overlay"
        :style="activeInlineOverlayStyle"
        @pointerdown="onOverlayPointerDown"
      >
        <div
          v-if="inlineElType === 'text'"
          class="admin-text-toolbar"
          style="position: absolute; bottom: calc(100% + 8px); left: 0"
          @pointerdown.stop
        >
          <div
            class="admin-text-toolbar__drag-handle"
            title="ลากย้ายตำแหน่ง"
            @pointerdown.stop="startInlineDrag"
          >
            <q-icon name="open_with" size="12px" />
            <span>ย้าย</span>
          </div>

          <div class="admin-text-toolbar__divider" />
          <button
            class="admin-text-toolbar__btn"
            :class="{ 'admin-text-toolbar__btn--active': inlineElStyle.isBold }"
            title="ตัวหนา"
            @click="toggleInlineBold"
          >
            <strong>B</strong>
          </button>
          <button
            class="admin-text-toolbar__btn"
            :class="{ 'admin-text-toolbar__btn--active': inlineElStyle.isItalic }"
            title="ตัวเอียง"
            @click="toggleInlineItalic"
          >
            <em>I</em>
          </button>

          <div class="admin-text-toolbar__divider" />

          <div class="admin-text-toolbar__size-box">
            <button class="admin-text-toolbar__step-btn" @click="stepInlineFontSize(-2)">
              <q-icon name="remove" size="10px" />
            </button>
            <input
              type="number"
              min="8"
              max="120"
              class="admin-text-toolbar__size-input"
              :value="inlineElStyle.fontSizePx"
              @input="onInlineFontSizeInput"
            />
            <button class="admin-text-toolbar__step-btn" @click="stepInlineFontSize(2)">
              <q-icon name="add" size="10px" />
            </button>
          </div>

          <div class="admin-text-toolbar__divider" />

          <label class="admin-text-toolbar__color-picker-label">
            <input
              type="color"
              class="admin-text-toolbar__color-input"
              :value="inlineElStyle.textColor"
              @input="onInlineColorInput"
            />
            <div
              class="admin-text-toolbar__rainbow-badge"
              :style="{ background: inlineElStyle.textColor }"
            >
              <q-icon name="palette" size="14px" />
            </div>
          </label>
        </div>

        <div
          v-else-if="inlineElType === 'image'"
          class="admin-text-toolbar admin-text-toolbar--image"
          style="position: absolute; bottom: calc(100% + 8px); left: 0"
          @pointerdown.stop
        >
          <div
            class="admin-text-toolbar__drag-handle"
            title="ลากย้ายตำแหน่ง"
            @pointerdown.stop="startInlineDrag"
          >
            <q-icon name="open_with" size="12px" />
            <span>ย้าย</span>
          </div>
          <div class="admin-text-toolbar__divider" />
          <button
            class="admin-free-block__img-upload-btn"
            style="position: relative; top: 0; left: 0"
            @click="triggerImageForActiveInline"
          >
            <q-icon name="photo_camera" size="13px" />
            <span>เปลี่ยนรูป</span>
          </button>
          <template v-if="activeImageSize">
            <div class="admin-text-toolbar__divider" />
            <div
              class="admin-img-size-badge"
              style="
                display: flex;
                align-items: center;
                gap: 4px;
                padding: 2px 8px;
                font-size: 11px;
                font-weight: 600;
                color: #0284c7;
                background: #e0f2fe;
                border-radius: 6px;
              "
            >
              <q-icon name="aspect_ratio" size="13px" />
              <span>ขนาด {{ activeImageSize.width }} × {{ activeImageSize.height }} px</span>
            </div>
          </template>
        </div>

        <div
          v-else-if="inlineElType === 'icon'"
          class="admin-text-toolbar"
          style="position: absolute; bottom: calc(100% + 8px); left: 0"
          @pointerdown.stop
        >
          <div
            class="admin-text-toolbar__drag-handle"
            title="ลากย้ายตำแหน่ง"
            @pointerdown.stop="startInlineDrag"
          >
            <q-icon name="open_with" size="12px" />
            <span>ย้าย</span>
          </div>
          <div class="admin-text-toolbar__divider" />
          <label class="admin-text-toolbar__color-picker-label">
            <input
              type="color"
              class="admin-text-toolbar__color-input"
              :value="inlineElStyle.textColor"
              @input="onInlineColorInput"
            />
            <div class="admin-text-toolbar__rainbow-badge">
              <q-icon name="palette" size="14px" />
            </div>
            <q-tooltip>เปลี่ยนสีไอคอน</q-tooltip>
          </label>
        </div>

        <div class="admin-free-block__actions admin-inline-actions" @pointerdown.stop>
          <button
            class="admin-free-block__btn admin-free-block__btn--confirm"
            @click="confirmActiveInline"
          >
            <q-icon name="check" size="14px" />
            <q-tooltip>เสร็จสิ้น</q-tooltip>
          </button>
          <button
            class="admin-free-block__btn admin-free-block__btn--delete"
            @click="deleteActiveInline"
          >
            <q-icon name="close" size="14px" />
            <q-tooltip>ซ่อนองค์ประกอบ</q-tooltip>
          </button>
        </div>

        <span
          class="admin-free-block__resize-handle admin-free-block__resize-handle--se"
          @pointerdown.stop="onInlineResizeDown($event, 'se')"
        />
        <span
          class="admin-free-block__resize-handle admin-free-block__resize-handle--sw"
          @pointerdown.stop="onInlineResizeDown($event, 'sw')"
        />
        <span
          class="admin-free-block__resize-handle admin-free-block__resize-handle--ne"
          @pointerdown.stop="onInlineResizeDown($event, 'ne')"
        />
        <span
          class="admin-free-block__resize-handle admin-free-block__resize-handle--nw"
          @pointerdown.stop="onInlineResizeDown($event, 'nw')"
        />
      </div>
    </teleport>

    <AdminImageCropper
      v-model="showCropDialog"
      :image-src="cropImageSrc"
      :recommended-width="cropRecommendedWidth"
      :recommended-height="cropRecommendedHeight"
      :block-label="cropBlockLabel"
      @confirm="onCropConfirm"
      @cancel="onCropCancel"
    />
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  watch,
  nextTick,
  computed,
  reactive,
  onMounted,
  onUnmounted,
  type CSSProperties,
} from 'vue';
import { Notify } from 'quasar';
import AdminImageCropper from '@/components/admin/modals/admin-image-cropper.vue';
import PageSectionRenderer from '@/components/landing/page-section-renderer.vue';
import { useWebsiteEditor, type ActivePage } from '@/composables/use-website-editor';
import { uploadImageFile } from '@/utils/upload-helper';

const PAGE_CLASS_MAP: Record<ActivePage, string> = {
  home: '',
  promotions: 'promotions-page',
  courses: 'courses-page',
  resources: 'resources-page',
  about: 'about-page',
};

const {
  activePage,
  header: headerData,
  hero: heroData,
  activityFormats: activityFormatsData,
  courseMatcher: courseMatcherData,
  learningMethod: learningMethodData,
  studentProjects: studentProjectsData,
  parentProof: parentProofData,
  discoveryClass: discoveryClassData,
  promotionsPage: promotionsPageData,
  coursesPage: coursesPageData,
  aboutPage: aboutPageData,
  customBlocks,
  visibleNavSections,
  activeSectionId,
  viewportMode,
  availableIcons,
  imageBlockSizes,
  saveHistorySnapshot,
  setStyleOverride,
  markDirty,
} = useWebsiteEditor();

const activePageClass = computed((): string => PAGE_CLASS_MAP[activePage.value] || '');

function getCustomBlock(id: string) {
  return customBlocks.find((b) => b.id === id);
}

const previewScrollRoot = ref<HTMLElement | null>(null);
const previewContainerRef = ref<HTMLElement | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
let activeImageCallback: ((url: string) => void) | null = null;
const activeImageKey = ref<string>('');

const showCropDialog = ref<boolean>(false);
const cropImageSrc = ref<string>('');
const cropRecommendedWidth = ref<number>(800);
const cropRecommendedHeight = ref<number>(600);
const cropBlockLabel = ref<string>('');

const containerWidth = ref(1200);
let resizeObserver: ResizeObserver | null = null;

function updateContainerWidth(): void {
  if (previewContainerRef.value) {
    containerWidth.value = previewContainerRef.value.clientWidth;
  }
}

const targetWidth = computed((): number => {
  if (viewportMode.value === 'mobile') return 390;
  if (viewportMode.value === 'tablet') return 768;
  return containerWidth.value || 1200;
});

const scaleRatio = computed((): number => {
  if (viewportMode.value === 'desktop') return 1;
  const avail = (containerWidth.value || 1200) - 16;
  if (avail <= 0) return 1;
  return Math.min(1, avail / targetWidth.value);
});

const scaleWrapperStyle = computed<CSSProperties>(() => {
  if (viewportMode.value === 'desktop') {
    return {
      width: '100%',
      height: '100%',
      transform: 'none',
    };
  }
  const ratio = scaleRatio.value;
  return {
    width: `${targetWidth.value}px`,
    height: `${100 / ratio}%`,
    transform: `scale(${ratio})`,
    transformOrigin: 'top center',
  };
});

const showIconPicker = ref(false);
const isAnyModalOpen = computed((): boolean => showCropDialog.value || showIconPicker.value);
let activeIconCallback: ((iconName: string) => void) | null = null;

function openIconPicker(callback: (iconName: string) => void): void {
  activeInlineEl.value = null;
  activeIconCallback = callback;
  showIconPicker.value = true;
}

function selectNewIcon(iconName: string): void {
  if (activeIconCallback) {
    saveHistorySnapshot();
    activeIconCallback(iconName);
    markDirty();
  }
  showIconPicker.value = false;
}

function selectSection(sectionId: string): void {
  activeSectionId.value = sectionId;
}

function triggerImageUpload(callback: (url: string) => void, imageKey?: string): void {
  activeImageCallback = callback;
  if (imageKey) {
    activeImageKey.value = imageKey;
  }
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
    fileInputRef.value.click();
  }
}

function onFilePicked(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0] && activeImageCallback) {
    const file = target.files[0];
    cropImageSrc.value = URL.createObjectURL(file);

    const activeEl = activeInlineEl.value;
    const keyEl = activeImageKey.value
      ? document.querySelector<HTMLElement>(`[data-image-key="${activeImageKey.value}"]`)
      : null;
    const targetEl = activeEl || keyEl;

    let targetW = 0;
    let targetH = 0;

    if (targetEl) {
      const imgEl =
        targetEl.querySelector('img') || (targetEl instanceof HTMLImageElement ? targetEl : null);
      const measuredEl = imgEl || targetEl;

      const styleW = parseFloat(measuredEl.style.width || targetEl.style.width);
      const styleH = parseFloat(measuredEl.style.height || targetEl.style.height);

      if (!isNaN(styleW) && styleW > 0 && !isNaN(styleH) && styleH > 0) {
        targetW = Math.round(styleW);
        targetH = Math.round(styleH);
      } else {
        const rect = measuredEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const ratio = scaleRatio.value || 1;
          targetW = Math.round(rect.width / ratio);
          targetH = Math.round(rect.height / ratio);
        }
      }
    }

    const spec = activeImageKey.value ? imageBlockSizes[activeImageKey.value] : undefined;

    if (targetW > 0 && targetH > 0) {
      cropRecommendedWidth.value = targetW;
      cropRecommendedHeight.value = targetH;
      cropBlockLabel.value = spec?.label || 'ปรับขนาดรูปภาพ';
    } else if (spec) {
      cropRecommendedWidth.value = spec.width;
      cropRecommendedHeight.value = spec.height;
      cropBlockLabel.value = spec.label;
    } else {
      cropRecommendedWidth.value = 800;
      cropRecommendedHeight.value = 600;
      cropBlockLabel.value = 'รูปภาพ';
    }

    showCropDialog.value = true;
  }
}

function releaseCropImage(): void {
  if (cropImageSrc.value.startsWith('blob:')) URL.revokeObjectURL(cropImageSrc.value);
  cropImageSrc.value = '';
}

async function onCropConfirm(croppedDataUrl: string): Promise<void> {
  if (activeImageCallback) {
    saveHistorySnapshot();
    try {
      const uploadedUrl = await uploadImageFile(croppedDataUrl);
      activeImageCallback(uploadedUrl);
      markDirty();
    } catch (err: unknown) {
      console.error('Failed to upload image:', err);
      Notify.create({
        type: 'negative',
        icon: 'error',
        message: 'อัปโหลดรูปภาพไม่สำเร็จ',
        caption: 'กรุณาตรวจสอบการเชื่อมต่อหรือขนาดไฟล์ แล้วลองใหม่อีกครั้ง',
        position: 'top',
      });
    }
  }
  showCropDialog.value = false;
  activeImageCallback = null;
  activeImageKey.value = '';
  releaseCropImage();
}

function onCropCancel(): void {
  showCropDialog.value = false;
  activeImageCallback = null;
  activeImageKey.value = '';
  releaseCropImage();
}

const activeInlineEl = ref<HTMLElement | null>(null);
const inlineOverlayRef = ref<HTMLElement | null>(null);
const inlineElType = ref<'text' | 'image' | 'icon'>('text');
const inlineOverlayPos = reactive({ top: 0, left: 0, width: 0, height: 0 });
const inlineElDimensions = reactive({ width: 0, height: 0 });

const inlineElStyle = reactive({
  fontSizePx: 16,
  textColor: '#1e293b',
  isBold: false,
  isItalic: false,
});

function colorToHex(color: string): string {
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;

  const rgbMatch = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!rgbMatch) return '#1e293b';

  return [rgbMatch[1], rgbMatch[2], rgbMatch[3]]
    .map((channel) =>
      Math.max(0, Math.min(255, Number(channel)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .padStart(6, '0')
    .replace(/^/, '#');
}

function syncInlineElStyle(el: HTMLElement): void {
  const comp = window.getComputedStyle(el);
  const parsedSize = parseInt(comp.fontSize, 10);
  const parsedWeight = parseInt(comp.fontWeight, 10);
  const fontSize = isNaN(parsedSize) ? 16 : parsedSize;
  const textColor = colorToHex(comp.color || '#1e293b');

  inlineElStyle.fontSizePx = fontSize;
  inlineElStyle.textColor = textColor;
  inlineElStyle.isBold =
    comp.fontWeight === 'bold' || (!isNaN(parsedWeight) && parsedWeight >= 700);
  inlineElStyle.isItalic = comp.fontStyle === 'italic';
  el.style.setProperty('--admin-inline-active-color', textColor);
  el.style.setProperty('--admin-inline-active-font-size', `${fontSize}px`);
}

function updateInlineOverlayPos(): void {
  if (!activeInlineEl.value) return;
  const rect = activeInlineEl.value.getBoundingClientRect();
  inlineOverlayPos.top = rect.top;
  inlineOverlayPos.left = rect.left;
  inlineOverlayPos.width = rect.width;
  inlineOverlayPos.height = rect.height;

  if (inlineOverlayRef.value) {
    inlineOverlayRef.value.style.top = `${rect.top}px`;
    inlineOverlayRef.value.style.left = `${rect.left}px`;
    inlineOverlayRef.value.style.width = `${rect.width}px`;
    inlineOverlayRef.value.style.height = `${rect.height}px`;
  }

  const ratio = scaleRatio.value || 1;
  const targetEl =
    activeInlineEl.value.querySelector<HTMLImageElement>('img') ||
    (activeInlineEl.value instanceof HTMLImageElement
      ? activeInlineEl.value
      : activeInlineEl.value);
  const targetRect = targetEl.getBoundingClientRect();

  if (targetRect.width > 0 && targetRect.height > 0) {
    inlineElDimensions.width = Math.round(targetRect.width / ratio);
    inlineElDimensions.height = Math.round(targetRect.height / ratio);
  }

  syncInlineElStyle(activeInlineEl.value);
}

const activeInlineOverlayStyle = computed<CSSProperties>(() => {
  const isNonText = inlineElType.value !== 'text';
  return {
    position: 'fixed',
    top: `${inlineOverlayPos.top}px`,
    left: `${inlineOverlayPos.left}px`,
    width: `${inlineOverlayPos.width}px`,
    height: `${inlineOverlayPos.height}px`,
    border: '1.5px solid #16a34a',
    borderRadius: '6px',
    boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.9), 0 0 0 4px rgba(22, 163, 74, 0.2)',
    pointerEvents: isNonText ? 'auto' : 'none',
    cursor: isNonText ? 'grab' : 'default',
    willChange: 'transform',
    zIndex: 99990,
  };
});

watch(activeInlineEl, (newEl, oldEl) => {
  oldEl?.classList.remove('admin-inline-editable--active');
  if (newEl?.classList.contains('admin-inline-editable')) {
    newEl.classList.add('admin-inline-editable--active');
  }
});

function onOverlayPointerDown(e: PointerEvent): void {
  const target = e.target as HTMLElement | null;
  if (
    target?.closest('.admin-text-toolbar') ||
    target?.closest('.admin-free-block__actions') ||
    target?.closest('.admin-free-block__resize-handle')
  ) {
    return;
  }
  startInlineDrag(e);
}

let inlineResizeRafId: number | null = null;

function startInlineDrag(e: PointerEvent): void {
  if (!activeInlineEl.value) return;
  e.preventDefault();
  saveHistorySnapshot();
  const targetEl = activeInlineEl.value;
  const overlayEl = inlineOverlayRef.value;
  const pointerTarget = e.target as HTMLElement;

  pointerTarget.setPointerCapture(e.pointerId);

  const startX = e.clientX;
  const startY = e.clientY;
  let latestX = e.clientX;
  let latestY = e.clientY;
  let rafId: number | null = null;

  const parentEl = targetEl.parentElement;
  const origTransition = targetEl.style.transition;
  const origParentTransition = parentEl ? parentEl.style.transition : '';

  targetEl.style.transition = 'none';
  targetEl.style.willChange = 'transform';
  if (parentEl) parentEl.style.transition = 'none';

  const elMatrix = new DOMMatrix(window.getComputedStyle(targetEl).transform);
  const initElDx = elMatrix.m41;
  const initElDy = elMatrix.m42;

  const ratio = viewportMode.value === 'desktop' ? 1 : scaleRatio.value || 1;

  function renderDrag(): void {
    rafId = null;
    const screenDx = latestX - startX;
    const screenDy = latestY - startY;
    const dx = screenDx / ratio;
    const dy = screenDy / ratio;

    targetEl.style.transform = `translate3d(${initElDx + dx}px, ${initElDy + dy}px, 0)`;

    const ov = inlineOverlayRef.value ?? overlayEl;
    if (ov) ov.style.transform = `translate3d(${screenDx}px, ${screenDy}px, 0)`;
  }

  function onMove(ev: PointerEvent): void {
    ev.preventDefault();
    latestX = ev.clientX;
    latestY = ev.clientY;
    if (rafId === null) rafId = requestAnimationFrame(renderDrag);
  }

  function onUp(ev: PointerEvent): void {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    pointerTarget.releasePointerCapture(ev.pointerId);
    targetEl.style.willChange = '';
    targetEl.style.transition = origTransition;
    if (parentEl) parentEl.style.transition = origParentTransition;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);

    const ov = inlineOverlayRef.value ?? overlayEl;
    if (ov) ov.style.transform = '';

    const finalRect = targetEl.getBoundingClientRect();
    inlineOverlayPos.top = finalRect.top;
    inlineOverlayPos.left = finalRect.left;
    inlineOverlayPos.width = finalRect.width;
    inlineOverlayPos.height = finalRect.height;

    const finalMatrix = new DOMMatrix(window.getComputedStyle(targetEl).transform);
    const k = getActiveInlineKey();
    if (k) {
      setStyleOverride(k, {
        transformX: Math.round(finalMatrix.m41),
        transformY: Math.round(finalMatrix.m42),
      });
    }

    saveHistorySnapshot();
  }

  window.addEventListener('pointermove', onMove, { passive: false });
  window.addEventListener('pointerup', onUp);
}

function onInlineResizeDown(e: PointerEvent, corner: string): void {
  if (!activeInlineEl.value) return;
  e.preventDefault();
  saveHistorySnapshot();
  const targetEl = activeInlineEl.value;
  const resizeTarget = e.target as HTMLElement | null;
  resizeTarget?.setPointerCapture?.(e.pointerId);

  const startX = e.clientX;
  const startY = e.clientY;
  let latestX = e.clientX;
  let latestY = e.clientY;
  const startW = targetEl.offsetWidth;
  const startH = targetEl.offsetHeight;

  targetEl.style.willChange = 'width, height';
  const ratio = viewportMode.value === 'desktop' ? 1 : scaleRatio.value || 1;

  function renderInlineResize(): void {
    inlineResizeRafId = null;
    const dx = (latestX - startX) / ratio;
    const dy = (latestY - startY) / ratio;

    let newW = startW;
    let newH = startH;

    if (corner.includes('e')) newW = Math.max(30, startW + dx);
    if (corner.includes('w')) newW = Math.max(30, startW - dx);
    if (corner.includes('s')) newH = Math.max(20, startH + dy);
    if (corner.includes('n')) newH = Math.max(20, startH - dy);

    targetEl.style.width = `${newW}px`;
    targetEl.style.height = `${newH}px`;

    inlineElDimensions.width = Math.round(newW);
    inlineElDimensions.height = Math.round(newH);

    const rect = targetEl.getBoundingClientRect();
    inlineOverlayPos.top = rect.top;
    inlineOverlayPos.left = rect.left;
    inlineOverlayPos.width = rect.width;
    inlineOverlayPos.height = rect.height;

    if (inlineOverlayRef.value) {
      inlineOverlayRef.value.style.top = `${rect.top}px`;
      inlineOverlayRef.value.style.left = `${rect.left}px`;
      inlineOverlayRef.value.style.width = `${rect.width}px`;
      inlineOverlayRef.value.style.height = `${rect.height}px`;
    }
  }

  function onPointerMove(moveEvent: PointerEvent): void {
    moveEvent.preventDefault();
    latestX = moveEvent.clientX;
    latestY = moveEvent.clientY;

    if (inlineResizeRafId === null) {
      inlineResizeRafId = requestAnimationFrame(renderInlineResize);
    }
  }

  function onPointerUp(upEvent: PointerEvent): void {
    if (inlineResizeRafId !== null) {
      cancelAnimationFrame(inlineResizeRafId);
      inlineResizeRafId = null;
    }

    resizeTarget?.releasePointerCapture?.(upEvent.pointerId);
    targetEl.style.willChange = '';

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);

    const k = getActiveInlineKey();
    if (k) {
      setStyleOverride(k, {
        width: targetEl.style.width,
        height: targetEl.style.height,
      });
    }

    updateInlineOverlayPos();
  }

  window.addEventListener('pointermove', onPointerMove, { passive: false });
  window.addEventListener('pointerup', onPointerUp);
}

function getActiveInlineKey(): string {
  if (!activeInlineEl.value) return '';
  return (
    activeInlineEl.value.getAttribute('data-style-key') ||
    activeInlineEl.value.getAttribute('data-image-key') ||
    activeInlineEl.value.closest('[data-style-key]')?.getAttribute('data-style-key') ||
    activeInlineEl.value.closest('[data-image-key]')?.getAttribute('data-image-key') ||
    ''
  );
}

function toggleInlineBold(): void {
  if (!activeInlineEl.value) return;
  saveHistorySnapshot();
  inlineElStyle.isBold = !inlineElStyle.isBold;
  const k = getActiveInlineKey();
  if (k) setStyleOverride(k, { isBold: inlineElStyle.isBold });
  void nextTick(() => {
    if (activeInlineEl.value) syncInlineElStyle(activeInlineEl.value);
  });
}

function toggleInlineItalic(): void {
  if (!activeInlineEl.value) return;
  saveHistorySnapshot();
  inlineElStyle.isItalic = !inlineElStyle.isItalic;
  const k = getActiveInlineKey();
  if (k) setStyleOverride(k, { isItalic: inlineElStyle.isItalic });
  void nextTick(() => {
    if (activeInlineEl.value) syncInlineElStyle(activeInlineEl.value);
  });
}

function stepInlineFontSize(delta: number): void {
  if (!activeInlineEl.value) return;
  saveHistorySnapshot();
  const current = inlineElStyle.fontSizePx || 16;
  const newSize = Math.min(120, Math.max(8, current + delta));
  inlineElStyle.fontSizePx = newSize;
  const k = getActiveInlineKey();
  if (k) setStyleOverride(k, { fontSizePx: newSize });
  void nextTick(updateInlineOverlayPos);
}

function onInlineFontSizeInput(e: Event): void {
  const target = e.target as HTMLInputElement;
  const val = parseInt(target.value, 10);
  if (!isNaN(val) && activeInlineEl.value) {
    saveHistorySnapshot();
    const clamped = Math.min(120, Math.max(8, val));
    inlineElStyle.fontSizePx = clamped;
    const k = getActiveInlineKey();
    if (k) setStyleOverride(k, { fontSizePx: clamped });
    void nextTick(updateInlineOverlayPos);
  }
}

function onInlineColorInput(e: Event): void {
  const target = e.target as HTMLInputElement;
  if (target.value && activeInlineEl.value) {
    saveHistorySnapshot();
    inlineElStyle.textColor = target.value;
    const k = getActiveInlineKey();
    if (k) setStyleOverride(k, { textColor: target.value });
    activeInlineEl.value.style.setProperty('--admin-inline-active-color', target.value);
  }
}

const activeImageSize = computed(() => {
  if (!activeInlineEl.value || inlineElType.value !== 'image') return null;
  if (inlineElDimensions.width > 0 && inlineElDimensions.height > 0) {
    return {
      width: inlineElDimensions.width,
      height: inlineElDimensions.height,
      label: 'ขนาดปัจจุบัน',
    };
  }
  const key =
    activeInlineEl.value.getAttribute('data-image-key') ||
    activeInlineEl.value.closest('[data-image-key]')?.getAttribute('data-image-key');
  if (key && imageBlockSizes[key]) {
    return imageBlockSizes[key];
  }
  return null;
});

function applyUploadedImageByKey(key: string | null, targetEl: HTMLElement, url: string): void {
  switch (key) {
    case 'header.logo':
      headerData.logo = url;
      return;
    case 'hero.image':
      heroData.image = url;
      return;
    case 'courseMatcher.photo':
      courseMatcherData.photo = url;
      return;
    case 'learningMethod.photo':
      learningMethodData.photo = url;
      return;
    case 'studentProjects.feature':
      studentProjectsData.feature.image = url;
      return;
    case 'studentProjects.stack1':
      studentProjectsData.stack1.image = url;
      return;
    case 'studentProjects.stack2':
      studentProjectsData.stack2.image = url;
      return;
    case 'parentProof.photo1':
      parentProofData.photo1 = url;
      return;
    case 'parentProof.photo2':
      parentProofData.photo2 = url;
      return;
    case 'parentProof.photo3':
      parentProofData.photo3 = url;
      return;
    case 'discoveryClass.photo':
      discoveryClassData.photo = url;
      return;
    case 'aboutPage.image':
      aboutPageData.image = url;
      return;
    case 'activityFormats.item': {
      const idxAttr = targetEl.getAttribute('data-image-index');
      if (idxAttr !== null) {
        const idx = parseInt(idxAttr, 10);
        if (activityFormatsData.items[idx]) {
          activityFormatsData.items[idx].image = url;
        }
      }
      return;
    }
    case 'promotionsPage.item': {
      const pIdxAttr = targetEl.getAttribute('data-promo-index');
      if (pIdxAttr !== null) {
        const pIdx = parseInt(pIdxAttr, 10);
        if (promotionsPageData.items[pIdx]) {
          promotionsPageData.items[pIdx].image = url;
        }
      }
      return;
    }
    case 'coursesPage.item': {
      const cIdxAttr = targetEl.getAttribute('data-course-index');
      if (cIdxAttr !== null) {
        const cIdx = parseInt(cIdxAttr, 10);
        if (coursesPageData.items[cIdx]) {
          coursesPageData.items[cIdx].image = url;
        }
      }
      return;
    }
    case 'customBlock': {
      const bId = targetEl.getAttribute('data-block-id');
      if (bId) {
        const cb = getCustomBlock(bId);
        if (cb) cb.image = url;
      }
      return;
    }
    default:
      return;
  }
}

function triggerImageForActiveInline(): void {
  const el = activeInlineEl.value;
  if (!el) return;

  const targetEl = el.getAttribute('data-image-key')
    ? el
    : el.closest<HTMLElement>('[data-image-key]') || el;
  const key = targetEl.getAttribute('data-image-key');

  triggerImageUpload((url) => {
    applyUploadedImageByKey(key, targetEl, url);
    void nextTick(() => {
      updateInlineOverlayPos();
    });
  }, key || undefined);
}

function confirmActiveInline(): void {
  if (activeInlineEl.value?.isContentEditable) {
    activeInlineEl.value.blur();
  }
  activeInlineEl.value?.classList.remove('admin-inline-editable--active');
  activeInlineEl.value = null;
}

function deleteActiveInline(): void {
  if (activeInlineEl.value) {
    saveHistorySnapshot();
    const k = getActiveInlineKey();
    if (k) setStyleOverride(k, { display: 'none' });
  }
  activeInlineEl.value?.classList.remove('admin-inline-editable--active');
  activeInlineEl.value = null;
}

function handleGlobalPointerDown(e: PointerEvent): void {
  const target = e.target as HTMLElement | null;
  if (!target) return;

  const inlineTarget = target.closest<HTMLElement>(
    '.admin-inline-editable, .admin-image-hover-trigger, .admin-icon-clickable',
  );

  if (inlineTarget) {
    if (inlineTarget !== activeInlineEl.value) {
      if (activeInlineEl.value) {
        confirmActiveInline();
      }
      saveHistorySnapshot();
    }
    activeInlineEl.value?.classList.remove('admin-inline-editable--active');
    if (inlineTarget.classList.contains('admin-inline-editable')) {
      syncInlineElStyle(inlineTarget);
    }
    activeInlineEl.value = inlineTarget;

    if (inlineTarget.classList.contains('admin-image-hover-trigger')) {
      inlineElType.value = 'image';
    } else if (inlineTarget.classList.contains('admin-icon-clickable')) {
      inlineElType.value = 'icon';
    } else {
      inlineElType.value = 'text';
    }
    updateInlineOverlayPos();

    if (inlineElType.value !== 'text') {
      startInlineDrag(e);
    }
  } else if (!target.closest('.admin-active-inline-overlay, .admin-text-toolbar')) {
    confirmActiveInline();
  }
}

function handleEscapeKey(e: KeyboardEvent): void {
  if (e.key === 'Escape' && activeInlineEl.value) {
    confirmActiveInline();
  }
}

watch(
  activeSectionId,
  async (newSectionId) => {
    if (!newSectionId || !previewScrollRoot.value) return;
    await nextTick();
    const target = previewScrollRoot.value.querySelector<HTMLElement>(
      `#preview-section-${newSectionId}`,
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },
  { immediate: true },
);

onMounted(() => {
  window.addEventListener('pointerdown', handleGlobalPointerDown);
  window.addEventListener('keydown', handleEscapeKey);
  window.addEventListener('scroll', updateInlineOverlayPos, true);

  if (previewContainerRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      updateContainerWidth();
      updateInlineOverlayPos();
    });
    resizeObserver.observe(previewContainerRef.value);
  }
  updateContainerWidth();
});

onUnmounted(() => {
  window.removeEventListener('pointerdown', handleGlobalPointerDown);
  window.removeEventListener('keydown', handleEscapeKey);
  window.removeEventListener('scroll', updateInlineOverlayPos, true);
  resizeObserver?.disconnect();
  resizeObserver = null;
  releaseCropImage();
});
</script>
