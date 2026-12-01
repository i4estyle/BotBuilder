import loadingLogo from '@/assets/landing/logo.png';
import type { LoadingConfig } from '@/types/loading.types';

export const APP_CONTENT_READY_EVENT = 'botbuilder:content-ready';
export const APP_LOADING_COMPLETE_EVENT = 'botbuilder:loading-complete';

const PROGRESS_RING_RADIUS = 58;

export const LOADING_CONFIG: LoadingConfig = {
  title: 'BotBuilder',
  kickerLead: 'BOT',
  kickerMain: 'BUILDER',
  kickerSuffix: 'THAILAND',
  badgeTextTh: 'สถาบันหุ่นยนต์และการเขียนโปรแกรม',
  badgeTextEn: 'Robotics & Programming Academy',
  ariaLabelTh: 'กำลังโหลดเว็บไซต์ BotBuilder Thailand',
  ariaLabelEn: 'Loading BotBuilder Thailand',
  progressAriaLabelTh: 'ความคืบหน้าการโหลดหน้าเว็บไซต์',
  progressAriaLabelEn: 'Website loading progress',
  localeStorageKey: 'botbuilder-locale',
  defaultLocale: 'th-TH',
  minDurationMs: 750,
  maxTimeoutMs: 4500,
  completionDurationMs: 360,
  fadeDurationMs: 720,
  waitingProgress: 94,
  contentRoutes: ['/', '/promotions', '/courses', '/resources', '/about-us'],
  logoAssetKey: loadingLogo,
  motion: {
    pointerLerp: 0.14,
    pointerEpsilon: 0.005,
    maxTiltDeg: 6.5,
    ringRadius: PROGRESS_RING_RADIUS,
    ringCircumference: 2 * Math.PI * PROGRESS_RING_RADIUS,
    curtainDelayMs: 160,
    curtainDurationMs: 540,
    seamDurationMs: 220,
    revealLeadMs: 200,
  },
  theme: {
    backdropBase: '#f7f8f7',
    curtainTopSurface:
      'radial-gradient(64% 110% at 14% 14%, rgba(188, 1, 0, 0.085) 0%, transparent 64%), radial-gradient(54% 96% at 88% 18%, rgba(0, 108, 12, 0.06) 0%, transparent 62%)',
    curtainBottomSurface:
      'radial-gradient(64% 110% at 86% 86%, rgba(0, 108, 12, 0.09) 0%, transparent 64%), radial-gradient(54% 96% at 12% 82%, rgba(188, 1, 0, 0.06) 0%, transparent 62%)',
    medallionSurface: 'linear-gradient(145deg, #ffffff 0%, #fafbfa 58%, #eef1ef 100%)',
    medallionBorder: 'rgba(63, 74, 59, 0.11)',
    medallionShadow:
      '0 14px 32px -10px rgba(17, 24, 39, 0.14), 0 6px 14px -6px rgba(188, 1, 0, 0.09), 0 4px 14px -6px rgba(0, 108, 12, 0.09)',
    medallionHoverShadow:
      '0 20px 44px -10px rgba(17, 24, 39, 0.18), 0 10px 24px -6px rgba(188, 1, 0, 0.15), 0 8px 22px -6px rgba(0, 108, 12, 0.15)',
    medallionInsetHighlight:
      'inset 0 1.5px 2px rgba(255, 255, 255, 0.98), inset 0 -5px 12px rgba(63, 74, 59, 0.06)',
    floorShadow:
      'radial-gradient(ellipse at center, rgba(17, 24, 39, 0.16) 0%, rgba(17, 24, 39, 0.05) 45%, transparent 72%)',
    brandGreen: '#006c0c',
    brandGreenSoft: 'rgba(0, 108, 12, 0.12)',
    brandGreenBright: '#1c871e',
    brandRed: '#bc0100',
    brandRedBright: '#d91e2a',
    brandRedSoft: 'rgba(188, 1, 0, 0.12)',
    textPrimary: '#3f4a3b',
    textSecondary: '#5a6668',
    trackColor: 'rgba(63, 74, 59, 0.09)',
    barFillGradient: 'linear-gradient(90deg, #bc0100 0%, #d91e2a 42%, #006c0c 62%, #1c871e 100%)',
    barShimmerGradient:
      'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.58) 50%, transparent 100%)',
    sheenColor: 'rgba(255, 255, 255, 0.9)',
    haloGradient:
      'radial-gradient(circle at 28% 28%, rgba(188, 1, 0, 0.14) 0%, transparent 56%), radial-gradient(circle at 72% 72%, rgba(0, 108, 12, 0.15) 0%, transparent 56%)',
    beaconRedShadow: '0 0 0 2px rgba(188, 1, 0, 0.2)',
    beaconGreenShadow: '0 0 0 2px rgba(28, 135, 30, 0.22)',
  },
  steps: [
    {
      threshold: 25,
      labelTh: 'กำลังเชื่อมต่อระบบ...',
      labelEn: 'Connecting to system...',
    },
    {
      threshold: 65,
      labelTh: 'กำลังเตรียมข้อมูลหลักสูตรและกิจกรรม...',
      labelEn: 'Loading courses and activities...',
    },
    {
      threshold: 92,
      labelTh: 'กำลังจัดเตรียมเนื้อหาหน้าเว็บไซต์...',
      labelEn: 'Preparing website content...',
    },
    {
      threshold: 100,
      labelTh: 'พร้อมเข้าสู่เว็บไซต์ BotBuilder',
      labelEn: 'Welcome to BotBuilder Thailand',
    },
  ],
} as const;
