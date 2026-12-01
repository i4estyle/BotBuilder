import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  APP_CONTENT_READY_EVENT,
  APP_LOADING_COMPLETE_EVENT,
  LOADING_CONFIG,
} from '@/constants/loading-constants';
import type { LoadingLocale, LoadingPhase, UseAppLoadingReturn } from '@/types/loading.types';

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

function resolveStepIndex(progress: number): number {
  const index = LOADING_CONFIG.steps.findIndex((step) => progress <= step.threshold);
  return index === -1 ? LOADING_CONFIG.steps.length - 1 : index;
}

export function useAppLoading(): UseAppLoadingReturn {
  const route = useRoute();
  const surfaceRef = ref<HTMLElement | null>(null);
  const roundedProgress = ref(0);
  const currentStepIndex = ref(0);
  const phase = ref<LoadingPhase>('loading');
  const isVisible = ref(true);
  const locale = ref<LoadingLocale>(resolveInitialLocale());

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isInteractivePointer =
    !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const fadeDurationMs = reducedMotion ? 0 : LOADING_CONFIG.fadeDurationMs;
  const curtainDelayMs = reducedMotion ? 0 : LOADING_CONFIG.motion.curtainDelayMs;
  const curtainDurationMs = reducedMotion ? 0 : LOADING_CONFIG.motion.curtainDurationMs;
  const seamDurationMs = reducedMotion ? 0 : LOADING_CONFIG.motion.seamDurationMs;
  const revealLeadMs = reducedMotion ? 0 : LOADING_CONFIG.motion.revealLeadMs;

  let contentReady = !LOADING_CONFIG.contentRoutes.includes(route.path);
  let animationFrameId: number | undefined;
  let revealTimer: number | undefined;
  let finishTimer: number | undefined;
  let completionStartedAt: number | undefined;
  let completionStartedProgress = 0;
  let completionEventDispatched = false;
  let rawProgress = 0;

  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let pointerDirty = false;

  const isEnglish = computed((): boolean => locale.value === 'en-US');

  const formattedPercent = computed((): string => String(roundedProgress.value).padStart(2, '0'));

  const currentStepLabel = computed((): string => {
    const step = LOADING_CONFIG.steps[currentStepIndex.value];
    if (!step) return '';
    return isEnglish.value ? step.labelEn : step.labelTh;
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

  const dispatchCompleteOnce = (): void => {
    if (completionEventDispatched) return;
    completionEventDispatched = true;
    window.dispatchEvent(new Event(APP_LOADING_COMPLETE_EVENT));
  };

  const syncProgressVars = (progress: number): void => {
    const element = surfaceRef.value;
    if (!element) return;
    const ratio = clamp(progress / 100, 0, 1);
    const dashOffset = LOADING_CONFIG.motion.ringCircumference * (1 - ratio);
    element.style.setProperty('--loader-scale', ratio.toFixed(4));
    element.style.setProperty('--ring-offset', dashOffset.toFixed(2));
  };

  const syncTiltVars = (reset: boolean): void => {
    const element = surfaceRef.value;
    if (!element) return;

    if (reset) {
      currentTiltX = 0;
      currentTiltY = 0;
      pointerDirty = false;
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
      return;
    }

    if (!pointerDirty) return;

    const dx = targetTiltX - currentTiltX;
    const dy = targetTiltY - currentTiltY;
    const epsilon = LOADING_CONFIG.motion.pointerEpsilon;

    if (Math.abs(dx) < epsilon && Math.abs(dy) < epsilon) {
      currentTiltX = targetTiltX;
      currentTiltY = targetTiltY;
      pointerDirty = false;
    } else {
      currentTiltX += dx * LOADING_CONFIG.motion.pointerLerp;
      currentTiltY += dy * LOADING_CONFIG.motion.pointerLerp;
    }

    element.style.setProperty('--tilt-x', `${currentTiltX.toFixed(2)}deg`);
    element.style.setProperty('--tilt-y', `${currentTiltY.toFixed(2)}deg`);
  };

  const handlePointerMove = (event: PointerEvent): void => {
    if (!isInteractivePointer || phase.value !== 'loading') return;
    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    const nx = clamp(event.clientX / width, 0, 1);
    const ny = clamp(event.clientY / height, 0, 1);
    targetTiltY = (nx - 0.5) * 2 * LOADING_CONFIG.motion.maxTiltDeg;
    targetTiltX = (0.5 - ny) * 2 * LOADING_CONFIG.motion.maxTiltDeg;
    pointerDirty = true;
  };

  const handlePointerLeave = (): void => {
    if (!isInteractivePointer) return;
    targetTiltX = 0;
    targetTiltY = 0;
    pointerDirty = true;
  };

  const handleContentReady = (event: Event): void => {
    const eventLocale = extractLocaleFromEvent(event);
    if (eventLocale !== null) locale.value = eventLocale;
    contentReady = true;
  };

  window.addEventListener(APP_CONTENT_READY_EVENT, handleContentReady, { once: true });
  document.documentElement.classList.add('bb-loading-active');

  onMounted((): void => {
    syncProgressVars(0);
    const startedAt = performance.now();

    const tick = (now: number): void => {
      const elapsed = now - startedAt;
      if (
        completionStartedAt === undefined &&
        ((contentReady && elapsed >= LOADING_CONFIG.minDurationMs) ||
          elapsed >= LOADING_CONFIG.maxTimeoutMs)
      ) {
        completionStartedAt = now;
        completionStartedProgress = rawProgress;
      }

      if (completionStartedAt !== undefined) {
        const ratio = reducedMotion
          ? 1
          : Math.min((now - completionStartedAt) / LOADING_CONFIG.completionDurationMs, 1);
        const eased = 1 - Math.pow(1 - ratio, 3);
        rawProgress = completionStartedProgress + (100 - completionStartedProgress) * eased;

        syncProgressVars(rawProgress);
        const nextRounded = Math.round(rawProgress);
        if (nextRounded !== roundedProgress.value) roundedProgress.value = nextRounded;
        const nextStep = resolveStepIndex(rawProgress);
        if (nextStep !== currentStepIndex.value) currentStepIndex.value = nextStep;

        if (ratio >= 1) {
          syncTiltVars(true);
          phase.value = 'completing';
          window.removeEventListener(APP_CONTENT_READY_EVENT, handleContentReady);

          if (revealLeadMs > 0) {
            revealTimer = window.setTimeout(dispatchCompleteOnce, revealLeadMs);
          }

          finishTimer = window.setTimeout((): void => {
            phase.value = 'done';
            isVisible.value = false;
            document.documentElement.classList.remove('bb-loading-active');
            dispatchCompleteOnce();
          }, fadeDurationMs);
          return;
        }
      } else {
        rawProgress =
          LOADING_CONFIG.waitingProgress * (1 - Math.exp(-elapsed / LOADING_CONFIG.minDurationMs));
        syncProgressVars(rawProgress);

        const nextRounded = Math.round(rawProgress);
        if (nextRounded !== roundedProgress.value) roundedProgress.value = nextRounded;
        const nextStep = resolveStepIndex(rawProgress);
        if (nextStep !== currentStepIndex.value) currentStepIndex.value = nextStep;
      }

      if (isInteractivePointer) syncTiltVars(false);
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
  });

  onBeforeUnmount((): void => {
    if (animationFrameId !== undefined) cancelAnimationFrame(animationFrameId);
    if (revealTimer !== undefined) window.clearTimeout(revealTimer);
    if (finishTimer !== undefined) window.clearTimeout(finishTimer);
    window.removeEventListener(APP_CONTENT_READY_EVENT, handleContentReady);
    document.documentElement.classList.remove('bb-loading-active');
  });

  return {
    surfaceRef,
    roundedProgress,
    formattedPercent,
    phase,
    isVisible,
    currentStepIndex,
    currentStepLabel,
    badgeText,
    ariaLabel,
    progressAriaLabel,
    curtainDelayMs,
    curtainDurationMs,
    seamDurationMs,
    handlePointerMove,
    handlePointerLeave,
  };
}
