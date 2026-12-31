import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HardwareSpecs,
  evaluateHardware,
  CompatibilityResult,
} from '../utils/hardwareChecker.ts';

interface HardwareRequirementsSectionProps {
  onGoToConfigurator: () => void;
  onGoToModels: () => void;
}

export const HardwareRequirementsSection: React.FC<HardwareRequirementsSectionProps> = ({
  onGoToConfigurator,
  onGoToModels,
}) => {
  const [specs, setSpecs] = useState<HardwareSpecs>({
    gpuVendor: 'nvidia',
    gpuModel: 'NVIDIA GeForce RTX 4060 (8 GB)',
    vramGB: 8,
    ramGB: 16,
    storageType: 'nvme_ssd',
    storageFreeGB: 80,
    os: 'windows',
  });

  const evaluation: CompatibilityResult = evaluateHardware(specs);

  const applyPreset = (preset: 'base' | 'workstation' | 'apple' | 'minipc') => {
    if (preset === 'base') {
      setSpecs({
        gpuVendor: 'nvidia',
        gpuModel: 'NVIDIA GeForce RTX 4060 / 3060 (8-12 GB)',
        vramGB: 8,
        ramGB: 16,
        storageType: 'nvme_ssd',
        storageFreeGB: 100,
        os: 'windows',
      });
    } else if (preset === 'workstation') {
      setSpecs({
        gpuVendor: 'nvidia',
        gpuModel: 'NVIDIA RTX 3090 / 4090 (24 GB) o Doppia GPU',
        vramGB: 24,
        ramGB: 64,
        storageType: 'nvme_ssd',
        storageFreeGB: 400,
        os: 'linux',
      });
    } else if (preset === 'apple') {
      setSpecs({
        gpuVendor: 'apple',
        gpuModel: 'Apple Mac Studio / MacBook Pro (M-Series Unified RAM)',
        vramGB: 0,
        ramGB: 64,
        storageType: 'nvme_ssd',
        storageFreeGB: 500,
        os: 'macos',
      });
    } else {
      setSpecs({
        gpuVendor: 'cpu_only',
        gpuModel: 'Solo CPU (Intel Core / AMD Ryzen con grafica integrata)',
        vramGB: 0,
        ramGB: 16,
        storageType: 'sata_ssd',
        storageFreeGB: 30,
        os: 'windows',
      });
    }
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Essential Title + Hardware Requirements */}
      <section aria-labelledby="requisiti-hardware-heading" className="space-y-6">
        <h1
          id="requisiti-hardware-heading"
          className="font-vintage-serif text-2xl sm:text-3xl text-[#241F1A] font-bold tracking-tight"
        >
          Requisiti Hardware Server AI
        </h1>

        <ul className="divide-y divide-[#E8DFCE] border-y border-[#E5DAC6] text-sm text-[#2C261F] leading-relaxed">
          <li className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
            <span className="font-bold text-[#1E1A16] sm:w-32 shrink-0">VRAM</span>
            <div className="text-[#473E33] space-y-1">
              <p>
                <strong>Base (3B–8B):</strong> almeno <strong>8 GB</strong> (es. RTX 3060/4060).
              </p>
              <p>
                <strong>Avanzato (30B–70B+):</strong> <strong>32–64+ GB</strong> (doppia GPU o Apple Silicon / AMD memoria unificata).
              </p>
            </div>
          </li>
          <li className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
            <span className="font-bold text-[#1E1A16] sm:w-32 shrink-0">RAM</span>
            <span className="text-[#473E33]">
              Almeno <strong>16 GB</strong> (<strong>32–64+ GB</strong> per modelli pesanti o memoria condivisa).
            </span>
          </li>
          <li className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
            <span className="font-bold text-[#1E1A16] sm:w-32 shrink-0">Disco</span>
            <span className="text-[#473E33]">
              <strong>SSD NVMe</strong> veloce per ridurre i tempi di caricamento dei modelli.
            </span>
          </li>
        </ul>
      </section>

      {/* Interactive PC Checker */}
      <section aria-labelledby="perizia-calcolatore-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 id="perizia-calcolatore-heading" className="font-vintage-serif text-xl font-bold text-[#241F1A]">
            Verifica PC
          </h2>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              { id: 'base', label: 'Base 8GB' },
              { id: 'workstation', label: '24GB' },
              { id: 'apple', label: 'Mac 64GB' },
              { id: 'minipc', label: 'Solo CPU' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id as 'base' | 'workstation' | 'apple' | 'minipc')}
                type="button"
                className="px-2.5 py-1 rounded border border-[#D8CCB7] hover:border-[#8B4513] text-[#473E33] hover:text-[#8B4513] transition cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'nvidia', label: 'NVIDIA' },
                { id: 'apple', label: 'Apple Silicon' },
                { id: 'amd', label: 'AMD' },
                { id: 'cpu_only', label: 'Solo CPU' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    const v = item.id as HardwareSpecs['gpuVendor'];
                    setSpecs({
                      ...specs,
                      gpuVendor: v,
                      vramGB: v === 'apple' ? 0 : v === 'cpu_only' ? 0 : specs.vramGB === 0 ? 8 : specs.vramGB,
                    });
                  }}
                  className={`py-2 px-3 rounded border text-xs transition cursor-pointer ${
                    specs.gpuVendor === item.id
                      ? 'bg-[#8B4513] border-[#8B4513] text-[#FAF8F5] font-semibold'
                      : 'border-[#D8CCB7] text-[#4A4032] hover:border-[#8B4513]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {specs.gpuVendor !== 'apple' && specs.gpuVendor !== 'cpu_only' ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="vram-slider-vintage" className="font-semibold text-[#241F1A]">
                    VRAM
                  </label>
                  <span className="font-mono font-bold text-[#8B4513]">{specs.vramGB} GB</span>
                </div>
                <input
                  id="vram-slider-vintage"
                  type="range"
                  min="2"
                  max="48"
                  step="2"
                  value={specs.vramGB}
                  onChange={(e) => setSpecs({ ...specs, vramGB: parseInt(e.target.value, 10) })}
                  className="w-full accent-[#8B4513] h-1.5 bg-[#E2D8C6] rounded cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#8C7E6C]">
                  <span>2 GB</span>
                  <span>8 GB</span>
                  <span>24 GB</span>
                  <span>48 GB</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#6D604E] italic border-l-2 border-[#D8CCB7] pl-3">
                {specs.gpuVendor === 'apple'
                  ? 'Memoria unificata Metal condivisa dinamicamente.'
                  : 'Inferenza su CPU: modelli 3B–7B consigliati (3–8 tok/s).'}
              </p>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="ram-slider-vintage" className="font-semibold text-[#241F1A]">
                  RAM di sistema
                </label>
                <span className="font-mono font-bold text-[#2B5435]">{specs.ramGB} GB</span>
              </div>
              <input
                id="ram-slider-vintage"
                type="range"
                min="8"
                max="128"
                step="8"
                value={specs.ramGB}
                onChange={(e) => setSpecs({ ...specs, ramGB: parseInt(e.target.value, 10) })}
                className="w-full accent-[#2B5435] h-1.5 bg-[#E2D8C6] rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#8C7E6C]">
                <span>8 GB</span>
                <span>16 GB</span>
                <span>64 GB</span>
                <span>128 GB</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="storage-select" className="text-xs font-semibold text-[#241F1A] block">
                  Disco
                </label>
                <select
                  id="storage-select"
                  value={specs.storageType}
                  onChange={(e) => setSpecs({ ...specs, storageType: e.target.value as HardwareSpecs['storageType'] })}
                  className="w-full bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#8B4513]"
                >
                  <option value="nvme_ssd">SSD NVMe</option>
                  <option value="sata_ssd">SSD SATA</option>
                  <option value="hdd">HDD</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="os-select" className="text-xs font-semibold text-[#241F1A] block">
                  Sistema operativo
                </label>
                <select
                  id="os-select"
                  value={specs.os}
                  onChange={(e) => setSpecs({ ...specs, os: e.target.value as HardwareSpecs['os'] })}
                  className="w-full bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#8B4513]"
                >
                  <option value="windows">Windows</option>
                  <option value="linux">Linux</option>
                  <option value="macos">macOS</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E5DAC6] lg:pl-8 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#E5DAC6] pb-3">
              <div>
                <span className="font-mono text-3xl font-bold text-[#241F1A]">{evaluation.score}</span>
                <span className="text-xs text-[#8A7C6A] font-mono ml-1">/100</span>
              </div>
              <span className="text-xs font-semibold text-[#8B4513]">{evaluation.tier}</span>
            </div>

            <p className="text-xs text-[#4A4033] leading-relaxed">{evaluation.summary}</p>

            <div className="divide-y divide-[#ECE3D4] border-y border-[#E5DAC6]">
              {evaluation.runnableModels.slice(0, 4).map(({ model, estimatedTokSec }) => (
                <div key={model.id} className="py-2 flex items-center justify-between text-xs gap-2">
                  <div className="min-w-0">
                    <span className="font-semibold text-[#241F1A] block truncate">{model.name}</span>
                    <span className="text-[11px] text-[#7C705E] font-mono">
                      {model.defaultQuant} · {model.minVramGB}GB
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#2B5435] shrink-0">
                    {estimatedTokSec}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={onGoToConfigurator}
                type="button"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded bg-[#8B4513] hover:bg-[#72380F] text-[#FAF8F5] text-xs font-semibold transition cursor-pointer"
              >
                <span>Configura Server</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onGoToModels}
                type="button"
                className="py-2 px-3 rounded border border-[#D5C9B5] hover:border-[#8B4513] text-[#4A4032] text-xs transition cursor-pointer"
              >
                Modelli
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reference Table */}
      <section aria-labelledby="tabella-fasce-heading" className="space-y-3">
        <h2 id="tabella-fasce-heading" className="font-vintage-serif text-lg font-bold text-[#241F1A]">
          Fasce di riferimento
        </h2>
        <div className="overflow-x-auto border-y border-[#E5DAC6] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full text-left text-xs">
            <thead className="text-[#6D604E] border-b border-[#E5DAC6] text-[11px] uppercase tracking-wide">
              <tr>
                <th className="py-2.5 pr-4 font-semibold">Fascia</th>
                <th className="py-2.5 pr-4 font-semibold">Modelli</th>
                <th className="py-2.5 pr-4 font-semibold">VRAM</th>
                <th className="py-2.5 pr-4 font-semibold">RAM</th>
                <th className="py-2.5 pr-4 font-semibold">Disco</th>
                <th className="py-2.5 font-semibold">Uso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7D8] text-[#3D352B]">
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-[#8B4513]">Base</td>
                <td className="py-2.5 pr-4 font-mono text-[11px]">Llama 3.2 3B, Qwen 2.5 3B</td>
                <td className="py-2.5 pr-4 font-mono text-[#2B5435]">4–6 GB</td>
                <td className="py-2.5 pr-4 font-mono">8–16 GB</td>
                <td className="py-2.5 pr-4">SSD ≥15 GB</td>
                <td className="py-2.5">Laptop e PC base</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-[#8B4513]">Consigliata</td>
                <td className="py-2.5 pr-4 font-mono text-[11px]">Llama 3.1 8B, DeepSeek R1 8B</td>
                <td className="py-2.5 pr-4 font-mono text-[#2B5435]">8–12 GB</td>
                <td className="py-2.5 pr-4 font-mono">16–32 GB</td>
                <td className="py-2.5 pr-4">NVMe ≥30 GB</td>
                <td className="py-2.5">Uso quotidiano e codice</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-[#8B4513]">Intermedia</td>
                <td className="py-2.5 pr-4 font-mono text-[11px]">Qwen Coder 14B/32B, Mistral NeMo</td>
                <td className="py-2.5 pr-4 font-mono text-[#2B5435]">16–24 GB</td>
                <td className="py-2.5 pr-4 font-mono">32–64 GB</td>
                <td className="py-2.5 pr-4">NVMe ≥60 GB</td>
                <td className="py-2.5">Sviluppo avanzato</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-[#8B4513]">Avanzata</td>
                <td className="py-2.5 pr-4 font-mono text-[11px]">Llama 3.3 70B, DeepSeek R1 70B</td>
                <td className="py-2.5 pr-4 font-mono text-[#2B5435]">40–64+ GB</td>
                <td className="py-2.5 pr-4 font-mono">64–128 GB</td>
                <td className="py-2.5 pr-4">NVMe ≥100 GB</td>
                <td className="py-2.5">Workstation e server</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
