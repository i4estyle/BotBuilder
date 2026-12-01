import type { ComputedRef, Ref } from 'vue';

export type LoadingLocale = 'th-TH' | 'en-US';

export type LoadingPhase = 'idle' | 'loading' | 'completing' | 'done';

export interface LoadingStepConfig {
  threshold: number;
  labelTh: string;
  labelEn: string;
}

export interface LoadingMotionConfig {
  pointerLerp: number;
  pointerEpsilon: number;
  maxTiltDeg: number;
  ringRadius: number;
  ringCircumference: number;
  curtainDelayMs: number;
  curtainDurationMs: number;
  seamDurationMs: number;
  revealLeadMs: number;
}

export interface LoadingThemeConfig {
  backdropBase: string;
  curtainTopSurface: string;
  curtainBottomSurface: string;
  medallionSurface: string;
  medallionBorder: string;
  medallionShadow: string;
  medallionHoverShadow: string;
  medallionInsetHighlight: string;
  floorShadow: string;
  brandGreen: string;
  brandGreenSoft: string;
  brandGreenBright: string;
  brandRed: string;
  brandRedBright: string;
  brandRedSoft: string;
  textPrimary: string;
  textSecondary: string;
  trackColor: string;
  barFillGradient: string;
  barShimmerGradient: string;
  sheenColor: string;
  haloGradient: string;
  beaconRedShadow: string;
  beaconGreenShadow: string;
}

export interface LoadingConfig {
  title: string;
  kickerLead: string;
  kickerMain: string;
  kickerSuffix: string;
  badgeTextTh: string;
  badgeTextEn: string;
  ariaLabelTh: string;
  ariaLabelEn: string;
  progressAriaLabelTh: string;
  progressAriaLabelEn: string;
  localeStorageKey: string;
  defaultLocale: LoadingLocale;
  minDurationMs: number;
  maxTimeoutMs: number;
  completionDurationMs: number;
  fadeDurationMs: number;
  waitingProgress: number;
  contentRoutes: readonly string[];
  logoAssetKey: string;
  motion: LoadingMotionConfig;
  theme: LoadingThemeConfig;
  steps: readonly LoadingStepConfig[];
}

export interface UseAppLoadingReturn {
  surfaceRef: Ref<HTMLElement | null>;
  roundedProgress: Ref<number>;
  formattedPercent: ComputedRef<string>;
  phase: Ref<LoadingPhase>;
  isVisible: Ref<boolean>;
  currentStepIndex: Ref<number>;
  currentStepLabel: ComputedRef<string>;
  badgeText: ComputedRef<string>;
  ariaLabel: ComputedRef<string>;
  progressAriaLabel: ComputedRef<string>;
  curtainDelayMs: number;
  curtainDurationMs: number;
  seamDurationMs: number;
  handlePointerMove: (event: PointerEvent) => void;
  handlePointerLeave: () => void;
}
