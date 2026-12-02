import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { createHash, randomBytes } from 'crypto';
import { existsSync, readFileSync, unlinkSync } from 'fs';
import { basename, extname, join } from 'path';
import 'multer';
import { MediaAsset } from './entities/media-asset.entity.js';

export interface UploadResult {
  url: string;
  filename: string;
  size: number;
}

export interface MediaAssetPayload {
  filename: string;
  mimeType: string;
  size: number;
  sha256: string;
  data: Buffer;
}

const ALLOWED_MIME_EXT_MAP: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
};

const EXT_TO_MIME_MAP: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

const SAFE_FILENAME_PATTERN = /^[a-zA-Z0-9._-]+$/;
const MAX_CACHE_BYTES = 30 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

function hasValidImageSignature(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/gif') {
    const header = buffer.subarray(0, 6).toString('ascii');
    return header === 'GIF87a' || header === 'GIF89a';
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

@Injectable()
export class UploadsService {
  private readonly assetCache = new Map<string, MediaAssetPayload>();
  private cacheBytes = 0;

  constructor(
    @InjectRepository(MediaAsset)
    private readonly mediaAssetsRepository: Repository<MediaAsset>,
  ) {}

  async handleFileUpload(file: Express.Multer.File): Promise<UploadResult> {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('No file provided');
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new BadRequestException('Image file exceeds maximum 4 MB limit');
    }

    const mimeType = file.mimetype.toLowerCase();
    const safeExt = ALLOWED_MIME_EXT_MAP[mimeType];
    if (!safeExt) {
      throw new BadRequestException(
        'Only standard image files (.jpg, .jpeg, .png, .gif, .webp) are allowed',
      );
    }
    if (!hasValidImageSignature(file.buffer, mimeType)) {
      throw new BadRequestException('Invalid image file signature');
    }

    const sha256 = createHash('sha256').update(file.buffer).digest('hex');
    const existing = await this.mediaAssetsRepository.findOne({
      where: { sha256 },
      select: {
        id: true,
        filename: true,
        size: true,
        mimeType: true,
        sha256: true,
      },
    });

    if (existing) {
      this.setCachedAsset({
        filename: existing.filename,
        mimeType: existing.mimeType,
        size: existing.size,
        sha256: existing.sha256,
        data: file.buffer,
      });
      return {
        url: `/api/uploads/${existing.filename}`,
        filename: existing.filename,
        size: existing.size,
      };
    }

    const filename = `img-${Date.now()}-${randomBytes(4).toString('hex')}${safeExt}`;
    const entity = this.mediaAssetsRepository.create({
      filename,
      mimeType,
      size: file.buffer.length,
      sha256,
      data: file.buffer,
    });
    await this.mediaAssetsRepository.save(entity);

    this.setCachedAsset({
      filename,
      mimeType,
      size: file.buffer.length,
      sha256,
      data: file.buffer,
    });

    return {
      url: `/api/uploads/${filename}`,
      filename,
      size: file.buffer.length,
    };
  }

  async getAssetByFilename(rawFilename: string): Promise<MediaAssetPayload> {
    const filename = basename(rawFilename);
    if (!SAFE_FILENAME_PATTERN.test(filename)) {
      throw new NotFoundException('Image not found');
    }

    const cached = this.getCachedAsset(filename);
    if (cached) {
      return cached;
    }

    const record = await this.mediaAssetsRepository.findOne({
      where: { filename },
    });
    if (record) {
      const payload: MediaAssetPayload = {
        filename: record.filename,
        mimeType: record.mimeType,
        size: record.size,
        sha256: record.sha256,
        data: record.data,
      };
      this.setCachedAsset(payload);
      return payload;
    }

    const legacyDiskPath = join(process.cwd(), 'uploads', 'images', filename);
    if (existsSync(legacyDiskPath)) {
      const buffer = readFileSync(legacyDiskPath);
      const mimeType =
        EXT_TO_MIME_MAP[extname(filename).toLowerCase()] ||
        'application/octet-stream';
      const sha256 = createHash('sha256').update(buffer).digest('hex');
      const payload: MediaAssetPayload = {
        filename,
        mimeType,
        size: buffer.length,
        sha256,
        data: buffer,
      };
      this.setCachedAsset(payload);
      return payload;
    }

    throw new NotFoundException('Image not found');
  }

  async deleteAssetsByFilenames(filenames: string[]): Promise<void> {
    const safeNames = filenames
      .map((name) => basename(name))
      .filter((name) => SAFE_FILENAME_PATTERN.test(name));
    if (safeNames.length === 0) return;

    try {
      await this.mediaAssetsRepository.delete({ filename: In(safeNames) });
    } catch (err: unknown) {
      console.error('Failed to delete orphaned media assets from DB:', err);
    }

    const uploadDir = join(process.cwd(), 'uploads', 'images');
    for (const safeFilename of safeNames) {
      this.evictCachedAsset(safeFilename);
      const filePath = join(uploadDir, safeFilename);
      if (existsSync(filePath)) {
        try {
          unlinkSync(filePath);
        } catch (err: unknown) {
          console.error(
            `Failed to delete legacy disk image: ${safeFilename}`,
            err,
          );
        }
      }
    }
  }

  private getCachedAsset(filename: string): MediaAssetPayload | undefined {
    const item = this.assetCache.get(filename);
    if (!item) return undefined;
    this.assetCache.delete(filename);
    this.assetCache.set(filename, item);
    return item;
  }

  private setCachedAsset(payload: MediaAssetPayload): void {
    if (payload.data.length > MAX_CACHE_BYTES) return;
    this.evictCachedAsset(payload.filename);
    while (
      this.cacheBytes + payload.data.length > MAX_CACHE_BYTES &&
      this.assetCache.size > 0
    ) {
      const nextEntry = this.assetCache.keys().next();
      if (nextEntry.done || typeof nextEntry.value !== 'string') break;
      this.evictCachedAsset(nextEntry.value);
    }
    this.assetCache.set(payload.filename, payload);
    this.cacheBytes += payload.data.length;
  }

  private evictCachedAsset(filename: string): void {
    const existing = this.assetCache.get(filename);
    if (!existing) return;
    this.assetCache.delete(filename);
    this.cacheBytes = Math.max(0, this.cacheBytes - existing.data.length);
  }
}
