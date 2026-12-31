import React, { useState } from 'react';
import { Search, Copy, Check } from 'lucide-react';
import { POPULAR_MODELS } from '../utils/hardwareChecker.ts';

export const ModelCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState<'all' | 'base' | 'intermedio' | 'avanzato'>('all');
  const [selectedUseCase, setSelectedUseCase] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredModels = POPULAR_MODELS.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.family.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'all' || m.tier === selectedTier;
    const matchesUseCase = selectedUseCase === 'all' || m.useCase === selectedUseCase;
    return matchesSearch && matchesTier && matchesUseCase;
  });

  const handleCopyCommand = (id: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="border-b border-[#E5DAC6] pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Modelli
        </h1>
        <span className="text-xs font-mono text-[#7A6D5B]">{filteredModels.length} modelli</span>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-3.5 h-3.5 text-[#8C7D6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Cerca modello"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cerca modello..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded text-xs focus:outline-none focus:border-[#8B4513] placeholder-[#A39582]"
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-1 overflow-x-auto text-xs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {[
            { id: 'all', label: 'Tutti' },
            { id: 'base', label: 'Base' },
            { id: 'intermedio', label: 'Medio' },
            { id: 'avanzato', label: 'Avanzato' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTier(t.id as typeof selectedTier)}
              className={`flex-1 py-1.5 px-2.5 rounded border whitespace-nowrap transition cursor-pointer ${
                selectedTier === t.id
                  ? 'border-[#8B4513] bg-[#8B4513] text-[#FAF8F5] font-semibold'
                  : 'border-[#E2D8C6] text-[#5C5040] hover:border-[#8B4513]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filtra per compito"
            value={selectedUseCase}
            onChange={(e) => setSelectedUseCase(e.target.value)}
            className="w-full bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded px-3 py-1.5 text-xs focus:outline-none focus:border-[#8B4513]"
          >
            <option value="all">Tutti i compiti</option>
            <option value="ragionamento">Ragionamento</option>
            <option value="codice">Codice</option>
            <option value="chat_generale">Conversazione</option>
            <option value="visione">Visione</option>
            <option value="embedding">Embedding</option>
          </select>
        </div>
      </div>

      {/* Minimal Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-[#E5DAC6] pt-6">
        {filteredModels.map((model) => (
          <article key={model.id} className="border-b border-[#E5DAC6] pb-5 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-vintage-serif text-base font-bold text-[#241F1A]">
                  {model.name}
                </h2>
                <span className="text-[11px] font-mono text-[#7A6D5B] shrink-0">
                  {model.tier === 'base' ? 'Base' : model.tier === 'intermedio' ? 'Medio' : 'Avanzato'}
                </span>
              </div>

              <p className="text-xs text-[#5C5040] leading-relaxed line-clamp-2">
                {model.description}
              </p>

              <p className="text-[11px] font-mono text-[#6D604E] pt-1">
                VRAM {model.minVramGB}GB · RAM {model.minRamGB}GB · {model.diskSizeGB}GB · {model.defaultQuant}
              </p>
            </div>

            <div className="flex items-center justify-between bg-[#F5EFE3] px-2.5 py-1.5 rounded">
              <code className="text-[11px] font-typewriter text-[#241F1A] truncate mr-2">
                {model.ollamaCommand}
              </code>
              <button
                onClick={() => handleCopyCommand(model.id, model.ollamaCommand)}
                type="button"
                aria-label={`Copia comando per ${model.name}`}
                title="Copia comando"
                className="p-0.5 text-[#7A6D5B] hover:text-[#241F1A] transition cursor-pointer shrink-0"
              >
                {copiedId === model.id ? (
                  <Check className="w-3.5 h-3.5 text-[#2B5435]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredModels.length === 0 && (
        <p className="text-xs text-[#7A6D5B] py-8 text-center">
          Nessun modello trovato.
        </p>
      )}
    </div>
  );
};
