import heroImageDefault from '@/assets/landing/intro.webp';
import starterImageDefault from '@/assets/landing/playlearn.webp';
import explorerImageDefault from '@/assets/landing/roboticcamp.webp';
import masterImageDefault from '@/assets/landing/precompete.webp';
import certificateDefault from '@/assets/landing/cretificate.webp';
import promotionsPhotoDefault from '@/assets/landing/promotions.webp';
import happyPlayTimePhotoDefault from '@/assets/landing/happyplaytime.webp';
import exploringSpacePhotoDefault from '@/assets/landing/exploringspace.webp';
import takeawayMicrobitPhotoDefault from '@/assets/landing/takeaway.webp';
import takeawayPythonPhotoDefault from '@/assets/landing/takegreen.webp';
import logoDefault from '@/assets/landing/logo.png';
import heroJpegDefault from '@/assets/landing/hero.jpeg';
import mapJpegDefault from '@/assets/landing/map.jpeg';
import inside1JpgDefault from '@/assets/landing/inside1.webp';
import botBuilder390Default from '@/assets/landing/bot-builder-390.webp';

// Resolve by base asset name so legacy .png/.jpg paths AND old Vite-hashed URLs saved in MySQL
// (e.g. "/assets/playlearn-CXl3_ofV.png") always map to the current bundled asset across builds.
const BASENAME_ASSET_MAP: Record<string, string> = {
  intro: heroImageDefault,
  playlearn: starterImageDefault,
  roboticcamp: explorerImageDefault,
  precompete: masterImageDefault,
  cretificate: certificateDefault,
  promotions: promotionsPhotoDefault,
  happyplaytime: happyPlayTimePhotoDefault,
  exploringspace: exploringSpacePhotoDefault,
  takeaway: takeawayMicrobitPhotoDefault,
  takegreen: takeawayPythonPhotoDefault,
  logo: logoDefault,
  hero: heroJpegDefault,
  map: mapJpegDefault,
  inside1: inside1JpgDefault,
  'bot builder-390': botBuilder390Default,
  'bot-builder-390': botBuilder390Default,
};

const IMAGE_EXT_PATTERN = /\.(png|jpe?g|webp|gif|svg)$/i;
const VITE_HASH_PATTERN = /^[a-z0-9_-]{6,12}$/i;

function resolveBundledLandingAsset(cleanPath: string): string | undefined {
  const fileName = cleanPath.split('/').pop() ?? '';
  if (!IMAGE_EXT_PATTERN.test(fileName)) return undefined;

  const baseName = fileName.replace(IMAGE_EXT_PATTERN, '').toLowerCase();
  if (BASENAME_ASSET_MAP[baseName]) {
    return BASENAME_ASSET_MAP[baseName];
  }

  for (const [key, value] of Object.entries(BASENAME_ASSET_MAP)) {
    const prefix = `${key}-`;
    if (baseName.startsWith(prefix) && VITE_HASH_PATTERN.test(baseName.slice(prefix.length))) {
      return value;
    }
  }

  return undefined;
}

export function resolveAssetUrl(src: string | undefined | null): string {
  if (!src) return '';
  if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  let cleanPath: string;
  try {
    cleanPath = decodeURIComponent(src.replace(/^\/+/, '/'));
  } catch {
    cleanPath = src.replace(/^\/+/, '/');
  }

  if (cleanPath.startsWith('/uploads/')) {
    const rawBackendUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const backendUrl = rawBackendUrl.replace(/\/$/, '');
    return `${backendUrl}${cleanPath}`;
  }

  const bundled = resolveBundledLandingAsset(cleanPath);
  if (bundled) {
    return bundled;
  }

  return src;
}
