import React, { useState } from 'react';
import { calculateVramFormula } from '../utils/hardwareChecker.ts';

export const VramCalculator: React.FC = () => {
  const [paramsB, setParamsB] = useState<number>(8);
  const [quantBits, setQuantBits] = useState<number>(4);
  const [contextLength, setContextLength] = useState<number>(8192);

  const calc = calculateVramFormula(paramsB, quantBits, contextLength);

  const recommendedGpu =
    calc.totalVramGB <= 8
      ? '8 GB (RTX 4060)'
      : calc.totalVramGB <= 12
      ? '12 GB (RTX 3060/4070)'
      : calc.totalVramGB <= 16
      ? '16 GB (RTX 4080)'
      : calc.totalVramGB <= 24
      ? '24 GB (RTX 3090/4090)'
      : 'Doppia GPU 48GB / Mac 64GB+';

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b border-[#E5DAC6] pb-4">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Calcolatore VRAM
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">Parametri</span>
              <span className="font-mono font-bold text-[#8B4513]">{paramsB}B</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {[3, 7, 8, 12, 14, 32, 70].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setParamsB(b)}
                  className={`py-1.5 rounded text-xs font-mono border transition cursor-pointer ${
                    paramsB === b
                      ? 'bg-[#8B4513] text-[#FAF8F5] border-[#8B4513] font-semibold'
                      : 'border-[#D5C9B5] text-[#4A4032] hover:border-[#8B4513]'
                  }`}
                >
                  {b}B
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">Quantizzazione</span>
              <span className="font-mono font-bold text-[#2B5435]">{quantBits} bit</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[4, 5, 8, 16].map((bits) => (
                <button
                  key={bits}
                  type="button"
                  onClick={() => setQuantBits(bits)}
                  className={`py-1.5 rounded text-xs font-mono border transition cursor-pointer ${
                    quantBits === bits
                      ? 'bg-[#8B4513] text-[#FAF8F5] border-[#8B4513] font-semibold'
                      : 'border-[#D5C9B5] text-[#4A4032] hover:border-[#8B4513]'
                  }`}
                >
                  {bits}-bit
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">Contesto</span>
              <span className="font-mono font-bold text-[#241F1A]">{contextLength / 1024}k</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[4096, 8192, 16384, 32768].map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setContextLength(len)}
                  className={`py-1.5 rounded text-xs font-mono border transition cursor-pointer ${
                    contextLength === len
                      ? 'bg-[#8B4513] text-[#FAF8F5] border-[#8B4513] font-semibold'
                      : 'border-[#D5C9B5] text-[#4A4032] hover:border-[#8B4513]'
                  }`}
                >
                  {len / 1024}k
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] font-typewriter text-[#7A6D5B] pt-2 border-t border-[#E5DAC6]">
            VRAM = (Parametri × Bits / 8) × 1.2 + KV_Cache
          </p>
        </div>

        <div className="lg:col-span-6 lg:border-l lg:border-[#E5DAC6] lg:pl-8 space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#E5DAC6] pb-4 gap-4">
            <div>
              <span className="text-xs text-[#6D604E] block">VRAM minima</span>
              <span className="text-4xl font-mono font-bold text-[#8B4513]">
                {calc.totalVramGB} <span className="text-lg text-[#241F1A]">GB</span>
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#6D604E] block">GPU consigliata</span>
              <span className="text-xs font-semibold text-[#2B5435]">{recommendedGpu}</span>
            </div>
          </div>

          <dl className="divide-y divide-[#ECE3D4] text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-[#4A4032]">Pesi del modello</dt>
              <dd className="font-mono font-bold text-[#8B4513]">{calc.weightsVramGB} GB</dd>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-[#4A4032]">KV Cache ({contextLength} token)</dt>
              <dd className="font-mono font-bold text-[#2B5435]">{calc.kvCacheVramGB} GB</dd>
            </div>
          </dl>

          <p className="text-xs text-[#6D604E] italic">
            Con 8 GB di VRAM conviene restare entro 8k token di contesto.
          </p>
        </div>
      </div>
    </div>
  );
};
