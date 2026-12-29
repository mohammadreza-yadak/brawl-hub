import { NAV_TABS } from './Header';

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0D1324]/95 backdrop-blur-xl pb-safe md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 pt-1.5">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex select-none flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition-all active:scale-95 ${
                isActive ? 'text-[#FACC15]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#FACC15]" />
              )}
              <div className="relative">
                <Icon className="h-5 w-5" />
                {tab.badge && (
                  <span className="absolute -left-3 -top-1.5 rounded-full bg-[#1A233D] px-1 text-[8px] font-extrabold text-slate-300 ring-1 ring-white/15">
                    {tab.badge.replace('فاز ', 'F')}
                  </span>
                )}
              </div>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
