export const SKILL_CATEGORIES = [
  {
    id: "backend",
    title: "Bahasa Pemrograman & Framework",
    focus: "Pengembangan Web",
    description:
      "Bahasa pemrograman dan framework backend yang digunakan dalam proyek magang, tugas akhir, perkuliahan, dan asistensi praktikum.",
    items: [
      { name: "PHP", context: "Native & Laravel" },
      { name: "Laravel", context: "Web & Backend" },
      { name: "Python", context: "Django & AI" },
      { name: "Django", context: "Backend RuteX" },
      { name: "Java", context: "Algoritma" },
    ],
  },
  {
    id: "database",
    title: "Database",
    focus: "Penyimpanan & Query",
    description:
      "Pengelolaan basis data relasional serta implementasi pencarian berbasis vektor semantik.",
    items: [
      { name: "MySQL", context: "Relasional & Query" },
      { name: "PostgreSQL", context: "Relasional" },
      { name: "pgvector", context: "Semantic Search" },
    ],
  },
  {
    id: "integrations",
    title: "Integrasi Pembayaran & AI",
    focus: "Layanan Eksternal",
    description:
      "Integrasi payment gateway transaksi serta pemrosesan Large Language Model (LLM) untuk kebutuhan aplikasi.",
    items: [
      { name: "Midtrans", context: "Payment Gateway" },
      { name: "Gemini API", context: "LLM & Embedding" },
      { name: "RAG", context: "Retrieval-Augmented Generation" },
      { name: "JSON Extraction", context: "Prompt Terstruktur" },
    ],
  },
  {
    id: "tools",
    title: "Perangkat Lunak Pengembangan",
    focus: "Lingkungan Kerja",
    description:
      "Alat kontrol versi kode dan IDE utama yang digunakan sehari-hari dalam pengembangan perangkat lunak.",
    items: [
      { name: "Git", context: "Version Control" },
      { name: "GitHub", context: "Repositori & Kolaborasi" },
      { name: "Visual Studio Code", context: "Code Editor" },
      { name: "IntelliJ IDEA", context: "Java IDE" },
    ],
  },
];
