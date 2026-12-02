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
const OWN_HOST_PATTERN =
  /^(localhost|127\.0\.0\.1|(?:[a-z0-9-]+\.)?botbuilderthailand\.com|[a-z0-9-]+\.vercel\.app|[a-z0-9-]+\.onrender\.com)$/i;

function getBackendBaseUrl(): string {
  const rawBackendUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  return rawBackendUrl.replace(/\/$/, '');
}

function safeDecodePath(rawPath: string): string {
  const normalized = rawPath.replace(/^\/+/, '/');
  try {
    return decodeURIComponent(normalized);
  } catch {
    return normalized;
  }
}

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
  if (src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }

  if (src.startsWith('http://') || src.startsWith('https://')) {
    try {
      const parsed = new URL(src);
      const pathname = safeDecodePath(parsed.pathname);

      if (pathname.startsWith('/api/uploads/') || pathname.startsWith('/uploads/')) {
        return `${getBackendBaseUrl()}${pathname}`;
      }

      if (OWN_HOST_PATTERN.test(parsed.hostname)) {
        const bundled = resolveBundledLandingAsset(pathname);
        if (bundled) {
          return bundled;
        }
      }
    } catch {
      return src;
    }
    return src;
  }

  const cleanPath = safeDecodePath(src);

  if (cleanPath.startsWith('/api/uploads/') || cleanPath.startsWith('/uploads/')) {
    return `${getBackendBaseUrl()}${cleanPath}`;
  }

  const bundled = resolveBundledLandingAsset(cleanPath);
  if (bundled) {
    return bundled;
  }

  return src;
}
