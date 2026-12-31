import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export const LanClientsGuide: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const winFirewallCmd = `New-NetFirewallRule -DisplayName "Ollama AI Server LAN" -Direction Inbound -LocalPort 11434 -Protocol TCP -Action Allow`;
  const linuxUfwCmd = `sudo ufw allow 11434/tcp comment "Ollama AI Server"`;
  const openWebUiCmd = `docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main`;

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b border-[#E5DAC6] pb-4">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Accesso LAN
        </h1>
      </div>

      {/* Firewall */}
      <section className="space-y-4">
        <h2 className="font-vintage-serif text-lg font-bold text-[#241F1A]">
          Firewall porta 11434
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">Windows (PowerShell)</span>
              <button
                onClick={() => copyText('win', winFirewallCmd)}
                type="button"
                className="text-[#6D604E] hover:text-[#241F1A] flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'win' ? <Check className="w-3 h-3 text-[#2B5435]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'win' ? 'Copiato' : 'Copia'}</span>
              </button>
            </div>
            <pre className="text-[11px] font-typewriter text-[#241F1A] whitespace-pre-wrap break-words bg-[#F5EFE3] p-3 rounded leading-relaxed">
              <code>{winFirewallCmd}</code>
            </pre>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#241F1A]">Linux (UFW)</span>
              <button
                onClick={() => copyText('linux', linuxUfwCmd)}
                type="button"
                className="text-[#6D604E] hover:text-[#241F1A] flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'linux' ? <Check className="w-3 h-3 text-[#2B5435]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'linux' ? 'Copiato' : 'Copia'}</span>
              </button>
            </div>
            <pre className="text-[11px] font-typewriter text-[#241F1A] whitespace-pre-wrap break-words bg-[#F5EFE3] p-3 rounded leading-relaxed">
              <code>{linuxUfwCmd}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 border-t border-[#E5DAC6] pt-6">
        <div className="space-y-2 border-b border-[#E5DAC6] pb-5">
          <div className="flex items-center justify-between">
            <h3 className="font-vintage-serif text-base font-bold text-[#241F1A]">Open WebUI</h3>
            <button
              onClick={() => copyText('openwebui', openWebUiCmd)}
              type="button"
              className="text-xs text-[#6D604E] hover:text-[#241F1A] flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'openwebui' ? <Check className="w-3 h-3 text-[#2B5435]" /> : <Copy className="w-3 h-3" />}
              <span>{copiedKey === 'openwebui' ? 'Copiato' : 'Copia Docker'}</span>
            </button>
          </div>
          <p className="text-xs text-[#594E40] leading-relaxed">
            Interfaccia web stile ChatGPT accessibile dal browser.
          </p>
          <pre className="text-[11px] font-typewriter text-[#241F1A] whitespace-pre-wrap break-words bg-[#F5EFE3] p-2.5 rounded leading-relaxed">
            <code>{openWebUiCmd}</code>
          </pre>
        </div>

        <div className="space-y-2 border-b border-[#E5DAC6] pb-5">
          <h3 className="font-vintage-serif text-base font-bold text-[#241F1A]">Smartphone</h3>
          <ol className="text-xs text-[#42392E] space-y-1 list-decimal list-inside leading-relaxed">
            <li>Trova l'IP locale del PC (es. <code className="font-typewriter text-[#8B4513]">192.168.1.50</code>).</li>
            <li>Installa <strong>Chatbox</strong> o <strong>Enchanted</strong>.</li>
            <li>Scegli <em>Ollama</em> o <em>OpenAI Custom</em>.</li>
            <li>Inserisci <code className="font-typewriter text-[#8B4513]">http://192.168.1.50:11434</code>.</li>
          </ol>
        </div>

        <div className="space-y-1.5 pb-2">
          <h3 className="font-vintage-serif text-base font-bold text-[#241F1A]">VS Code (Continue)</h3>
          <p className="text-xs text-[#594E40] leading-relaxed">
            Completamento codice locale con <code className="font-typewriter text-[#8B4513]">qwen2.5-coder:7b</code>.
          </p>
        </div>

        <div className="space-y-1.5 pb-2">
          <h3 className="font-vintage-serif text-base font-bold text-[#241F1A]">Tailscale</h3>
          <p className="text-xs text-[#594E40] leading-relaxed">
            Accesso remoto cifrato senza aprire porte sul router (es. <code className="font-typewriter text-[#8B4513]">http://100.x.y.z:11434</code>).
          </p>
        </div>
      </section>
    </div>
  );
};
