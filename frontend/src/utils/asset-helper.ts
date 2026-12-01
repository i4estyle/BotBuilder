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

// Keep legacy .png/.jpg keys mapped to optimized .webp builds so existing production DB rows never 404.
const ASSET_MAP: Record<string, string> = {
  '/src/assets/landing/intro.png': heroImageDefault,
  '/src/assets/landing/intro.webp': heroImageDefault,
  '/src/assets/landing/playlearn.png': starterImageDefault,
  '/src/assets/landing/playlearn.webp': starterImageDefault,
  '/src/assets/landing/roboticcamp.png': explorerImageDefault,
  '/src/assets/landing/roboticcamp.webp': explorerImageDefault,
  '/src/assets/landing/precompete.png': masterImageDefault,
  '/src/assets/landing/precompete.webp': masterImageDefault,
  '/src/assets/landing/cretificate.jpg': certificateDefault,
  '/src/assets/landing/cretificate.webp': certificateDefault,
  '/src/assets/landing/promotions.png': promotionsPhotoDefault,
  '/src/assets/landing/promotions.webp': promotionsPhotoDefault,
  '/src/assets/landing/happyplaytime.png': happyPlayTimePhotoDefault,
  '/src/assets/landing/happyplaytime.webp': happyPlayTimePhotoDefault,
  '/src/assets/landing/exploringspace.png': exploringSpacePhotoDefault,
  '/src/assets/landing/exploringspace.webp': exploringSpacePhotoDefault,
  '/src/assets/landing/takeaway.png': takeawayMicrobitPhotoDefault,
  '/src/assets/landing/takeaway.webp': takeawayMicrobitPhotoDefault,
  '/src/assets/landing/takegreen.png': takeawayPythonPhotoDefault,
  '/src/assets/landing/takegreen.webp': takeawayPythonPhotoDefault,
  '/src/assets/landing/logo.png': logoDefault,
  '/src/assets/landing/hero.jpeg': heroJpegDefault,
  '/src/assets/landing/map.jpeg': mapJpegDefault,
  '/src/assets/landing/inside1.jpg': inside1JpgDefault,
  '/src/assets/landing/inside1.webp': inside1JpgDefault,
  '/src/assets/landing/Bot Builder-390.jpg': botBuilder390Default,
  '/src/assets/landing/Bot%20Builder-390.jpg': botBuilder390Default,
  '/src/assets/landing/bot-builder-390.webp': botBuilder390Default,
  'intro.png': heroImageDefault,
  'intro.webp': heroImageDefault,
  'playlearn.png': starterImageDefault,
  'playlearn.webp': starterImageDefault,
  'roboticcamp.png': explorerImageDefault,
  'roboticcamp.webp': explorerImageDefault,
  'precompete.png': masterImageDefault,
  'precompete.webp': masterImageDefault,
  'cretificate.jpg': certificateDefault,
  'cretificate.webp': certificateDefault,
  'promotions.png': promotionsPhotoDefault,
  'promotions.webp': promotionsPhotoDefault,
  'happyplaytime.png': happyPlayTimePhotoDefault,
  'happyplaytime.webp': happyPlayTimePhotoDefault,
  'exploringspace.png': exploringSpacePhotoDefault,
  'exploringspace.webp': exploringSpacePhotoDefault,
  'takeaway.png': takeawayMicrobitPhotoDefault,
  'takeaway.webp': takeawayMicrobitPhotoDefault,
  'takegreen.png': takeawayPythonPhotoDefault,
  'takegreen.webp': takeawayPythonPhotoDefault,
  'logo.png': logoDefault,
  'hero.jpeg': heroJpegDefault,
  'map.jpeg': mapJpegDefault,
  'inside1.jpg': inside1JpgDefault,
  'inside1.webp': inside1JpgDefault,
  'Bot Builder-390.jpg': botBuilder390Default,
  'Bot%20Builder-390.jpg': botBuilder390Default,
  'bot-builder-390.webp': botBuilder390Default,
};

export function resolveAssetUrl(src: string | undefined | null): string {
  if (!src) return '';
  if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  const cleanPath = decodeURIComponent(src.replace(/^\/+/, '/'));
  if (ASSET_MAP[cleanPath]) {
    return ASSET_MAP[cleanPath];
  }
  for (const [key, value] of Object.entries(ASSET_MAP)) {
    if (cleanPath.endsWith(key) || key.endsWith(cleanPath)) {
      return value;
    }
  }
  if (cleanPath.startsWith('/uploads/')) {
    const rawBackendUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const backendUrl = rawBackendUrl.replace(/\/$/, '');
    return `${backendUrl}${cleanPath}`;
  }
  return src;
}
