import { onBeforeUnmount, onMounted } from 'vue';
import { useWebsiteEditor, type ActivePage } from '@/composables/use-website-editor';
import { pageSectionsApiService } from '@/services/page-sections-api.service';

interface LiveUpdatePayload {
  pageName?: string;
  locale?: string;
  version?: number;
  sharedUpdated?: boolean;
  type?: string;
}

export function usePublicPageSync(pageName: ActivePage): void {
  const { editorLocale, lastSyncedVersion, isUsingFallback, fetchPageData } = useWebsiteEditor();

  let liveSyncChannel: BroadcastChannel | null = null;
  let eventSource: EventSource | null = null;

  const shouldRefresh = (payload: LiveUpdatePayload): boolean => {
    if (payload.locale && payload.locale !== editorLocale.value) return false;
    if (payload.pageName && payload.pageName !== pageName && !payload.sharedUpdated) return false;
    if (typeof payload.version === 'number' && payload.version === lastSyncedVersion.value) {
      return false;
    }
    return true;
  };

  const handleVisibilityChange = async (): Promise<void> => {
    if (document.visibilityState !== 'visible') return;
    try {
      const latest = await pageSectionsApiService.getVersion(pageName, editorLocale.value);
      if (isUsingFallback.value || latest.version !== lastSyncedVersion.value) {
        await fetchPageData(pageName, editorLocale.value, { silent: true });
      }
    } catch {
      void 0;
    }
  };

  const onVisibilityChange = (): void => {
    void handleVisibilityChange();
  };

  onMounted(async () => {
    await fetchPageData(pageName, editorLocale.value);

    if (typeof window === 'undefined') return;

    if ('BroadcastChannel' in window) {
      liveSyncChannel = new BroadcastChannel('botbuilder-live-sync');
      liveSyncChannel.onmessage = (ev: MessageEvent<LiveUpdatePayload>) => {
        if (ev.data?.type === 'content-saved' && shouldRefresh(ev.data)) {
          void fetchPageData(pageName, editorLocale.value, { silent: true });
        }
      };
    }

    if ('EventSource' in window) {
      try {
        eventSource = new EventSource(pageSectionsApiService.getStreamUrl());
        eventSource.addEventListener('page-updated', (event: Event) => {
          const messageEvent = event as MessageEvent<string>;
          try {
            const payload = JSON.parse(messageEvent.data) as LiveUpdatePayload;
            if (shouldRefresh(payload)) {
              void fetchPageData(pageName, editorLocale.value, { silent: true });
            }
          } catch {
            void 0;
          }
        });
      } catch {
        void 0;
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
  });

  onBeforeUnmount(() => {
    liveSyncChannel?.close();
    eventSource?.close();
    document.removeEventListener('visibilitychange', onVisibilityChange);
  });
}
