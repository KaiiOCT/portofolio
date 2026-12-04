export default function ProjectVisual({ type }) {
  if (type === "rutex") {
    return (
      <div
        className="relative w-full h-full min-h-[260px] rounded-xl border border-line overflow-hidden p-5 flex flex-col justify-between"
        style={{ backgroundColor: "var(--code-surface)" }}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8ab4ff]" />
            rutex-rag / gemini + pgvector
          </span>
          <span className="px-2 py-0.5 rounded bg-[#8ab4ff]/15 text-[#8ab4ff] border border-[#8ab4ff]/35">
            200 OK
          </span>
        </div>

        <svg
          viewBox="0 0 380 150"
          className="w-full h-auto my-3 transition-transform duration-300 group-hover:scale-[1.02]"
          fill="none"
        >
          <path d="M44 76 L138 44 L244 44 L334 76" stroke="#8ab4ff" strokeWidth="2.2" />
          <path d="M44 76 L138 110 L244 110 L334 76" stroke="#a3abba" strokeWidth="1.6" strokeDasharray="4 4" />

          <rect x="74" y="24" width="60" height="16" rx="4" fill="#1c1f26" stroke="#2b303a" />
          <text x="104" y="35" textAnchor="middle" fill="#a9c8ff" fontSize="8.5" fontFamily="monospace">
            JSON Parse
          </text>

          <rect x="166" y="24" width="58" height="16" rx="4" fill="#1c1f26" stroke="#2b303a" />
          <text x="195" y="35" textAnchor="middle" fill="#a9c8ff" fontSize="8.5" fontFamily="monospace">
            Embedding
          </text>

          <rect x="150" y="118" width="84" height="16" rx="4" fill="#1c1f26" stroke="#2b303a" />
          <text x="192" y="129" textAnchor="middle" fill="#8ab4ff" fontSize="8.5" fontFamily="monospace">
            pgvector RAG
          </text>

          <circle cx="44" cy="76" r="8" fill="#14161b" stroke="#8ab4ff" strokeWidth="2.5" />
          <text x="44" y="100" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace">
            Prompt
          </text>

          <circle cx="138" cy="44" r="6" fill="#14161b" stroke="#8ab4ff" strokeWidth="2.2" />
          <circle cx="244" cy="44" r="6" fill="#14161b" stroke="#8ab4ff" strokeWidth="2.2" />

          <circle cx="138" cy="110" r="5" fill="#1c1f26" stroke="#a3abba" strokeWidth="1.8" />
          <circle cx="244" cy="110" r="5" fill="#1c1f26" stroke="#a3abba" strokeWidth="1.8" />

          <circle cx="334" cy="76" r="8" fill="#8ab4ff" />
          <text x="334" y="100" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace">
            Itinerary
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="rounded-md bg-[#1c1f26] border border-[#2b303a] px-2.5 py-2">
            <span className="block text-[#a3abba] text-[10px]">EKSTRAKSI</span>
            <span className="text-[#f1f5f9]">JSON Extraction</span>
          </div>
          <div className="rounded-md bg-[#1c1f26] border border-[#2b303a] px-2.5 py-2">
            <span className="block text-[#a3abba] text-[10px]">VECTOR SEARCH</span>
            <span className="text-[#8ab4ff]">Gemini + pgvector</span>
          </div>
          <div className="rounded-md bg-[#1c1f26] border border-[#2b303a] px-2.5 py-2">
            <span className="block text-[#a3abba] text-[10px]">CHATBOT</span>
            <span className="text-[#a9c8ff]">LLM Gemini API</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "puntang") {
    return (
      <div
        className="relative w-full h-48 rounded-lg border border-line overflow-hidden p-4 flex flex-col justify-between bg-subtle"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 360 140"
          className="absolute inset-0 w-full h-full opacity-55 transition-transform duration-300 group-hover:scale-[1.03]"
          fill="none"
        >
          <path
            d="M-20 110 C60 60, 120 120, 200 75 C260 40, 310 90, 390 40"
            stroke="var(--accent)"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <path
            d="M-20 130 C70 85, 135 135, 215 95 C275 65, 325 105, 390 65"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <path
            d="M20 20 C90 45, 150 5, 225 35 C285 60, 330 20, 380 30"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <circle cx="132" cy="84" r="5" fill="var(--accent)" />
          <circle cx="132" cy="84" r="12" stroke="var(--accent)" strokeOpacity="0.35" />
          <circle cx="242" cy="64" r="4" fill="var(--text-primary)" />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-surface border border-line text-ink-secondary">
            GET /lokasi?q=puntang
          </span>
          <span className="font-mono text-[11px] text-accent font-semibold">
            Peta Digital
          </span>
        </div>

        <div className="relative z-10 flex items-center gap-2">
          <div className="bg-surface/95 border border-line rounded-md px-3 py-2 flex-1">
            <span className="block font-mono text-[10px] text-ink-muted">INDEKS LOKASI</span>
            <span className="text-xs font-semibold text-ink">
              Peta Digital Gunung Puntang
            </span>
          </div>
          <div className="bg-surface/95 border border-line rounded-md px-3 py-2">
            <span className="block font-mono text-[10px] text-ink-muted">HKI</span>
            <span className="font-mono text-xs font-semibold text-accent">2025</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "whitewave") {
    return (
      <div
        className="relative w-full h-48 rounded-lg border border-line overflow-hidden p-4 flex flex-col justify-between bg-subtle"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-ink-muted">
            white-wave / transaksi &amp; midtrans
          </span>
          <span className="font-mono text-[11px] text-accent font-semibold">
            Settlement OK
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-2 transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="rounded-md bg-surface border border-line p-3">
            <span className="block font-mono text-[10px] text-ink-muted">LAPORAN</span>
            <span className="block text-xs font-semibold text-ink mt-1">
              Pendapatan Kotor Bulanan
            </span>
          </div>
          <div className="rounded-md bg-surface border border-line p-3">
            <span className="block font-mono text-[10px] text-ink-muted">PAYMENT GATEWAY</span>
            <span className="block text-xs font-semibold text-accent mt-1">
              Integrasi Midtrans
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted border-t border-line pt-2.5">
          <span>Pengelolaan &amp; Search Laundry</span>
          <span>PHP · MySQL</span>
        </div>
      </div>
    );
  }

  if (type === "wayange") {
    return (
      <div
        className="relative w-full h-48 rounded-lg border border-line overflow-hidden p-4 flex flex-col justify-between bg-subtle"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-surface border border-line text-ink-secondary">
            ?search=wayang&amp;filter=kategori
          </span>
          <span className="font-mono text-[11px] text-accent font-semibold">
            PBW 1
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2 transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="rounded-md bg-surface border border-line p-2.5">
            <span className="block font-mono text-[10px] text-ink-muted">DATA</span>
            <span className="block text-xs font-semibold text-ink mt-0.5">Katalog</span>
          </div>
          <div className="rounded-md bg-surface border border-line p-2.5">
            <span className="block font-mono text-[10px] text-ink-muted">CARI</span>
            <span className="block text-xs font-semibold text-ink mt-0.5">Search</span>
          </div>
          <div className="rounded-md bg-surface border border-line p-2.5">
            <span className="block font-mono text-[10px] text-ink-muted">SARING</span>
            <span className="block text-xs font-semibold text-accent mt-0.5">Filter</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted border-t border-line pt-2.5">
          <span>Pengelolaan Data Wayang</span>
          <span>PHP · MySQL</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-48 rounded-lg border border-line overflow-hidden p-4 flex flex-col justify-between bg-subtle"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-ink-muted">
          kampung-odeon / modul-cms
        </span>
        <span className="font-mono text-[11px] text-accent font-semibold">
          Laravel + MySQL
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-2 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="rounded-md bg-surface border border-line p-2.5">
          <span className="block w-6 h-1.5 rounded bg-accent mb-2" />
          <span className="block font-mono text-[10px] text-ink-muted">MODUL 01</span>
          <span className="block text-xs font-semibold text-ink mt-0.5">Berita</span>
        </div>
        <div className="rounded-md bg-surface border border-line p-2.5">
          <span className="block w-6 h-1.5 rounded bg-sky-400 mb-2" />
          <span className="block font-mono text-[10px] text-ink-muted">MODUL 02</span>
          <span className="block text-xs font-semibold text-ink mt-0.5">UMKM</span>
        </div>
        <div className="rounded-md bg-surface border border-line p-2.5">
          <span className="block w-6 h-1.5 rounded bg-violet-400 mb-2" />
          <span className="block font-mono text-[10px] text-ink-muted">MODUL 03</span>
          <span className="block text-xs font-semibold text-ink mt-0.5">Paket Wisata</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted border-t border-line pt-2.5">
        <span>Kampung Naga Sukabumi</span>
        <span className="text-accent">HKI #001392728</span>
      </div>
    </div>
  );
}

