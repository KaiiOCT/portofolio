const shots = {
  puntang: '/images/gunung-puntang.jpg',
  odeon: '/images/odeon.jpg',
  rutex: '/images/rutex.jpg',
  wayange: '/images/wayange.jpg',
  whitewave: '/images/whitewave.jpg',
}

export const logo = '/logo.svg'

export const nav = [
  { label: 'Tentang', href: '#about-me' },
  { label: 'Keahlian', href: '#services' },
  { label: 'Proyek', href: '#testimonials' },
  { label: 'Kontak', href: '#contact' },
]

export const clientLogos = ['laravel', 'django', 'php', 'python', 'java', 'mysql', 'postgres', 'gemini', 'git', 'github'].map(
  (n) => `/icons/${n}.svg`,
)

export const galleryColumns = [
  [shots.puntang, shots.wayange],
  [shots.rutex, shots.odeon, shots.whitewave],
  [shots.odeon, shots.puntang],
]

export const about = {
  name: 'Faris',
  bio: 'Saya Faris Rizky Ramadhan, lulusan D3 Rekayasa Perangkat Lunak Aplikasi Telkom University 2026 dengan IPK 3.95/4.00. Saya fokus di pengembangan backend web dengan Laravel, Django, dan MySQL. Selama dua semester magang di CoE Smart Tourism and Hospitality, saya membangun backend tiga website yang kini memperoleh Hak Cipta.',
  photo: '/images/faris.webp',
  skills: ['PHP', 'Python', 'Java', 'Laravel', 'Django', 'MySQL', 'PostgreSQL', 'Midtrans', 'Gemini API'],
  experience: [
    ['Backend Developer Intern', 'CoE Smart Tourism and Hospitality', 'Agu 2025 – Jul 2026'],
    ['Asisten Praktikum', 'Pengembangan Aplikasi Berbasis Web', 'Okt 2025 – Jan 2026'],
    ['Asisten Praktikum', 'Sistem Basis Data 2', 'Okt 2025 – Jan 2026'],
    ['Asisten Praktikum', 'Pemrograman Berbasis Web 1', 'Feb – Mei 2025'],
    ['Asisten Praktikum', 'Implementasi Algoritma', 'Okt 2024 – Feb 2025'],
  ],
  recentWorks: [shots.rutex, shots.odeon, shots.puntang, shots.wayange, shots.whitewave],
}

// Section "Process" dipakai untuk daftar Hak Kekayaan Intelektual (HKI).
export const process = {
  photo: shots.rutex,
  steps: [
    {
      title: 'Website Rute-X V2',
      text: 'Hak Cipta Program Komputer, Universitas Telkom. No. Pencatatan 001480888 (2026).',
    },
    {
      title: 'Website Odeon Kampung Naga Sukabumi',
      text: 'Hak Cipta Program Komputer, Universitas Telkom. No. Pencatatan 001392728 (2026).',
    },
    {
      title: 'Peta Digital Puntang',
      text: 'Hak Cipta Program Komputer, Universitas Telkom. No. Pencatatan 001048569 (2025).',
    },
  ],
}

export const services = {
  photo: '/images/faris.webp',
  tags: ['PHP', 'Python', 'Java', 'Laravel', 'Django', 'MySQL', 'PostgreSQL'],
  cards: [
    {
      title: 'Backend Web',
      text: 'Membangun backend website dengan Laravel dan Django: pengelolaan data (CRUD), fitur search dan filter, serta laporan seperti pendapatan bulanan.',
    },
    {
      title: 'Database',
      text: 'Merancang dan menulis query di MySQL dan PostgreSQL, termasuk pgvector untuk pencarian berbasis vector embedding.',
    },
    {
      title: 'Integrasi AI (LLM)',
      text: 'Mengintegrasikan Gemini API untuk chatbot, menerapkan RAG, semantic search, dan JSON extraction untuk mengubah prompt user menjadi data terstruktur.',
    },
    {
      title: 'Integrasi Pembayaran',
      text: 'Mengintegrasikan payment gateway Midtrans ke dalam aplikasi web untuk proses pembayaran pelanggan.',
    },
  ],
}

// Section "Testimonials" dipakai untuk detail proyek.
export const testimonials = {
  photo: shots.odeon,
  reviews: [
    {
      name: 'RuteX',
      role: 'Backend Developer · Tugas Akhir & Proyek Magang',
      avatar: shots.rutex,
      quote: 'Chatbot rekomendasi wisata berbasis LLM dengan Gemini API. Menerapkan RAG, vector embedding, dan semantic search (Gemini Embedding + PostgreSQL pgvector), JSON extraction untuk parameter perjalanan, serta alur pembuatan itinerary sesuai preferensi user.',
    },
    {
      name: 'Kampung Odeon',
      role: 'Backend Developer · Proyek Magang',
      avatar: shots.odeon,
      quote: 'Membangun fitur pengelolaan data berita, UMKM, dan paket wisata untuk website Odeon Kampung Naga Sukabumi.',
    },
    {
      name: 'Gunung Puntang',
      role: 'Backend Developer · Proyek Magang',
      avatar: shots.puntang,
      quote: 'Membangun fitur pengelolaan data lokasi dan fitur search lokasi untuk Peta Digital Gunung Puntang.',
    },
    {
      name: 'White Wave',
      role: 'Backend Developer · Pemrograman Berbasis Web 2',
      avatar: shots.whitewave,
      quote: 'Aplikasi manajemen laundry: pengelolaan data laundry dan search, laporan pendapatan kotor bulanan, serta integrasi pembayaran Midtrans.',
    },
    {
      name: 'Wayange',
      role: 'Backend Developer · Pemrograman Berbasis Web 1',
      avatar: shots.wayange,
      quote: 'Website eksplorasi wayang Indonesia: pengelolaan data wayang serta fitur search dan filter wayang.',
    },
  ],
  stats: [
    ['3.95', 'IPK dari 4.00, Telkom University.'],
    ['3', 'Hak Cipta Program Komputer.'],
    ['4', 'Mata kuliah sebagai asisten praktikum.'],
  ],
}

export const faq = {
  photo: shots.wayange,
  tags: ['Laravel', 'Django', 'MySQL'],
  items: [
    ['Apa fokus keahlian Anda?', 'Pengembangan backend web, terutama dengan Laravel, Django, MySQL, dan PostgreSQL.'],
    ['Di mana Anda menempuh pendidikan?', 'D3 Rekayasa Perangkat Lunak Aplikasi, Telkom University (Sep 2023 – Jul 2026), IPK 3.95/4.00. Sebelumnya SMAN 40 Jakarta Utara, jurusan MIPA.'],
    ['Di mana Anda magang?', 'Dua semester (Agustus 2025 – Juli 2026) sebagai Backend Developer Intern di Center of Excellence (CoE) Smart Tourism and Hospitality.'],
    ['Apakah Anda punya pengalaman dengan AI?', 'Ya. Di proyek RuteX saya mengintegrasikan Gemini API, menerapkan RAG, vector embedding, dan semantic search dengan PostgreSQL pgvector.'],
    ['Apa saja Hak Cipta yang Anda miliki?', 'Website Rute-X V2, Website Odeon Kampung Naga Sukabumi, dan Peta Digital Puntang, semuanya tercatat sebagai Hak Cipta Program Komputer Universitas Telkom.'],
    ['Pengalaman mengajar apa yang Anda miliki?', 'Asisten praktikum Implementasi Algoritma (Java), Pemrograman Berbasis Web 1 (PHP, HTML, CSS, MySQL), Pengembangan Aplikasi Berbasis Web (Laravel), dan Sistem Basis Data 2 (MySQL).'],
    ['Tools apa yang Anda gunakan?', 'Git, GitHub, Visual Studio Code, dan IntelliJ IDEA.'],
    ['Bagaimana cara menghubungi Anda?', 'Kirim email ke faris.7826@gmail.com atau hubungi lewat WhatsApp di +62-887-1204-141.'],
  ],
}

export const contact = {
  email: 'faris.7826@gmail.com',
  bookingUrl: 'mailto:faris.7826@gmail.com',
  whatsapp: 'https://wa.me/628871204141',
}

export const noise = 'https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png'
