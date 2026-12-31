import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { generateServerScript, POPULAR_MODELS } from '../utils/hardwareChecker.ts';

interface ServerConfiguratorProps {
  onGoToPlayground: () => void;
  onGoToLanClients: () => void;
}

export const ServerConfigurator: React.FC<ServerConfiguratorProps> = ({
  onGoToPlayground,
  onGoToLanClients,
}) => {
  const [engine, setEngine] = useState<'ollama' | 'llama_cpp' | 'vllm' | 'docker_localai'>('ollama');
  const [os, setOs] = useState<'windows' | 'macos' | 'linux'>('windows');
  const [bindLan, setBindLan] = useState<boolean>(true);
  const [port, setPort] = useState<number>(11434);
  const [selectedModel, setSelectedModel] = useState<string>('llama3.1:8b');
  const [copiedInstall, setCopiedInstall] = useState<boolean>(false);
  const [copiedRun, setCopiedRun] = useState<boolean>(false);

  const scriptData = generateServerScript({
    engine,
    os,
    bindLan,
    port,
    model: selectedModel,
  });

  const handleCopy = (text: string, type: 'install' | 'run') => {
    navigator.clipboard.writeText(text);
    if (type === 'install') {
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 2000);
    } else {
      setCopiedRun(true);
      setTimeout(() => setCopiedRun(false), 2000);
    }
  };

  const downloadScriptFile = () => {
    const isWin = os === 'windows';
    const ext = isWin ? 'ps1' : 'sh';
    const filename = `avvia-server-ai.${ext}`;
    const fileContent = isWin
      ? `# Server AI Locale - Windows PowerShell
# Esegui come Amministratore

${scriptData.installCommand}

${scriptData.runCommand}
`
      : `#!/usr/bin/env bash
# Server AI Locale - Unix/Linux/macOS

${scriptData.installCommand}

${scriptData.runCommand}
`;

    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between gap-4 border-b border-[#E5DAC6] pb-4">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Configura Server
        </h1>

        <button
          onClick={downloadScriptFile}
          type="button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D5C9B5] hover:border-[#8B4513] text-[#241F1A] text-xs font-semibold transition cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-[#8B4513]" />
          <span>Salva (.{os === 'windows' ? 'ps1' : 'sh'})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[#241F1A] block">Motore</span>
            <div className="divide-y divide-[#ECE3D4] border-y border-[#E5DAC6]">
              {[
                { id: 'ollama', title: 'Ollama', desc: 'Consigliato, compatibile OpenAI' },
                { id: 'llama_cpp', title: 'llama.cpp', desc: 'C++ nativo, file GGUF' },
                { id: 'vllm', title: 'vLLM', desc: 'Alto volume, workstation' },
                { id: 'docker_localai', title: 'LocalAI (Docker)', desc: 'Container multi-modello' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    const eng = m.id as typeof engine;
                    setEngine(eng);
                    if (eng === 'ollama') setPort(11434);
                    else if (eng === 'llama_cpp') setPort(8080);
                    else if (eng === 'vllm') setPort(8000);
                    else setPort(8080);
                  }}
                  className={`w-full py-2.5 px-2 text-left flex items-baseline justify-between gap-2 transition cursor-pointer ${
                    engine === m.id ? 'text-[#8B4513] font-semibold' : 'text-[#3D352B] hover:text-[#241F1A]'
                  }`}
                >
                  <span className="text-xs">{engine === m.id ? `● ${m.title}` : m.title}</span>
                  <span className="text-[11px] text-[#7A6D5B] font-normal text-right">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[#241F1A] block">Sistema operativo</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'windows', label: 'Windows' },
                { id: 'linux', label: 'Linux' },
                { id: 'macos', label: 'macOS' },
              ].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOs(o.id as typeof os)}
                  className={`py-1.5 rounded text-xs border transition cursor-pointer ${
                    os === o.id
                      ? 'bg-[#8B4513] text-[#FAF8F5] border-[#8B4513] font-semibold'
                      : 'border-[#D8CCB7] text-[#4A4032] hover:border-[#8B4513]'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-y border-[#E5DAC6] py-3">
            <label htmlFor="lan-vintage-check" className="flex items-center gap-2 text-xs text-[#241F1A] cursor-pointer">
              <input
                id="lan-vintage-check"
                type="checkbox"
                checked={bindLan}
                onChange={(e) => setBindLan(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#8B4513]"
              />
              <span>Accesso LAN (0.0.0.0)</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="port-input" className="text-xs text-[#6D604E]">
                Porta
              </label>
              <input
                id="port-input"
                type="number"
                value={port}
                onChange={(e) => setPort(parseInt(e.target.value, 10) || 11434)}
                className="w-20 bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] font-mono text-xs rounded px-2 py-1 text-center focus:outline-none focus:border-[#8B4513]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="model-select" className="text-xs font-semibold text-[#241F1A] block">
              Modello iniziale
            </label>
            <select
              id="model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#8B4513]"
            >
              {POPULAR_MODELS.map((m) => (
                <option key={m.id} value={m.ollamaCommand.replace('ollama run ', '')}>
                  {m.name} ({m.minVramGB}GB VRAM)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Commands */}
        <div className="lg:col-span-7 space-y-5">
          <div className="border-b border-[#E5DAC6] pb-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">1. Installa ({os})</span>
              <button
                onClick={() => handleCopy(scriptData.installCommand, 'install')}
                type="button"
                className="flex items-center gap-1 text-xs text-[#6D604E] hover:text-[#241F1A] cursor-pointer"
              >
                {copiedInstall ? <Check className="w-3.5 h-3.5 text-[#2B5435]" /> : <Copy className="w-3.5 h-3.5" />}
                <span className={copiedInstall ? 'text-[#2B5435]' : ''}>{copiedInstall ? 'Copiato' : 'Copia'}</span>
              </button>
            </div>
            <pre className="p-3 rounded bg-[#F5EFE3] text-xs font-typewriter text-[#241F1A] whitespace-pre-wrap break-words leading-relaxed">
              <code>{scriptData.installCommand}</code>
            </pre>
          </div>

          <div className="border-b border-[#E5DAC6] pb-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">2. Avvia</span>
              <button
                onClick={() => handleCopy(scriptData.runCommand, 'run')}
                type="button"
                className="flex items-center gap-1 text-xs text-[#6D604E] hover:text-[#241F1A] cursor-pointer"
              >
                {copiedRun ? <Check className="w-3.5 h-3.5 text-[#2B5435]" /> : <Copy className="w-3.5 h-3.5" />}
                <span className={copiedRun ? 'text-[#2B5435]' : ''}>{copiedRun ? 'Copiato' : 'Copia'}</span>
              </button>
            </div>
            <pre className="p-3 rounded bg-[#F5EFE3] text-xs font-typewriter text-[#1F2F24] whitespace-pre-wrap break-words leading-relaxed">
              <code>{scriptData.runCommand}</code>
            </pre>
          </div>

          <div className="text-xs text-[#5C5040] space-y-1">
            <p className="leading-relaxed">{scriptData.notes}</p>
            <p className="font-mono text-[11px] text-[#8B4513] font-semibold">
              Base URL: http://{bindLan ? '0.0.0.0' : '127.0.0.1'}:{port}/v1
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={onGoToPlayground}
              type="button"
              className="py-2 px-4 rounded bg-[#8B4513] hover:bg-[#72380F] text-[#FAF8F5] text-xs font-semibold transition cursor-pointer"
            >
              Test API →
            </button>
            <button
              onClick={onGoToLanClients}
              type="button"
              className="py-2 px-4 rounded border border-[#D5C9B5] hover:border-[#8B4513] text-[#4A4032] text-xs transition cursor-pointer"
            >
              Guida LAN →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
