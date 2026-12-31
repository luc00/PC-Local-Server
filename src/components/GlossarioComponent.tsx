import React, { useState } from 'react';
import { Search } from 'lucide-react';

export interface GlossarioTerm {
  id: string;
  term: string;
  originalTerm?: string;
  category: 'memoria' | 'architettura' | 'prestazioni' | 'software';
  shortDesc: string;
  fullDesc: string;
  formulaOrExample?: string;
  whyItMatters: string;
}

export const GLOSSARIO_TERMS: GlossarioTerm[] = [
  {
    id: 'vram',
    term: 'VRAM (Video Random Access Memory)',
    originalTerm: 'Memoria Grafica Dedicata',
    category: 'memoria',
    shortDesc: 'La memoria ultra-rapida alloggiata sul circuito stampato della scheda video (GPU).',
    fullDesc: 'A differenza della RAM del computer, la VRAM vanta canali di comunicazione con larghezze di banda che superano i 500-1000 GB/s. Poiché un modello AI deve scorrere miliardi di parametri per generare ciascun token, disporre dell\'intero modello in VRAM è il fattore determinante tra una velocità fluida (30-60+ token/s) e una lenta (2-6 token/s).',
    whyItMatters: 'Se la VRAM è inferiore alla somma dei pesi del modello e del buffer di contesto, il server incorre in Out Of Memory (OOM) o deve riversare i calcoli sulla CPU.',
    formulaOrExample: 'NVIDIA RTX 4060 (8GB), RTX 3090 (24GB), RTX 4090 (24GB).'
  },
  {
    id: 'quantizzazione',
    term: 'Quantizzazione (Quantization)',
    originalTerm: 'Precisione Numerica dei Pesi (4-bit, 8-bit, 16-bit)',
    category: 'architettura',
    shortDesc: 'Compressione algoritmica dei numeri che rappresentano i pesi del modello neuronale.',
    fullDesc: 'I modelli linguistici vengono addestrati originariamente a 16 bit a virgola mobile (FP16 o BF16, dove ogni parametro pesa 2 byte). La quantizzazione riduce questa precisione a 8 bit (1 byte) o 4 bit (0.5 byte, es. Q4_K_M). Questa riduzione comprime un modello da 8 miliardi di parametri da 16 GB a circa 4.9 GB, permettendo di ospitarlo su una normale scheda video domestica.',
    whyItMatters: 'Permette di ridurre l\'uso di memoria fino al 70% con una perdita di ragionamento ed accuratezza trascurabile (inferiore al 2-3%).',
    formulaOrExample: 'Q4_K_M (~4.5 bit medi per parametro): compromesso ideale.'
  },
  {
    id: 'context-window',
    term: 'Finestra di Contesto (Context Window)',
    originalTerm: 'Dimensione della Memoria Conversazionale',
    category: 'memoria',
    shortDesc: 'La quantità massima di testo (misurata in token) che il modello può leggere e considerare contemporaneamente.',
    fullDesc: 'Comprende la cronologia della conversazione corrente, le istruzioni di sistema (system prompt) e i documenti inseriti. Modelli recenti come Llama 3 supportano da 8.192 fino a 128.000 token. Tuttavia, un contesto esteso richiede considerevole memoria supplementare nella KV-Cache.',
    whyItMatters: 'Impostare contesti immensi (es. 64k token) su schede video da 8 GB può saturare la VRAM e bloccare il server, anche se il modello base pesasse poco.',
    formulaOrExample: '1.000 token ≈ 750 parole in inglese o 600 in italiano.'
  },
  {
    id: 'kv-cache',
    term: 'KV Cache (Key-Value Cache)',
    originalTerm: 'Memoria dei Vettori di Attenzione',
    category: 'memoria',
    shortDesc: 'La memoria temporanea allocata per immagazzinare i tensori calcolati per ogni token della conversazione.',
    fullDesc: 'Nei modelli con architettura Transformer, ogni parola elaborata produce vettori Chiave (Key) e Valore (Value). Per evitare di ricalcolare l\'intero testo a ogni parola successiva generata, questi vettori vengono memorizzati nella KV-Cache. La dimensione della cache cresce in modo proporzionale al numero di strati, teste d\'attenzione e token del contesto.',
    whyItMatters: 'Rappresenta il consumo dinamico di VRAM: a inizio conversazione la memoria occupata è minima, ma al raggiungimento di lunghi documenti si espande rapidamente.',
    formulaOrExample: 'KV Cache (GB) ≈ 2 × Strati × Teste × Dim_Testa × Token × Precisione_Byte.'
  },
  {
    id: 'ollama',
    term: 'Ollama & Motori d\'Inferenza',
    originalTerm: 'Gestore ed Esecutore del Server Locale',
    category: 'software',
    shortDesc: 'Il programma demone che orchestra lo scaricamento dei pesi, l\'allocazione grafica e l\'ascolto delle richieste di rete.',
    fullDesc: 'Ollama impacchetta il motore a elevate prestazioni llama.cpp in un servizio facile da comandare via terminale. Espone un endpoint HTTP REST compatibile al 100% con le specifiche ufficiali OpenAI (/v1/chat/completions), consentendo a qualsiasi applicativo di interrogare il PC come se fosse un servizio remoto.',
    whyItMatters: 'Semplifica l\'avvio di un server AI locale a un singolo comando (es. "ollama run llama3.1:8b"), gestendo in automatico CUDA, Metal e CPU fallback.',
    formulaOrExample: 'ollama serve (porta 11434).'
  },
  {
    id: 'gguf',
    term: 'Formato GGUF (GGML Unified Format)',
    originalTerm: 'Standard Binario per Modelli Quantizzati',
    category: 'architettura',
    shortDesc: 'Il formato di file binario unificato ideato da Georgi Gerganov per la distribuzione compatta di LLM locali.',
    fullDesc: 'GGUF raccoglie in un unico file autocontenuto i pesi quantizzati, i metadati di vocabolario del tokenizer, i parametri di contesto e la struttura dei tensori. Consente il caricamento rapido mediante memory mapping (mmap), permettendo al sistema operativo di caricare i dati in memoria in frazioni di secondo senza de-serializzazioni onerose.',
    whyItMatters: 'È il formato standard adottato da Ollama, llama.cpp, LM Studio e LocalAI per scaricare modelli leggeri e pronti all\'uso.',
    formulaOrExample: 'modello-q4_k_m.gguf'
  },
  {
    id: 'cpu-offload',
    term: 'CPU Offload (Ripartizione su Processore)',
    originalTerm: 'Offloading Ibrido GPU + CPU',
    category: 'prestazioni',
    shortDesc: 'La tecnica che suddivide gli strati del modello tra la scheda grafica e la memoria RAM di sistema.',
    fullDesc: 'Se un modello necessita di 14 GB e la tua GPU dispone solo di 8 GB di VRAM, un motore come llama.cpp o Ollama può caricare 20 strati sulla GPU e lasciare i restanti 12 strati alla CPU del calcolatore. Il modello funzionerà senza andare in crash, ma la generazione risentirà della velocità inferiore della RAM di sistema.',
    whyItMatters: 'Permette di sperimentare modelli più grandi rispetto al limite rigido della scheda video, accettando una cadenza di scrittura ridotta.',
    formulaOrExample: '--n-gpu-layers 24'
  },
  {
    id: 'rag',
    term: 'RAG (Retrieval-Augmented Generation)',
    originalTerm: 'Generazione Aumentata da Ricerca Documentale',
    category: 'architettura',
    shortDesc: 'Metodologia che arricchisce la risposta dell\'AI collegandola a documenti, archivi o database privati locali.',
    fullDesc: 'Invece di riaddestrare un modello sui propri dati, il testo dei documenti aziendali o personali viene convertito in vettori numerici (embedding) e salvato in una banca dati vettoriale locale. Alla richiesta dell\'utente, il sistema cerca i passaggi più pertinenti e li include nel contesto inviato al server AI locale.',
    whyItMatters: 'Garantisce risposte fondate sui tuoi dati reali e riservati, con zero allucinazioni e senza spedire documenti sensibili nel cloud.',
    formulaOrExample: 'nomic-embed-text (~0.3 GB VRAM).'
  },
  {
    id: 'token-e-ttft',
    term: 'Token al Secondo & TTFT (Latenza Iniziale)',
    originalTerm: 'Metriche di Prestazione',
    category: 'prestazioni',
    shortDesc: 'Gli indici primari che quantificano la velocità di elaborazione e risposta di un server locale.',
    fullDesc: 'Il TTFT (Time To First Token) misura il tempo che intercorre tra l\'invio della richiesta e la comparsa della prima sillaba della risposta (tempo impiegato per leggere il prompt). I Token/s misurano il flusso di parole successive emesse durante lo streaming.',
    whyItMatters: 'Per la lettura umana fluida è consigliata una cadenza di almeno 20-30 token/s. Valori inferiori a 5 token/s indicano saturazione della VRAM o calcolo delegato alla CPU.',
    formulaOrExample: 'Lettura normale: ~5 tok/s · Rapida: ~20-30 tok/s.'
  },
  {
    id: 'apple-silicon-uma',
    term: 'Memoria Unificata Apple Silicon (UMA)',
    originalTerm: 'Architettura Unified Memory Metal',
    category: 'memoria',
    shortDesc: 'La memoria condivisa ad altissima velocità tra processore centrale (CPU) e grafico (GPU) nei chip Mac.',
    fullDesc: 'Nei calcolatori Mac dotati di chip M1, M2, M3 o M4 (soprattutto varianti Pro, Max e Ultra), la RAM di sistema è saldata direttamente nel package del processore con una larghezza di banda compresa tra 150 e 800 GB/s. Non esiste una VRAM separata: l\'intero quantitativo di memoria (fino a 64GB o 128GB) può essere allocato dinamicamente al modello AI via Metal.',
    whyItMatters: 'Consente a stazioni di lavoro compatte (come il Mac Studio) di eseguire modelli imponenti da 70B parametri senza ricorrere a costose schede video multiple.',
    formulaOrExample: 'Mac 64GB unificata ≈ 48GB dedicabili all\'AI.'
  },
  {
    id: 'temperature',
    term: 'Temperatura & Campionamento Top-P',
    originalTerm: 'Parametri di Creatività o Rigore',
    category: 'software',
    shortDesc: 'I coefficienti matematici che governano la casualità nella selezione della parola successiva.',
    fullDesc: 'Durante la generazione, il modello assegna una probabilità a ogni possibile token successivo. Una temperatura pari a 0 rende il modello perfettamente deterministico (sceglie sempre la parola più probabile, ideale per compiti logici e codice). Valori compresi tra 0.7 e 1.0 introducono varietà espressiva, ideali per la scrittura creativa.',
    whyItMatters: 'Regolare la temperatura consente di evitare risposte monotone o, all\'opposto, divagazioni stravaganti.',
    formulaOrExample: 'Codice: 0.2 · Sintesi: 0.7 · Creatività: 0.9.'
  }
];

export const GlossarioComponent: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'memoria' | 'architettura' | 'prestazioni' | 'software'>('all');

  const filteredTerms = GLOSSARIO_TERMS.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.fullDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.originalTerm && item.originalTerm.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="border-b border-[#E5DAC6] pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <h1 className="font-vintage-serif text-2xl sm:text-3xl font-bold text-[#241F1A]">
          Glossario
        </h1>
        <span className="text-xs font-mono text-[#7A6D5B]">{filteredTerms.length} termini</span>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-3.5 h-3.5 text-[#8C7D6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Cerca termine"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cerca termine..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#FAF8F5] border border-[#D5C9B5] text-[#241F1A] rounded text-xs focus:outline-none focus:border-[#8B4513] placeholder-[#A39582]"
          />
        </div>

        <div className="md:col-span-7 flex items-center gap-1 overflow-x-auto text-xs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {[
            { id: 'all', label: 'Tutti' },
            { id: 'memoria', label: 'Memoria' },
            { id: 'architettura', label: 'Architettura' },
            { id: 'prestazioni', label: 'Prestazioni' },
            { id: 'software', label: 'Software' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id as typeof selectedCategory)}
              className={`flex-1 py-1.5 px-2.5 rounded border whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-[#8B4513] bg-[#8B4513] text-[#FAF8F5] font-semibold'
                  : 'border-[#E2D8C6] text-[#5C5040] hover:border-[#8B4513]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terms List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 border-t border-[#E5DAC6] pt-6">
        {filteredTerms.map((t) => (
          <article key={t.id} className="border-b border-[#E5DAC6] pb-5 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-vintage-serif text-lg font-bold text-[#241F1A]">
                {t.term}
              </h2>
              <span className="text-[11px] font-mono text-[#7A6D5B] capitalize shrink-0">
                {t.category}
              </span>
            </div>

            <p className="text-xs text-[#8B4513] italic">{t.shortDesc}</p>
            <p className="text-xs text-[#4A4032] leading-relaxed">{t.fullDesc}</p>
            <p className="text-xs text-[#5C5040] leading-relaxed">
              <strong className="text-[#241F1A]">Perché conta:</strong> {t.whyItMatters}
            </p>
            {t.formulaOrExample && (
              <p className="text-[11px] font-typewriter text-[#7A6D5B] pt-1">
                {t.formulaOrExample}
              </p>
            )}
          </article>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <p className="text-xs text-[#7A6D5B] py-8 text-center">
          Nessun termine trovato per «{searchTerm}».
        </p>
      )}
    </div>
  );
};
