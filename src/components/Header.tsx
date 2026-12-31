import React from 'react';
import { Play } from 'lucide-react';
import { ServerIcon } from './ServerIcon.tsx';

export type TabType = 'requisiti' | 'configuratore' | 'modelli' | 'playground' | 'lan_clients' | 'vram_calc' | 'glossario';

interface HeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  serverRunning: boolean;
  onToggleServer: () => void;
  endpointUrl: string;
  onReplayTour?: () => void;
}

const NAV_ITEMS: { id: TabType; label: string }[] = [
  { id: 'requisiti', label: 'Requisiti' },
  { id: 'configuratore', label: 'Configura' },
  { id: 'modelli', label: 'Modelli' },
  { id: 'playground', label: 'API' },
  { id: 'lan_clients', label: 'LAN' },
  { id: 'vram_calc', label: 'VRAM' },
  { id: 'glossario', label: 'Glossario' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  serverRunning,
  onToggleServer,
  endpointUrl,
  onReplayTour,
}) => {
  return (
    <header className="border-b border-[#E5DAC6] bg-[#FAF8F5]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 gap-3">
          <button
            type="button"
            onClick={() => onTabChange('requisiti')}
            title="Torna alla Home"
            aria-label="Home"
            className="h-9 w-9 p-1 flex items-center justify-center rounded border border-[#D8CCB7] bg-[#FAF8F5] hover:border-[#8B4513] transition cursor-pointer shrink-0"
          >
            <ServerIcon
              className="h-full w-full object-contain mix-blend-multiply"
              alt="Logo Server AI"
            />
          </button>

          <nav
            aria-label="Sezioni principali"
            className="hidden md:flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`px-3 py-1.5 text-xs font-serif border-b-2 whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#8B4513] text-[#8B4513] font-semibold'
                      : 'border-transparent text-[#6D6252] hover:text-[#241F1A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline font-mono text-[11px] text-[#7A6D5B] whitespace-nowrap">
              {endpointUrl.replace('http://', '')}
            </span>

            {onReplayTour && (
              <button
                onClick={onReplayTour}
                type="button"
                data-testid="replay-tour-btn"
                title="Rivedi l'animazione PC → Server"
                className="flex items-center gap-1 px-2 py-1 text-xs font-serif text-[#8B4513] hover:text-[#66310C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3 h-3 stroke-[2]" />
                <span>Intro</span>
              </button>
            )}

            <button
              onClick={onToggleServer}
              type="button"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-serif transition-colors cursor-pointer whitespace-nowrap ${
                serverRunning
                  ? 'border-[#3B6E47]/40 text-[#2B5435] hover:bg-[#EEF5EF]'
                  : 'border-[#CBBDA8] text-[#6D6252] hover:bg-[#F3EDE2]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${serverRunning ? 'bg-[#3B6E47]' : 'bg-[#A86438]'}`} />
              <span>{serverRunning ? 'Attivo' : 'Sospeso'}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Sezioni principali mobile"
          className="flex md:hidden items-center justify-between gap-0.5 overflow-x-auto border-t border-[#ECE3D4] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`px-1.5 py-2 text-[11px] font-serif border-b-2 whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#8B4513] text-[#8B4513] font-semibold'
                    : 'border-transparent text-[#6D6252] hover:text-[#241F1A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
