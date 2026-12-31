import React, { useState } from 'react';
import { RefreshCw, Copy, Check, Send } from 'lucide-react';

interface ApiTestBenchProps {
  endpointUrl: string;
  onUpdateEndpointUrl: (url: string) => void;
  serverRunning: boolean;
}

export const ApiTestBench: React.FC<ApiTestBenchProps> = ({
  endpointUrl,
  onUpdateEndpointUrl,
}) => {
  const [selectedModel, setSelectedModel] = useState('llama3.1:8b');
  const [prompt, setPrompt] = useState('Spiegami in 3 punti chiave perché la VRAM è il fattore più critico per un server AI locale.');
  const [response, setResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [metrics, setMetrics] = useState<{
    ttftMs: number;
    tokensGenerated: number;
    tokensPerSec: number;
    totalTimeSec: number;
  } | null>(null);

  const [activeTabSnippet, setActiveTabSnippet] = useState<'curl' | 'python' | 'js'>('curl');
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const simulatedResponses: Record<string, string> = {
    vram: `Ecco i tre motivi determinanti per cui la VRAM costituisce il parametro più critico di un server locale:

1. Allocazione Diretta dei Pesi (Velocità del Bus):
I chip di memoria grafica (VRAM) operano a una larghezza di banda superiore a 500-1000 GB/s. Caricare l'intero modello in VRAM permette al processore grafico di eseguire l'inferenza senza attendere il passaggio dei dati attraverso il bus PCIe del calcolatore.

2. Determinazione della Dimensione del Modello:
Ogni miliardo di parametri compresso a 4 bit esige circa 0.6 GB di memoria video, a cui si aggiunge la KV-Cache del contesto. Con 8 GB di VRAM è possibile ospitare modelli da 8B parametri; per modelli da 70B occorrono almeno 40-48 GB di memoria dedicata.

3. Cadenza di Generazione dei Token:
In memoria VRAM completa la velocità di scrittura oscilla tra 25 e 60+ token al secondo (ritmo fluido per la lettura). Quando la memoria video si esaurisce e il carico viene deviato sulla RAM di sistema (CPU offload), la cadenza precipita spesso a soli 2-6 token al secondo.`,
    general: `Connessione con il server locale stabilita regolarmente.
Endpoint: ${endpointUrl}
Modello in uso: ${selectedModel}
Stato: Servizio in ascolto e pronto per l'elaborazione.`,
  };

  const handleSendPrompt = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setResponse('');
    setMetrics(null);

    const startTime = performance.now();
    let firstTokenTime = 0;

    const textToStream = prompt.toLowerCase().includes('vram')
      ? simulatedResponses.vram
      : simulatedResponses.general;

    const words = textToStream.split(' ');
    let currentText = '';
    let tokens = 0;

    for (let i = 0; i < words.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 30));
      if (i === 0) {
        firstTokenTime = performance.now();
      }
      currentText += (i === 0 ? '' : ' ') + words[i];
      tokens += Math.ceil(words[i].length / 3);
      setResponse(currentText);
    }

    const endTime = performance.now();
    const totalSec = (endTime - startTime) / 1000;
    const ttft = firstTokenTime ? Math.round(firstTokenTime - startTime) : 110;
    const tps = Math.round((tokens / totalSec) * 10) / 10;

    setMetrics({
      ttftMs: ttft,
      tokensGenerated: tokens,
      tokensPerSec: tps,
      totalTimeSec: Math.round(totalSec * 10) / 10,
    });
    setIsGenerating(false);
  };

  const curlCode = `curl ${endpointUrl}/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${selectedModel}",
    "messages": [
      { "role": "user", "content": "${prompt.slice(0, 45)}..." }
    ],
    "temperature": 0.7
  }'`;

  const pythonCode = `from openai import OpenAI

client = OpenAI(
    base_url="${endpointUrl}",
    api_key="ollama"
)

response = client.chat.completions.create(
    model="${selectedModel}",
    messages=[{"role": "user", "content": "${prompt.slice(0, 45)}..."}]
)

print(response.choices[0].message.content)`;

  const jsCode = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${endpointUrl}",
  apiKey: "ollama"
});

const completion = await client.chat.completions.create({
  model: "${selectedModel}",
  messages: [{ role: "user", content: "${prompt.slice(0, 45)}..." }]
});

console.log(completion.choices[0].message.content);`;

  const copySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5DAC6] pb-4">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Banco API
        </h1>

        <div className="flex items-center gap-2">
          <label htmlFor="endpoint-input" className="text-xs text-[#706250] shrink-0">
            Endpoint
          </label>
          <input
            id="endpoint-input"
            type="text"
            value={endpointUrl}
            onChange={(e) => onUpdateEndpointUrl(e.target.value)}
            className="bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] font-mono text-xs rounded px-2.5 py-1.5 w-full sm:w-60 focus:outline-none focus:border-[#8B4513]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Request + Response */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="prompt-textarea" className="text-xs font-semibold text-[#241F1A]">
                Prompt
              </label>
              <select
                aria-label="Modello API"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] font-mono text-xs rounded px-2 py-1 focus:outline-none focus:border-[#8B4513]"
              >
                <option value="llama3.1:8b">llama3.1:8b</option>
                <option value="deepseek-r1:8b">deepseek-r1:8b</option>
                <option value="qwen2.5-coder:7b">qwen2.5-coder:7b</option>
                <option value="llama3.2:3b">llama3.2:3b</option>
              </select>
            </div>

            <textarea
              id="prompt-textarea"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              className="w-full bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded p-3 text-xs focus:outline-none focus:border-[#8B4513] resize-none placeholder-[#A39582] leading-relaxed"
              placeholder="Scrivi un prompt..."
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={() =>
                    setPrompt('Spiegami in 3 punti chiave perché la VRAM è il fattore più critico per un server AI locale.')
                  }
                  type="button"
                  className="text-[#6D604E] hover:text-[#8B4513] underline underline-offset-4 cursor-pointer"
                >
                  Esempio VRAM
                </button>
                <button
                  onClick={() =>
                    setPrompt('Scrivi uno script PowerShell per verificare che il server locale risponda sulla porta 11434.')
                  }
                  type="button"
                  className="text-[#6D604E] hover:text-[#8B4513] underline underline-offset-4 cursor-pointer"
                >
                  Test porta
                </button>
              </div>

              <button
                onClick={handleSendPrompt}
                disabled={isGenerating || !prompt.trim()}
                type="button"
                className="flex items-center gap-1.5 py-2 px-4 rounded bg-[#8B4513] hover:bg-[#72380F] text-[#FAF8F5] text-xs font-semibold transition cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Generazione...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Invia</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="border-t border-[#E5DAC6] pt-4 space-y-3 min-h-[160px]">
            <span className="text-xs font-semibold text-[#241F1A] block">Risposta</span>

            {response ? (
              <div className="text-xs text-[#241F1A] leading-relaxed whitespace-pre-line">
                {response}
              </div>
            ) : (
              <p className="text-xs text-[#8C7D6A] italic">Premi Invia per simulare la risposta.</p>
            )}

            {metrics && (
              <p className="pt-3 border-t border-[#ECE3D4] font-mono text-[11px] text-[#5C5040]">
                TTFT {metrics.ttftMs} ms · {metrics.tokensPerSec} tok/s · {metrics.tokensGenerated} token · {metrics.totalTimeSec} s
              </p>
            )}
          </div>
        </div>

        {/* Code Snippets */}
        <div className="lg:col-span-5 lg:border-l lg:border-[#E5DAC6] lg:pl-8 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs">
              {[
                { id: 'curl', label: 'cURL' },
                { id: 'python', label: 'Python' },
                { id: 'js', label: 'Node.js' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabSnippet(tab.id as typeof activeTabSnippet)}
                  className={`py-1 px-2.5 rounded border transition cursor-pointer ${
                    activeTabSnippet === tab.id
                      ? 'bg-[#8B4513] text-[#FAF8F5] border-[#8B4513] font-semibold'
                      : 'border-transparent text-[#6D604E] hover:text-[#241F1A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                copySnippet(
                  activeTabSnippet === 'curl'
                    ? curlCode
                    : activeTabSnippet === 'python'
                    ? pythonCode
                    : jsCode
                )
              }
              type="button"
              className="flex items-center gap-1 text-xs text-[#6D604E] hover:text-[#241F1A] cursor-pointer"
            >
              {copiedSnippet ? <Check className="w-3.5 h-3.5 text-[#2B5435]" /> : <Copy className="w-3.5 h-3.5" />}
              <span className={copiedSnippet ? 'text-[#2B5435]' : ''}>{copiedSnippet ? 'Copiato' : 'Copia'}</span>
            </button>
          </div>

          <pre className="p-3.5 rounded bg-[#F5EFE3] text-xs font-typewriter text-[#241F1A] whitespace-pre-wrap break-words leading-relaxed">
            <code>
              {activeTabSnippet === 'curl' && curlCode}
              {activeTabSnippet === 'python' && pythonCode}
              {activeTabSnippet === 'js' && jsCode}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};
