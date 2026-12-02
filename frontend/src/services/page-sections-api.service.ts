import { API_BASE_URL, apiClient } from './api-client';
import type {
  PageDataResponse,
  PageVersionResponse,
  BulkSavePayload,
  PageSectionItem,
} from '@/composables/website-editor/types';

export const pageSectionsApiService = {
  async getPageData(
    pageName = 'home',
    locale = 'th-TH',
    signal?: AbortSignal,
  ): Promise<PageDataResponse> {
    const { data } = await apiClient.get<PageDataResponse>('/page-sections', {
      params: { pageName, locale },
      ...(signal ? { signal } : {}),
    });
    return data;
  },

  async getVersion(pageName = 'home', locale = 'th-TH'): Promise<PageVersionResponse> {
    const { data } = await apiClient.get<PageVersionResponse>('/page-sections/version', {
      params: { pageName, locale },
    });
    return data;
  },

  getStreamUrl(): string {
    return `${API_BASE_URL}/api/page-sections/stream`;
  },

  async bulkSave(payload: BulkSavePayload): Promise<PageDataResponse> {
    const { data } = await apiClient.post<PageDataResponse>('/page-sections/bulk-save', payload);
    return data;
  },

  async getAllSections(): Promise<PageSectionItem[]> {
    const { data } = await apiClient.get<PageSectionItem[]>('/page-sections/list');
    return data;
  },
};
