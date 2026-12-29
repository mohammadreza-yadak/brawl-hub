import { useCallback, useEffect, useMemo, useState } from 'react';
import { WifiOff } from 'lucide-react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import InstallGuideModal from './components/InstallGuideModal';
import SettingsModal from './components/SettingsModal';
import TrioDetailModal from './components/TrioDetailModal';
import BrawlerModal from './components/BrawlerModal';
import LiveMapsPage from './pages/LiveMapsPage';
import BrawlersPage from './pages/BrawlersPage';
import RankedPage from './pages/RankedPage';
import StarrParkPage from './pages/StarrParkPage';
import {
  clearBrawlCache,
  fetchBrawlers,
  fetchEvents,
  fetchRankedMaps,
} from './services/brawlApi';
import { buildBrawlerIndex } from './utils/brawlerMatcher';

export default function App() {
  const [activeTab, setActiveTab] = useState('maps');
  const [draftMapContext, setDraftMapContext] = useState(null);
  const [isOnline, setIsOnline] = useState(true);

  const [eventsState, setEventsState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  const [brawlersState, setBrawlersState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  const [rankedMapsState, setRankedMapsState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Global cross-linked modals (Brawler Profile <-> Starr Park Trio)
  const [globalTrio, setGlobalTrio] = useState(null);
  const [globalBrawler, setGlobalBrawler] = useState(null);

  const brawlerIndex = useMemo(
    () => buildBrawlerIndex(brawlersState.data?.list),
    [brawlersState.data?.list]
  );

  // PWA Install handling (beforeinstallprompt) & Online/Offline awareness
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  });
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  useEffect(() => {
    const onBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const loadEvents = useCallback(async ({ forceRefresh = false } = {}) => {
    setEventsState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));
    try {
      const result = await fetchEvents({ forceRefresh });
      setIsOnline(!result.isOfflineFallback);
      setEventsState({ data: result, loading: false, error: null });
    } catch (err) {
      setIsOnline(false);
      setEventsState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'خطا در دریافت مپ‌ها',
      }));
    }
  }, []);

  const loadBrawlers = useCallback(async ({ forceRefresh = false } = {}) => {
    setBrawlersState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));
    try {
      const result = await fetchBrawlers({ forceRefresh });
      if (!result.isOfflineFallback) setIsOnline(true);
      setBrawlersState({ data: result, loading: false, error: null });
    } catch (err) {
      setIsOnline(false);
      setBrawlersState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'خطا در دریافت براولرها',
      }));
    }
  }, []);

  const loadRankedMaps = useCallback(async ({ forceRefresh = false } = {}) => {
    setRankedMapsState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));
    try {
      const result = await fetchRankedMaps({ forceRefresh });
      if (!result.isOfflineFallback) setIsOnline(true);
      setRankedMapsState({ data: result, loading: false, error: null });
    } catch (err) {
      setIsOnline(false);
      setRankedMapsState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'خطا در دریافت مپ‌های رنکد',
      }));
    }
  }, []);

  useEffect(() => {
    loadEvents();
    loadBrawlers();
    loadRankedMaps();
  }, [loadEvents, loadBrawlers, loadRankedMaps]);

  const handleManualRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      await Promise.all([
        loadEvents({ forceRefresh: true }),
        loadBrawlers({ forceRefresh: true }),
        loadRankedMaps({ forceRefresh: true }),
      ]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleClearCacheAndRefresh = async () => {
    clearBrawlCache();
    await handleManualRefresh();
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstallGuide(true);
    }
  };

  const handleOpenDraftAssistant = (mapInfo) => {
    setDraftMapContext({ ...mapInfo, _ts: Date.now() });
    setActiveTab('ranked');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#0A0E1A] text-slate-100">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onRefresh={handleManualRefresh}
        isRefreshing={isRefreshing}
        onOpenSettings={() => setShowSettings(true)}
        canInstall={Boolean(deferredPrompt)}
        isInstalled={isInstalled}
        onInstallClick={handleInstallClick}
      />

      {/* Global Offline Awareness Pill */}
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="sticky top-16 z-30 flex justify-center px-4 pt-2.5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-[#1A1610]/95 px-3.5 py-1.5 text-xs font-bold text-amber-200 shadow-lg backdrop-blur-md">
            <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>حالت آفلاین • نمایش آخرین اطلاعات ذخیره‌شده</span>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 pt-5 mb-nav-safe md:pb-12">
        {activeTab === 'maps' && (
          <LiveMapsPage
            eventsState={eventsState}
            brawlerIndex={brawlerIndex}
            onRetry={() => loadEvents({ forceRefresh: true })}
            onOpenDraftAssistant={handleOpenDraftAssistant}
          />
        )}
        {activeTab === 'brawlers' && (
          <BrawlersPage
            brawlersState={brawlersState}
            brawlerIndex={brawlerIndex}
            onOpenTrio={setGlobalTrio}
            onRetry={() => loadBrawlers({ forceRefresh: true })}
          />
        )}
        {activeTab === 'ranked' && (
          <RankedPage
            eventsState={eventsState}
            rankedMapsState={rankedMapsState}
            brawlerIndex={brawlerIndex}
            preselectedMap={draftMapContext}
            onOpenTrio={setGlobalTrio}
          />
        )}
        {activeTab === 'starrpark' && (
          <StarrParkPage brawlerIndex={brawlerIndex} />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <InstallGuideModal
        open={showInstallGuide}
        onClose={() => setShowInstallGuide(false)}
      />

      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        onClearCacheAndRefresh={handleClearCacheAndRefresh}
        isInstalled={isInstalled}
        canInstall={Boolean(deferredPrompt)}
        onInstallClick={handleInstallClick}
      />

      {/* Global Trio Modal when opened from Brawlers or Ranked tabs */}
      <TrioDetailModal
        trio={globalTrio}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={(b) => {
          setGlobalTrio(null);
          setGlobalBrawler(b);
        }}
        onClose={() => setGlobalTrio(null)}
      />

      <BrawlerModal
        brawler={globalBrawler}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={setGlobalBrawler}
        onOpenTrio={(trio) => {
          setGlobalBrawler(null);
          setGlobalTrio(trio);
        }}
        onClose={() => setGlobalBrawler(null)}
      />
    </div>
  );
}
