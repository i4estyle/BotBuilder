import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, EntityManager } from 'typeorm';
import * as path from 'path';
import { Observable, Subject, interval, merge, map } from 'rxjs';
import { PageSection } from './entities/page-section.entity.js';
import { CreatePageSectionDto } from './dto/create-page-section.dto.js';
import { UpdatePageSectionDto } from './dto/update-page-section.dto.js';
import { BulkSavePageSectionsDto } from './dto/bulk-save-page-sections.dto.js';
import { PageSectionQueryDto } from './dto/page-section-query.dto.js';
import { UploadsService } from '../uploads/uploads.service.js';
import {
  DEFAULT_NAV_SECTIONS,
  DEFAULT_PAGE_NAV_SECTIONS,
  DEFAULT_THEME_SETTINGS,
  DEFAULT_SECTIONS_TH,
  DEFAULT_SECTIONS_EN,
} from './constants/default-page-sections.constant.js';

export interface PageDataResponse {
  pageName: string;
  locale: string;
  version: number;
  sections: Record<string, Record<string, unknown>>;
  navSections: Record<string, unknown>[];
  themeSettings: Record<string, unknown>;
  customBlocks: Record<string, unknown>[];
  sectionBlocks: Record<string, unknown>[];
  inlineDomStates: Record<string, unknown>[];
  styleOverrides: Record<string, unknown>;
}

export interface PageVersionResponse {
  pageName: string;
  locale: string;
  version: number;
}

export interface PageUpdateEvent {
  pageName: string;
  locale: string;
  version: number;
  timestamp: number;
  sharedUpdated: boolean;
}

export interface PageStreamMessage {
  type?: string;
  data: PageUpdateEvent | { timestamp: number };
}

const SECTION_PAGE_MAP: Record<string, string> = {
  hero: 'home',
  activityFormats: 'home',
  courseMatcher: 'home',
  learningMethod: 'home',
  studentProjects: 'home',
  parentProof: 'home',
  discoveryClass: 'home',
  quiz: 'home',
  branches: 'home',
  faq: 'home',
  cta: 'home',
  promotionsPage: 'promotions',
  coursesPage: 'courses',
  resourcesPage: 'resources',
  aboutPage: 'about',
};

const SHARED_SECTION_KEYS = new Set<string>(['header', 'footer']);
const CROSS_PAGE_HOME_KEYS = new Set<string>(['quiz']);
const RETIRED_SECTION_KEYS = new Set<string>([
  'benefits',
  'gallery',
  'activityGallery',
  'learningJourney',
  'inlineDomStates',
]);

const ALL_PAGES: string[] = [
  'home',
  'promotions',
  'courses',
  'resources',
  'about',
];

const UPLOAD_URL_PATTERN =
  /(?:\/api\/uploads\/|\/uploads\/images\/)([a-zA-Z0-9_.-]+\.(?:png|jpg|jpeg|webp|gif))/i;
const STREAM_HEARTBEAT_MS = 25000;

function cloneValue<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mergeSectionWithDefault(
  defaults: Record<string, unknown> | undefined,
  saved: Record<string, unknown>,
): Record<string, unknown> {
  if (!defaults) return cloneValue(saved);
  const merged = cloneValue(defaults);
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) continue;
    const defaultVal = merged[key];
    if (isPlainRecord(defaultVal) && isPlainRecord(value)) {
      merged[key] = mergeSectionWithDefault(defaultVal, value);
    } else {
      merged[key] = cloneValue(value);
    }
  }
  return merged;
}

@Injectable()
export class PageSectionsService {
  private readonly pageDataCache = new Map<string, PageDataResponse>();
  private readonly pageVersionMap = new Map<string, number>();
  private readonly updatesSubject = new Subject<PageUpdateEvent>();
  private globalVersion = Date.now();

  constructor(
    @InjectRepository(PageSection)
    private readonly pageSectionsRepository: Repository<PageSection>,
    private readonly dataSource: DataSource,
    private readonly uploadsService: UploadsService,
  ) {}

  getStream(): Observable<PageStreamMessage> {
    const updates$ = this.updatesSubject.asObservable().pipe(
      map((event): PageStreamMessage => ({
        type: 'page-updated',
        data: event,
      })),
    );
    const heartbeat$ = interval(STREAM_HEARTBEAT_MS).pipe(
      map((): PageStreamMessage => ({
        type: 'ping',
        data: { timestamp: Date.now() },
      })),
    );
    return merge(updates$, heartbeat$);
  }

  getVersion(query: PageSectionQueryDto): PageVersionResponse {
    const pageName = query.pageName || 'home';
    const locale = query.locale || 'th-TH';
    const key = `${pageName}:${locale}`;
    const version = this.pageVersionMap.get(key) ?? this.globalVersion;
    return { pageName, locale, version };
  }

  async getPageData(query: PageSectionQueryDto): Promise<PageDataResponse> {
    const pageName = query.pageName || 'home';
    const locale = query.locale || 'th-TH';
    const cacheKey = `${pageName}:${locale}`;

    const cached = this.pageDataCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const records = await this.pageSectionsRepository.find({
      where: { pageName, locale, isActive: true },
      order: { sortOrder: 'ASC' },
    });

    const defaultMap =
      locale === 'en-US' ? DEFAULT_SECTIONS_EN : DEFAULT_SECTIONS_TH;
    const defaultPageSections = defaultMap[pageName] || {};
    const defaultHomeSections = defaultMap.home || {};

    const sections: Record<string, Record<string, unknown>> = {};
    if (defaultHomeSections.header) {
      sections.header = cloneValue(defaultHomeSections.header);
    }
    if (defaultHomeSections.footer) {
      sections.footer = cloneValue(defaultHomeSections.footer);
    }
    for (const [secKey, secValue] of Object.entries(defaultPageSections)) {
      sections[secKey] = cloneValue(secValue);
    }

    let navSections: Record<string, unknown>[] = cloneValue(
      DEFAULT_PAGE_NAV_SECTIONS[pageName] || DEFAULT_NAV_SECTIONS,
    );
    let themeSettings: Record<string, unknown> = cloneValue(
      DEFAULT_THEME_SETTINGS,
    );
    let customBlocks: Record<string, unknown>[] = [];
    let sectionBlocks: Record<string, unknown>[] = [];
    let styleOverrides: Record<string, unknown> = {};

    records.forEach((record) => {
      if (record.sectionKey === 'inlineDomStates') {
        return;
      }
      if (record.sectionKey === 'navSections') {
        if (Array.isArray(record.content) && record.content.length > 0) {
          navSections = (record.content as Record<string, unknown>[]).filter(
            (item) =>
              typeof item.id === 'string' && !RETIRED_SECTION_KEYS.has(item.id),
          );
        }
      } else if (record.sectionKey === 'themeSettings') {
        if (isPlainRecord(record.content)) {
          themeSettings = {
            ...cloneValue(DEFAULT_THEME_SETTINGS),
            ...cloneValue(record.content),
          };
        }
      } else if (record.sectionKey === 'customBlocks') {
        if (Array.isArray(record.content)) {
          customBlocks = cloneValue(
            record.content as Record<string, unknown>[],
          );
        }
      } else if (record.sectionKey === 'sectionBlocks') {
        if (Array.isArray(record.content)) {
          sectionBlocks = cloneValue(
            record.content as Record<string, unknown>[],
          );
        }
      } else if (record.sectionKey === 'styleOverrides') {
        if (isPlainRecord(record.content)) {
          styleOverrides = cloneValue(record.content);
        }
      } else if (
        !RETIRED_SECTION_KEYS.has(record.sectionKey) &&
        isPlainRecord(record.content)
      ) {
        const defaultSection =
          defaultPageSections[record.sectionKey] ||
          (SHARED_SECTION_KEYS.has(record.sectionKey)
            ? defaultHomeSections[record.sectionKey]
            : undefined);
        sections[record.sectionKey] = mergeSectionWithDefault(
          defaultSection,
          record.content,
        );
      }
    });

    if (pageName !== 'home') {
      const homeRecords = await this.pageSectionsRepository.find({
        where: { pageName: 'home', locale, isActive: true },
      });
      const hasPageHeader = records.some((r) => r.sectionKey === 'header');
      const hasPageFooter = records.some((r) => r.sectionKey === 'footer');

      homeRecords.forEach((hr) => {
        if (
          hr.sectionKey === 'header' &&
          !hasPageHeader &&
          isPlainRecord(hr.content)
        ) {
          sections.header = mergeSectionWithDefault(
            defaultHomeSections.header,
            hr.content,
          );
        } else if (
          hr.sectionKey === 'footer' &&
          !hasPageFooter &&
          isPlainRecord(hr.content)
        ) {
          sections.footer = mergeSectionWithDefault(
            defaultHomeSections.footer,
            hr.content,
          );
        } else if (
          hr.sectionKey === 'styleOverrides' &&
          isPlainRecord(hr.content)
        ) {
          Object.entries(hr.content).forEach(([k, v]) => {
            if (
              (k.startsWith('header.') || k.startsWith('footer.')) &&
              !(k in styleOverrides)
            ) {
              styleOverrides[k] = cloneValue(v);
            }
          });
        } else if (
          hr.sectionKey === 'sectionBlocks' &&
          Array.isArray(hr.content)
        ) {
          const globalBlocks = (hr.content as Record<string, unknown>[]).filter(
            (b) => b.sectionId === 'header' || b.sectionId === 'footer',
          );
          globalBlocks.forEach((gb) => {
            if (!sectionBlocks.some((sb) => sb.id === gb.id)) {
              sectionBlocks.push(cloneValue(gb));
            }
          });
        }
      });
    }

    const version = this.pageVersionMap.get(cacheKey) ?? this.globalVersion;
    this.pageVersionMap.set(cacheKey, version);

    const response: PageDataResponse = {
      pageName,
      locale,
      version,
      sections,
      navSections,
      themeSettings,
      customBlocks,
      sectionBlocks,
      inlineDomStates: [],
      styleOverrides,
    };

    this.pageDataCache.set(cacheKey, response);
    return response;
  }

  async bulkSave(dto: BulkSavePageSectionsDto): Promise<PageDataResponse> {
    const pageName = dto.pageName;
    const locale = dto.locale;
    const oldFilenames = new Set<string>();
    const newFilenames = new Set<string>();
    let sharedUpdated = false;
    let quizUpdated = false;

    await this.dataSource.transaction(
      async (transactionalEntityManager: EntityManager) => {
        const existingList = await transactionalEntityManager.find(
          PageSection,
          {
            where: { isActive: true },
          },
        );

        const recordMap = new Map<string, PageSection>();
        existingList.forEach((r) => {
          this.extractUploadFilenames(r.content, oldFilenames);
          recordMap.set(`${r.pageName}:${r.locale}:${r.sectionKey}`, r);
        });

        const entitiesToSave = new Map<string, PageSection>();

        const legacyInlineKey = `${pageName}:${locale}:inlineDomStates`;
        const legacyInline = recordMap.get(legacyInlineKey);
        if (legacyInline) {
          legacyInline.isActive = false;
          legacyInline.content = [];
          entitiesToSave.set(legacyInlineKey, legacyInline);
          recordMap.delete(legacyInlineKey);
        }

        if (dto.sections) {
          const result = this.collectSectionsMap(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            dto.sections,
          );
          sharedUpdated = sharedUpdated || result.sharedUpdated;
          quizUpdated = quizUpdated || result.quizUpdated;
        }

        if (dto.navSections) {
          const cleanNav = dto.navSections.filter(
            (item) =>
              typeof item.id === 'string' && !RETIRED_SECTION_KEYS.has(item.id),
          );
          this.collectMetaSection(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            'navSections',
            cleanNav,
          );
        }

        if (dto.themeSettings) {
          sharedUpdated = true;
          this.collectMetaSection(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            'themeSettings',
            dto.themeSettings,
          );
        }

        if (dto.customBlocks) {
          this.collectMetaSection(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            'customBlocks',
            dto.customBlocks,
          );
        }

        if (dto.sectionBlocks) {
          sharedUpdated = true;
          this.collectMetaSection(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            'sectionBlocks',
            dto.sectionBlocks,
          );
        }

        if (dto.styleOverrides) {
          sharedUpdated = true;
          this.collectMetaSection(
            transactionalEntityManager,
            recordMap,
            entitiesToSave,
            pageName,
            locale,
            'styleOverrides',
            dto.styleOverrides,
          );
        }

        if (entitiesToSave.size > 0) {
          await transactionalEntityManager.save(
            PageSection,
            Array.from(entitiesToSave.values()),
          );
        }

        recordMap.forEach((record) => {
          if (record.isActive) {
            this.extractUploadFilenames(record.content, newFilenames);
          }
        });
      },
    );

    const orphanedFilenames: string[] = [];
    oldFilenames.forEach((filename) => {
      if (!newFilenames.has(filename)) {
        orphanedFilenames.push(filename);
      }
    });
    if (orphanedFilenames.length > 0) {
      await this.uploadsService.deleteAssetsByFilenames(orphanedFilenames);
    }

    const version = this.bumpVersionAndInvalidate(
      pageName,
      locale,
      sharedUpdated,
      quizUpdated,
    );

    this.updatesSubject.next({
      pageName,
      locale,
      version,
      timestamp: Date.now(),
      sharedUpdated,
    });

    return this.getPageData({ pageName, locale });
  }

  private bumpVersionAndInvalidate(
    pageName: string,
    locale: string,
    sharedUpdated: boolean,
    quizUpdated = false,
  ): number {
    this.globalVersion = Math.max(this.globalVersion + 1, Date.now());
    const pagesToInvalidate = sharedUpdated
      ? ALL_PAGES
      : quizUpdated && pageName !== 'home'
        ? [pageName, 'home']
        : [pageName];

    for (const targetPage of pagesToInvalidate) {
      const key = `${targetPage}:${locale}`;
      this.pageDataCache.delete(key);
      this.pageVersionMap.set(key, this.globalVersion);
    }
    return this.globalVersion;
  }

  private extractUploadFilenames(data: unknown, results: Set<string>): void {
    if (!data) return;

    if (typeof data === 'string') {
      const match = data.match(UPLOAD_URL_PATTERN);
      if (match && match[1]) {
        results.add(path.basename(match[1]));
      }
    } else if (Array.isArray(data)) {
      for (const item of data) {
        this.extractUploadFilenames(item, results);
      }
    } else if (typeof data === 'object') {
      for (const value of Object.values(data as Record<string, unknown>)) {
        this.extractUploadFilenames(value, results);
      }
    }
  }

  private collectSectionsMap(
    manager: EntityManager,
    recordMap: Map<string, PageSection>,
    entitiesToSave: Map<string, PageSection>,
    pageName: string,
    locale: string,
    sectionsMap: Record<string, Record<string, unknown>>,
  ): { sharedUpdated: boolean; quizUpdated: boolean } {
    let sortOrder = 0;
    let sharedUpdated = false;
    let quizUpdated = false;

    for (const [sectionKey, content] of Object.entries(sectionsMap)) {
      if (RETIRED_SECTION_KEYS.has(sectionKey) || !isPlainRecord(content)) {
        continue;
      }

      const isSharedSection = SHARED_SECTION_KEYS.has(sectionKey);
      const isCrossPageHome = CROSS_PAGE_HOME_KEYS.has(sectionKey);
      const ownerPage = SECTION_PAGE_MAP[sectionKey] || pageName;

      if (!isSharedSection && !isCrossPageHome && ownerPage !== pageName) {
        continue;
      }

      if (isSharedSection) sharedUpdated = true;
      if (isCrossPageHome) quizUpdated = true;

      const targetPages = isSharedSection
        ? ALL_PAGES
        : isCrossPageHome
          ? ['home']
          : [pageName];

      for (const page of targetPages) {
        const mapKey = `${page}:${locale}:${sectionKey}`;
        let existing = entitiesToSave.get(mapKey) || recordMap.get(mapKey);

        if (existing) {
          existing.content = content;
          existing.sortOrder = sortOrder;
          existing.isActive = true;
        } else {
          existing = manager.create(PageSection, {
            pageName: page,
            locale,
            sectionKey,
            content,
            sortOrder,
            isActive: true,
          });
        }
        recordMap.set(mapKey, existing);
        entitiesToSave.set(mapKey, existing);
      }
      sortOrder++;
    }

    return { sharedUpdated, quizUpdated };
  }

  private collectMetaSection(
    manager: EntityManager,
    recordMap: Map<string, PageSection>,
    entitiesToSave: Map<string, PageSection>,
    pageName: string,
    locale: string,
    sectionKey: string,
    content: unknown,
  ): void {
    if (sectionKey === 'themeSettings') {
      for (const targetPage of ALL_PAGES) {
        const mapKey = `${targetPage}:${locale}:${sectionKey}`;
        let existing = entitiesToSave.get(mapKey) || recordMap.get(mapKey);

        if (existing) {
          existing.content = content as
            Record<string, unknown> | Array<unknown>;
          existing.isActive = true;
        } else {
          existing = manager.create(PageSection, {
            pageName: targetPage,
            locale,
            sectionKey,
            content: content as Record<string, unknown> | Array<unknown>,
            sortOrder: 999,
            isActive: true,
          });
        }
        recordMap.set(mapKey, existing);
        entitiesToSave.set(mapKey, existing);
      }
      return;
    }

    if (sectionKey === 'styleOverrides') {
      const incomingOverrides = isPlainRecord(content) ? content : {};

      const globalOverrides: Record<string, unknown> = {};
      Object.entries(incomingOverrides).forEach(([k, v]) => {
        if (k.startsWith('header.') || k.startsWith('footer.')) {
          globalOverrides[k] = v;
        }
      });

      for (const targetPage of ALL_PAGES) {
        const mapKey = `${targetPage}:${locale}:${sectionKey}`;
        let existing = entitiesToSave.get(mapKey) || recordMap.get(mapKey);

        let finalContent: Record<string, unknown>;
        if (targetPage === pageName) {
          finalContent = { ...incomingOverrides };
        } else {
          const prev =
            existing && isPlainRecord(existing.content) ? existing.content : {};
          const localOnly: Record<string, unknown> = {};
          Object.entries(prev).forEach(([k, v]) => {
            if (!k.startsWith('header.') && !k.startsWith('footer.')) {
              localOnly[k] = v;
            }
          });
          finalContent = { ...localOnly, ...globalOverrides };
        }

        if (existing) {
          existing.content = finalContent;
          existing.isActive = true;
        } else {
          existing = manager.create(PageSection, {
            pageName: targetPage,
            locale,
            sectionKey,
            content: finalContent,
            sortOrder: 999,
            isActive: true,
          });
        }
        recordMap.set(mapKey, existing);
        entitiesToSave.set(mapKey, existing);
      }
      return;
    }

    if (sectionKey === 'sectionBlocks') {
      const incomingBlocks = Array.isArray(content)
        ? (content as Record<string, unknown>[])
        : [];
      const globalBlocks = incomingBlocks.filter(
        (b) => b.sectionId === 'header' || b.sectionId === 'footer',
      );

      for (const targetPage of ALL_PAGES) {
        const mapKey = `${targetPage}:${locale}:${sectionKey}`;
        let existing = entitiesToSave.get(mapKey) || recordMap.get(mapKey);

        let finalBlocks: Record<string, unknown>[];
        if (targetPage === pageName) {
          finalBlocks = incomingBlocks;
        } else {
          const prevBlocks =
            existing && Array.isArray(existing.content)
              ? (existing.content as Record<string, unknown>[])
              : [];
          const localBlocks = prevBlocks.filter(
            (b) => b.sectionId !== 'header' && b.sectionId !== 'footer',
          );
          finalBlocks = [...localBlocks, ...globalBlocks];
        }

        if (existing) {
          existing.content = finalBlocks;
          existing.isActive = true;
        } else {
          existing = manager.create(PageSection, {
            pageName: targetPage,
            locale,
            sectionKey,
            content: finalBlocks,
            sortOrder: 999,
            isActive: true,
          });
        }
        recordMap.set(mapKey, existing);
        entitiesToSave.set(mapKey, existing);
      }
      return;
    }

    const mapKey = `${pageName}:${locale}:${sectionKey}`;
    let existing = entitiesToSave.get(mapKey) || recordMap.get(mapKey);

    if (existing) {
      existing.content = content as Record<string, unknown> | Array<unknown>;
      existing.isActive = true;
    } else {
      existing = manager.create(PageSection, {
        pageName,
        locale,
        sectionKey,
        content: content as Record<string, unknown> | Array<unknown>,
        sortOrder: 999,
        isActive: true,
      });
    }
    recordMap.set(mapKey, existing);
    entitiesToSave.set(mapKey, existing);
  }

  async create(dto: CreatePageSectionDto): Promise<PageSection> {
    const pageSection = this.pageSectionsRepository.create(dto);
    const saved = await this.pageSectionsRepository.save(pageSection);
    this.bumpVersionAndInvalidate(saved.pageName, saved.locale, false);
    return saved;
  }

  async findAll(): Promise<PageSection[]> {
    return this.pageSectionsRepository.find({
      order: { sortOrder: 'ASC' },
    });
  }

  async findOne(id: number): Promise<PageSection> {
    const pageSection = await this.pageSectionsRepository.findOne({
      where: { id },
    });
    if (!pageSection) {
      throw new NotFoundException(`PageSection with ID ${id} not found`);
    }
    return pageSection;
  }

  async update(id: number, dto: UpdatePageSectionDto): Promise<PageSection> {
    const pageSection = await this.findOne(id);
    Object.assign(pageSection, dto);
    const saved = await this.pageSectionsRepository.save(pageSection);
    this.bumpVersionAndInvalidate(saved.pageName, saved.locale, false);
    return saved;
  }

  async remove(id: number): Promise<PageSection> {
    const pageSection = await this.findOne(id);
    const removed = await this.pageSectionsRepository.softRemove(pageSection);
    this.bumpVersionAndInvalidate(
      pageSection.pageName,
      pageSection.locale,
      false,
    );
    return removed;
  }
}
