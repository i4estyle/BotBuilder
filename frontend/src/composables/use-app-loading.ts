import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  APP_CONTENT_READY_EVENT,
  APP_LOADING_COMPLETE_EVENT,
  LOADING_CONFIG,
} from '@/constants/loading-constants';
import type {
  LoadingLocale,
  LoadingMilestone,
  LoadingPhase,
  LoadingStepStatus,
  UseAppLoadingReturn,
} from '@/types/loading.types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function resolveInitialLocale(): LoadingLocale {
  try {
    const stored = window.localStorage.getItem(LOADING_CONFIG.localeStorageKey);
    if (stored === 'en-US' || stored === 'th-TH') return stored;
  } catch {
    return LOADING_CONFIG.defaultLocale;
  }
  return LOADING_CONFIG.defaultLocale;
}

function extractLocaleFromEvent(event: Event): LoadingLocale | null {
  if (!(event instanceof CustomEvent)) return null;
  const detail: unknown = event.detail;
  if (typeof detail !== 'object' || detail === null || !('locale' in detail)) return null;
  const candidate = (detail as { locale?: unknown }).locale;
  if (candidate === 'en-US' || candidate === 'th-TH') return candidate;
  return null;
}

export function useAppLoading(): UseAppLoadingReturn {
  const route = useRoute();
  const surfaceRef = ref<HTMLElement | null>(null);
  const currentProgress = ref(0);
  const phase = ref<LoadingPhase>('loading');
  const isVisible = ref(true);
  const locale = ref<LoadingLocale>(resolveInitialLocale());
  const hoveredStepCode = ref<string | null>(null);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isInteractivePointer =
    !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const fadeDurationMs = reducedMotion ? 0 : LOADING_CONFIG.fadeDurationMs;

  let contentReady = !LOADING_CONFIG.contentRoutes.includes(route.path);
  let animationFrameId: number | undefined;
  let finishTimer: number | undefined;
  let completionStartedAt: number | undefined;
  let completionStartedProgress = 0;

  let targetPx = 50;
  let targetPy = 50;
  let currentPx = 50;
  let currentPy = 50;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let targetShiftX = 0;
  let targetShiftY = 0;
  let currentShiftX = 0;
  let currentShiftY = 0;
  let targetPointerOpacity = 0;
  let currentPointerOpacity = 0;

  const isEnglish = computed((): boolean => locale.value === 'en-US');

  const roundedProgress = computed((): number => Math.round(currentProgress.value));

  const formattedPercent = computed((): string => String(roundedProgress.value).padStart(2, '0'));

  const ringDashOffset = computed((): number => {
    const ratio = clamp(currentProgress.value / 100, 0, 1);
    return LOADING_CONFIG.motion.ringCircumference * (1 - ratio);
  });

  const badgeText = computed((): string =>
    isEnglish.value ? LOADING_CONFIG.badgeTextEn : LOADING_CONFIG.badgeTextTh,
  );

  const ariaLabel = computed((): string =>
    isEnglish.value ? LOADING_CONFIG.ariaLabelEn : LOADING_CONFIG.ariaLabelTh,
  );

  const progressAriaLabel = computed((): string =>
    isEnglish.value ? LOADING_CONFIG.progressAriaLabelEn : LOADING_CONFIG.progressAriaLabelTh,
  );

  const milestones = computed((): readonly LoadingMilestone[] => {
    const english = isEnglish.value;
    const isFinished =
      phase.value === 'completing' || phase.value === 'done' || currentProgress.value >= 100;
    const foundIndex = LOADING_CONFIG.steps.findIndex(
      (step) => currentProgress.value <= step.threshold,
    );
    const activeIndex = foundIndex === -1 ? LOADING_CONFIG.steps.length - 1 : foundIndex;

    return LOADING_CONFIG.steps.map((step, index): LoadingMilestone => {
      let status: LoadingStepStatus;
      if (isFinished || index < activeIndex) {
        status = 'completed';
      } else if (index === activeIndex) {
        status = 'active';
      } else {
        status = 'pending';
      }

      return {
        code: step.code,
        shortLabel: english ? step.shortLabelEn : step.shortLabelTh,
        detailLabel: english ? step.labelEn : step.labelTh,
        threshold: step.threshold,
        status,
      };
    });
  });

  const hoveredMilestone = computed((): LoadingMilestone | undefined => {
    if (hoveredStepCode.value === null) return undefined;
    return milestones.value.find((item) => item.code === hoveredStepCode.value);
  });

  const activeMilestone = computed(
    (): LoadingMilestone | undefined =>
      milestones.value.find((item) => item.status === 'active') ??
      milestones.value[milestones.value.length - 1],
  );

  const isPreviewingStep = computed((): boolean => hoveredMilestone.value !== undefined);

  const displayedStepLabel = computed(
    (): string => hoveredMilestone.value?.detailLabel ?? activeMilestone.value?.detailLabel ?? '',
  );

  const setHoveredStep = (code: string | null): void => {
    hoveredStepCode.value = code;
  };

  const applyPointerVars = (reset: boolean): void => {
    const element = surfaceRef.value;
    if (!element) return;

    if (reset) {
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
      element.style.setProperty('--shift-x', '0px');
      element.style.setProperty('--shift-y', '0px');
      element.style.setProperty('--pointer-opacity', '0');
      return;
    }

    const lerp = LOADING_CONFIG.motion.pointerLerp;
    currentPx += (targetPx - currentPx) * lerp;
    currentPy += (targetPy - currentPy) * lerp;
    currentTiltX += (targetTiltX - currentTiltX) * lerp;
    currentTiltY += (targetTiltY - currentTiltY) * lerp;
    currentShiftX += (targetShiftX - currentShiftX) * lerp;
    currentShiftY += (targetShiftY - currentShiftY) * lerp;
    currentPointerOpacity += (targetPointerOpacity - currentPointerOpacity) * lerp;

    element.style.setProperty('--pointer-x', `${currentPx.toFixed(2)}%`);
    element.style.setProperty('--pointer-y', `${currentPy.toFixed(2)}%`);
    element.style.setProperty('--tilt-x', `${currentTiltX.toFixed(3)}deg`);
    element.style.setProperty('--tilt-y', `${currentTiltY.toFixed(3)}deg`);
    element.style.setProperty('--shift-x', `${currentShiftX.toFixed(2)}px`);
    element.style.setProperty('--shift-y', `${currentShiftY.toFixed(2)}px`);
    element.style.setProperty('--pointer-opacity', currentPointerOpacity.toFixed(3));
  };

  const handlePointerMove = (event: PointerEvent): void => {
    if (!isInteractivePointer || phase.value !== 'loading') return;
    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    const nx = clamp(event.clientX / width, 0, 1);
    const ny = clamp(event.clientY / height, 0, 1);
    const dx = (nx - 0.5) * 2;
    const dy = (ny - 0.5) * 2;
    targetPx = nx * 100;
    targetPy = ny * 100;
    targetTiltY = dx * LOADING_CONFIG.motion.maxTiltDeg;
    targetTiltX = -dy * LOADING_CONFIG.motion.maxTiltDeg;
    targetShiftX = dx * LOADING_CONFIG.motion.maxShiftPx;
    targetShiftY = dy * LOADING_CONFIG.motion.maxShiftPx;
    targetPointerOpacity = 1;
  };

  const handlePointerLeave = (): void => {
    if (!isInteractivePointer) return;
    targetTiltX = 0;
    targetTiltY = 0;
    targetShiftX = 0;
    targetShiftY = 0;
    targetPointerOpacity = 0;
  };

  const handleContentReady = (event: Event): void => {
    const eventLocale = extractLocaleFromEvent(event);
    if (eventLocale !== null) locale.value = eventLocale;
    contentReady = true;
  };

  window.addEventListener(APP_CONTENT_READY_EVENT, handleContentReady, { once: true });
  document.documentElement.classList.add('bb-loading-active');

  onMounted((): void => {
    const startedAt = performance.now();
    const tick = (now: number): void => {
      const elapsed = now - startedAt;
      if (
        completionStartedAt === undefined &&
        ((contentReady && elapsed >= LOADING_CONFIG.minDurationMs) ||
          elapsed >= LOADING_CONFIG.maxTimeoutMs)
      ) {
        completionStartedAt = now;
        completionStartedProgress = currentProgress.value;
      }

      if (completionStartedAt !== undefined) {
        const ratio = reducedMotion
          ? 1
          : Math.min((now - completionStartedAt) / LOADING_CONFIG.completionDurationMs, 1);
        const eased = ratio * ratio * (3 - 2 * ratio);
        currentProgress.value =
          completionStartedProgress + (100 - completionStartedProgress) * eased;
        if (ratio >= 1) {
          applyPointerVars(true);
          phase.value = 'completing';
          window.removeEventListener(APP_CONTENT_READY_EVENT, handleContentReady);
          finishTimer = window.setTimeout((): void => {
            phase.value = 'done';
            isVisible.value = false;
            document.documentElement.classList.remove('bb-loading-active');
            window.dispatchEvent(new Event(APP_LOADING_COMPLETE_EVENT));
          }, fadeDurationMs);
          return;
        }
      } else {
        currentProgress.value =
          LOADING_CONFIG.waitingProgress * (1 - Math.exp(-elapsed / LOADING_CONFIG.minDurationMs));
      }

      if (isInteractivePointer) applyPointerVars(false);
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);
  });

  onBeforeUnmount((): void => {
    if (animationFrameId !== undefined) cancelAnimationFrame(animationFrameId);
    if (finishTimer !== undefined) window.clearTimeout(finishTimer);
    window.removeEventListener(APP_CONTENT_READY_EVENT, handleContentReady);
    document.documentElement.classList.remove('bb-loading-active');
  });

  return {
    surfaceRef,
    currentProgress,
    roundedProgress,
    formattedPercent,
    ringDashOffset,
    phase,
    isVisible,
    locale,
    badgeText,
    ariaLabel,
    progressAriaLabel,
    displayedStepLabel,
    isPreviewingStep,
    hoveredStepCode,
    milestones,
    fadeDurationMs,
    setHoveredStep,
    handlePointerMove,
    handlePointerLeave,
  };
}
