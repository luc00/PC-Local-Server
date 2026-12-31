/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header, TabType } from './components/Header.tsx';
import { HardwareRequirementsSection } from './components/HardwareRequirementsSection.tsx';
import { ServerConfigurator } from './components/ServerConfigurator.tsx';
import { ModelCatalog } from './components/ModelCatalog.tsx';
import { ApiTestBench } from './components/ApiTestBench.tsx';
import { LanClientsGuide } from './components/LanClientsGuide.tsx';
import { VramCalculator } from './components/VramCalculator.tsx';
import { GlossarioComponent } from './components/GlossarioComponent.tsx';
import { ServerIcon } from './components/ServerIcon.tsx';
import { PcToServerLoader } from './components/PcToServerLoader.tsx';

function shouldShowInitialLoader(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') !== '1' && params.get('skipLoader') !== '1';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('requisiti');
  const [serverRunning, setServerRunning] = useState<boolean>(true);
  const [endpointUrl, setEndpointUrl] = useState<string>('http://localhost:11434/v1');
  const [showLoader, setShowLoader] = useState<boolean>(() => shouldShowInitialLoader());
  const [loaderSession, setLoaderSession] = useState<{ key: number; autoClose: boolean }>({
    key: 0,
    autoClose: true,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as TabType;
    if (tabParam && ['requisiti', 'configuratore', 'modelli', 'playground', 'lan_clients', 'vram_calc', 'glossario'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, []);

  const handleReplayTour = () => {
    setLoaderSession((prev) => ({ key: prev.key + 1, autoClose: true }));
    setShowLoader(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#241F1A] flex flex-col font-serif selection:bg-[#E8DFC9] selection:text-[#8B4513] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {showLoader && (
        <PcToServerLoader
          key={loaderSession.key}
          autoCloseOnEnd={loaderSession.autoClose}
          onComplete={() => setShowLoader(false)}
        />
      )}

      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        serverRunning={serverRunning}
        onToggleServer={() => setServerRunning(!serverRunning)}
        endpointUrl={endpointUrl}
        onReplayTour={handleReplayTour}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8">
        {activeTab === 'requisiti' && (
          <HardwareRequirementsSection
            onGoToConfigurator={() => setActiveTab('configuratore')}
            onGoToModels={() => setActiveTab('modelli')}
          />
        )}

        {activeTab === 'configuratore' && (
          <ServerConfigurator
            onGoToPlayground={() => setActiveTab('playground')}
            onGoToLanClients={() => setActiveTab('lan_clients')}
          />
        )}

        {activeTab === 'modelli' && <ModelCatalog />}

        {activeTab === 'playground' && (
          <ApiTestBench
            endpointUrl={endpointUrl}
            onUpdateEndpointUrl={setEndpointUrl}
            serverRunning={serverRunning}
          />
        )}

        {activeTab === 'lan_clients' && <LanClientsGuide />}

        {activeTab === 'vram_calc' && <VramCalculator />}

        {activeTab === 'glossario' && <GlossarioComponent />}
      </main>

      <footer className="border-t border-[#E5DAC6] py-5 text-xs text-[#7A6D5B] font-serif mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('glossario')}
            className="flex items-center gap-2 hover:text-[#8B4513] transition cursor-pointer"
          >
            <ServerIcon className="h-5 w-5 object-contain mix-blend-multiply" alt="Logo Server AI" />
            <span>Glossario</span>
          </button>

          <span className="font-mono text-[11px] text-[#8A7C6A]">
            OpenAI v1 API · 100% locale
          </span>
        </div>
      </footer>
    </div>
  );
}
