import type { Metric, Profile, SkillGroup } from "./types";

/** Source of truth: PRD.md section 2.6. Do not add facts that are not there. */
export const profile: Profile = {
  name: "Nicholas Isaiah",
  initials: "NI",
  location: { en: "Jakarta, Indonesia", id: "Jakarta, Indonesia" },
  email: "contact.nicholasisaiah@gmail.com",
  github: "https://github.com/nicholasisaiah",
  linkedin: null,
  headline: {
    en: "Hi, I’m Nicholas. I build web and mobile products, work with data, and communicate clearly with teams and users.",
    id: "Halo, saya Nicholas. Saya membangun produk web dan mobile, mengolah data, serta berkomunikasi dengan jelas bersama tim dan pengguna.",
  },
  accentWord: { en: "build", id: "membangun" },
  sub: {
    en: "Informatics Engineering student at Universitas Tarumanagara, based in Jakarta.",
    id: "Mahasiswa Teknik Informatika Universitas Tarumanagara, berdomisili di Jakarta.",
  },
  status: {
    en: "Open to internships · IT Support, Web/Mobile & Data",
    id: "Terbuka untuk magang · IT Support, Web/Mobile & Data",
  },
  about: [
    {
      en: "I study Informatics Engineering at Universitas Tarumanagara in Jakarta and am in my fifth semester.",
      id: "Saya kuliah Teknik Informatika di Universitas Tarumanagara, Jakarta, dan sedang di semester lima.",
    },
    {
      en: "I have shipped two full-stack systems: a bilingual shop and journal for a stationery brand, and an attendance system with a web portal and an Android app.",
      id: "Saya sudah merilis dua sistem full-stack: toko dan jurnal dwibahasa untuk sebuah merek alat tulis, serta sistem absensi dengan portal web dan aplikasi Android.",
    },
    {
      en: "I also have coursework experience in machine learning, including a clustering study on urban air quality and noise data.",
      id: "Saya juga mempelajari dasar-dasar machine learning di perkuliahan, termasuk membuat studi pengelompokan data kualitas udara dan kebisingan.",
    },
    {
      en: "Outside class I work in event sales, present the university at schools, and announce on campus radio.",
      id: "Di luar kuliah, saya bekerja di penjualan event, mempresentasikan kampus di sekolah-sekolah, dan menjadi penyiar radio kampus.",
    },
  ],
  pillars: [
    { en: "Web & Mobile", id: "Web & Mobile" },
    { en: "IT Support & Systems", id: "IT Support & Sistem" },
    { en: "Machine Learning & Data", id: "Machine Learning & Data" },
  ],
  languages: {
    en: "Indonesian (Native), English (Technical reading & documentation; basic speaking)",
    id: "Bahasa Indonesia (Bahasa ibu), Bahasa Inggris (Membaca & dokumentasi teknis; percakapan dasar)",
  },
  gpa: "3.67",
  education: [
    {
      school: "Universitas Tarumanagara",
      degree: {
        en: "Bachelor of Informatics Engineering",
        id: "Sarjana Teknik Informatika",
      },
      period: { en: "2024 – present · Semester 5", id: "2024 – sekarang · Semester 5" },
      note: { en: "GPA 3.67 (through Semester 4)", id: "IPK 3,67 (hingga Semester 4)" },
    },
    {
      school: "SMA Fons Vitae 1",
      degree: { en: "Science track (MIPA)", id: "Jurusan MIPA" },
      period: { en: "Graduated 2024", id: "Lulus 2024" },
    },
  ],
  resume: [
    {
      kind: "cv",
      label: { en: "CV — IT Support & Web/Mobile (EN)", id: "CV — IT Support & Web/Mobile (EN)" },
      subtitle: {
        en: "General technical CV in English for IT Support, Web/Mobile, and Operations roles.",
        id: "CV teknis utama berbahasa Inggris untuk posisi IT Support, Web/Mobile, dan Operations.",
      },
      href: "/resume/NicholasIsaiah_CV_EN.pdf",
    },
    {
      kind: "cv",
      label: { en: "CV — IT Support & Web/Mobile (ID)", id: "CV — IT Support & Web/Mobile (ID)" },
      subtitle: {
        en: "General technical CV in Indonesian for IT Support, Web/Mobile, and Operations roles.",
        id: "CV teknis utama berbahasa Indonesia untuk posisi IT Support, Web/Mobile, dan Operations.",
      },
      href: "/resume/NicholasIsaiah_CV_ID.pdf",
    },
    {
      kind: "cv",
      label: { en: "CV — Data & Machine Learning (EN)", id: "CV — Data & Machine Learning (EN)" },
      subtitle: {
        en: "Tailored CV highlighting Python, data processing, and clustering coursework.",
        id: "CV khusus yang menonjolkan Python, pengolahan data, dan studi clustering.",
      },
      href: "/resume/NicholasIsaiah_CV_ML_EN.pdf",
    },
    {
      kind: "portfolio",
      label: {
        en: "Portfolio Deck — Web, Mobile & IT (EN)",
        id: "PDF Portofolio — Web, Mobile & IT (EN)",
      },
      subtitle: {
        en: "10-page visual case-study deck (projects, screenshots, campus & event experience).",
        id: "Dokumen studi kasus 10 halaman (proyek, screenshot, pengalaman kampus & event).",
      },
      href: "/resume/NicholasIsaiah_Portfolio_EN.pdf",
    },
    {
      kind: "portfolio",
      label: {
        en: "Portfolio Deck — Web, Mobile & IT (ID)",
        id: "PDF Portofolio — Web, Mobile & IT (ID)",
      },
      subtitle: {
        en: "10-page visual case-study deck in Indonesian, ready to share internally.",
        id: "Dokumen studi kasus 10 halaman berbahasa Indonesia, siap dibagikan ke tim/manajer.",
      },
      href: "/resume/NicholasIsaiah_Portofolio_ID.pdf",
    },
    {
      kind: "portfolio",
      label: {
        en: "Portfolio Deck — Data & ML (EN)",
        id: "PDF Portofolio — Data & ML (EN)",
      },
      subtitle: {
        en: "10-page deck leading with the clustering study, charts, and full-stack projects.",
        id: "Dokumen 10 halaman yang menonjolkan studi clustering, grafik, dan proyek full-stack.",
      },
      href: "/resume/NicholasIsaiah_Portfolio_ML_EN.pdf",
    },
  ],
};

export const metrics: Metric[] = [
  { value: 2, label: { en: "shipped full-stack systems", id: "sistem full-stack yang dirilis" } },
  {
    value: 70,
    suffix: "+",
    label: {
      en: "products published on a live bilingual store",
      id: "produk diterbitkan di toko online dwibahasa",
    },
  },
  {
    value: 3,
    label: {
      en: "years in a row at Jakarta Fair (2024, 2025, 2026)",
      id: "tahun berturut-turut di Jakarta Fair (2024, 2025, 2026)",
    },
  },
  { value: 3.67, decimals: 2, label: { en: "GPA", id: "IPK" } },
];

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Web & Mobile", id: "Web & Mobile" },
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter (Dart)", "JavaScript", "REST API"],
  },
  {
    title: { en: "Data & ML", id: "Data & ML" },
    items: [
      "Python",
      "pandas",
      "NumPy",
      "scikit-learn",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "SQL",
      "PCA",
      { en: "Clustering", id: "Clustering" },
      { en: "Model evaluation", id: "Evaluasi model" },
    ],
  },
  {
    title: { en: "Systems & DevOps basics", id: "Dasar Sistem & DevOps" },
    items: [
      "Supabase",
      "PostgreSQL",
      "Row Level Security",
      "Git",
      "GitHub",
      "Vercel",
      { en: "Linux administration basics", id: "Dasar administrasi Linux" },
      { en: "Domain & DNS set-up", id: "Pengaturan domain & DNS" },
      { en: "Manual integration testing", id: "Pengujian integrasi manual" },
    ],
  },
  {
    title: { en: "Collaboration", id: "Kolaborasi" },
    items: [
      { en: "Presentation", id: "Presentasi" },
      { en: "Public speaking", id: "Berbicara di depan umum" },
      { en: "Negotiation", id: "Negosiasi" },
      { en: "Customer service", id: "Layanan pelanggan" },
      { en: "Teamwork", id: "Kerja sama tim" },
      { en: "Time management", id: "Manajemen waktu" },
    ],
  },
];
