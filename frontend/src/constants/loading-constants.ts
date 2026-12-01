import loadingLogo from '@/assets/landing/logo.png';
import type { LoadingConfig } from '@/types/loading.types';

export const APP_CONTENT_READY_EVENT = 'botbuilder:content-ready';
export const APP_LOADING_COMPLETE_EVENT = 'botbuilder:loading-complete';

const PROGRESS_RING_RADIUS = 94;

export const LOADING_CONFIG: LoadingConfig = {
  title: 'BotBuilder',
  badgeTextTh: 'สถาบันหุ่นยนต์และการเขียนโปรแกรม',
  badgeTextEn: 'Robotics & Programming Academy',
  ariaLabelTh: 'กำลังโหลดเว็บไซต์ BotBuilder Thailand',
  ariaLabelEn: 'Loading BotBuilder Thailand',
  progressAriaLabelTh: 'ความคืบหน้าการโหลดหน้าเว็บไซต์',
  progressAriaLabelEn: 'Website loading progress',
  localeStorageKey: 'botbuilder-locale',
  defaultLocale: 'th-TH',
  minDurationMs: 850,
  maxTimeoutMs: 4500,
  completionDurationMs: 380,
  fadeDurationMs: 480,
  waitingProgress: 94,
  contentRoutes: ['/', '/promotions', '/courses', '/resources', '/about-us'],
  logoAssetKey: loadingLogo,
  motion: {
    pointerLerp: 0.12,
    maxTiltDeg: 8,
    maxShiftPx: 14,
    spotlightRadiusPx: 460,
    ringRadius: PROGRESS_RING_RADIUS,
    ringCircumference: 2 * Math.PI * PROGRESS_RING_RADIUS,
  },
  theme: {
    backdropColor: '#f6f8f7',
    backdropOverlay: 'rgba(248, 250, 249, 0.86)',
    medallionSurface: 'linear-gradient(145deg, #ffffff 0%, #f8faf8 58%, #eef2ef 100%)',
    medallionBorder: 'rgba(63, 74, 59, 0.1)',
    medallionShadow:
      '0 22px 48px -14px rgba(17, 24, 39, 0.16), 0 10px 22px -8px rgba(0, 108, 12, 0.12), 0 2px 6px rgba(17, 24, 39, 0.06)',
    medallionHoverShadow:
      '0 30px 64px -14px rgba(17, 24, 39, 0.2), 0 14px 30px -8px rgba(0, 108, 12, 0.18), 0 4px 10px rgba(188, 1, 0, 0.08)',
    medallionInsetHighlight:
      'inset 0 2px 3px rgba(255, 255, 255, 0.96), inset 0 -8px 18px rgba(63, 74, 59, 0.07)',
    floorShadow: 'radial-gradient(ellipse, rgba(17, 24, 39, 0.22) 0%, transparent 70%)',
    brandGreen: '#006c0c',
    brandGreenSoft: 'rgba(0, 108, 12, 0.12)',
    brandGreenBright: '#1c871e',
    brandRed: '#bc0100',
    brandRedSoft: 'rgba(188, 1, 0, 0.12)',
    textPrimary: '#3f4a3b',
    textSecondary: '#53606d',
    textMuted: '#8a9089',
    trackColor: 'rgba(63, 74, 59, 0.1)',
    barFillGradient: 'linear-gradient(90deg, #bc0100 0%, #bc0100 28%, #006c0c 72%, #1c871e 100%)',
    blobGreen: 'rgba(0, 108, 12, 0.15)',
    blobRed: 'rgba(188, 1, 0, 0.11)',
    spotlightColor: 'rgba(0, 108, 12, 0.07)',
    sheenColor: 'rgba(255, 255, 255, 0.85)',
    dotHoverShadow: '0 6px 16px -8px rgba(0, 108, 12, 0.28)',
    dotActiveShadow: '0 4px 12px -6px rgba(188, 1, 0, 0.24)',
  },
  steps: [
    {
      code: '01',
      threshold: 25,
      shortLabelTh: 'เชื่อมต่อระบบ',
      shortLabelEn: 'Connection',
      labelTh: 'กำลังเชื่อมต่อระบบ...',
      labelEn: 'Connecting to system...',
    },
    {
      code: '02',
      threshold: 65,
      shortLabelTh: 'หลักสูตรและกิจกรรม',
      shortLabelEn: 'Curriculum',
      labelTh: 'กำลังเตรียมข้อมูลหลักสูตรและกิจกรรม...',
      labelEn: 'Loading courses and activities...',
    },
    {
      code: '03',
      threshold: 92,
      shortLabelTh: 'เนื้อหาหน้าเว็บ',
      shortLabelEn: 'Content',
      labelTh: 'กำลังจัดเตรียมเนื้อหาหน้าเว็บไซต์...',
      labelEn: 'Preparing website content...',
    },
    {
      code: '04',
      threshold: 100,
      shortLabelTh: 'พร้อมใช้งาน',
      shortLabelEn: 'Ready',
      labelTh: 'พร้อมเข้าสู่เว็บไซต์ BotBuilder',
      labelEn: 'Welcome to BotBuilder Thailand',
    },
  ],
} as const;
