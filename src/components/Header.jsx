import { RefreshCw, Download, Map, Users, Trophy, Sparkles, Settings } from 'lucide-react';

export const NAV_TABS = [
  { id: 'maps', label: 'مپ‌های لایو', icon: Map, badge: null },
  { id: 'brawlers', label: 'براولرها', icon: Users, badge: null },
  { id: 'ranked', label: 'رنکد', icon: Trophy, badge: null },
  { id: 'starrpark', label: 'استار پارک', icon: Sparkles, badge: null },
];

export default function Header({
  activeTab,
  onSelectTab,
  onRefresh,
  isRefreshing,
  onOpenSettings,
  canInstall,
  isInstalled,
  onInstallClick,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0E1A]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('maps')}
          className="flex select-none items-center gap-2.5 text-right transition-transform active:scale-[0.98]"
        >
          <img
            src={`${import.meta.env.BASE_URL}icons/icon.svg`}
            alt="لوگوی براول هاب"
            className="h-9 w-9 rounded-xl border border-[#FACC15]/30 shadow-md shadow-[#FACC15]/10"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black tracking-tight text-white">
                براول هاب
              </span>
              <span className="rounded-md bg-[#FACC15]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#FACC15]">
                v1.0
              </span>
            </div>
            <span className="block text-[10px] font-semibold tracking-wider text-slate-400">
              BRAWL HUB
            </span>
          </div>
        </button>

        {/* Desktop Top Navbar */}
        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1.5 md:flex">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex select-none items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-bold transition-all active:scale-[0.98] ${
                  isActive
                    ? 'bg-[#131A2E] text-[#FACC15] ring-1 ring-[#FACC15]/35 shadow-sm shadow-[#FACC15]/10'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="تنظیمات و درباره برنامه"
            title="تنظیمات و درباره برنامه"
            className="flex h-9 w-9 select-none items-center justify-center rounded-xl border border-white/10 bg-[#131A2E] text-slate-200 transition-all hover:border-[#FACC15]/40 hover:text-[#FACC15] active:scale-[0.96]"
          >
            <Settings className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="بروزرسانی داده‌ها"
            title="بروزرسانی داده‌ها"
            className="flex h-9 w-9 select-none items-center justify-center rounded-xl border border-white/10 bg-[#131A2E] text-slate-200 transition-all hover:border-[#22D3EE]/40 hover:text-[#22D3EE] active:scale-[0.96] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-[#22D3EE]' : ''}`} />
          </button>

          {!isInstalled && (
            <button
              type="button"
              onClick={onInstallClick}
              className={`flex h-9 select-none items-center gap-1.5 rounded-xl px-2.5 text-xs font-extrabold transition-all active:scale-[0.97] sm:px-3 ${
                canInstall
                  ? 'bg-[#FACC15] text-[#0A0E1A] shadow-md shadow-[#FACC15]/20 hover:bg-[#fde047]'
                  : 'border border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15] hover:bg-[#FACC15]/20'
              }`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">نصب اپ</span>
              <span className="sm:hidden">نصب</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
