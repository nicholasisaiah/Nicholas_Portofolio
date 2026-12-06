import type { Localized } from "./types";

export type SectionId =
  | "about"
  | "highlights"
  | "projects"
  | "skills"
  | "experience"
  | "certificates"
  | "resume"
  | "contact";

/** Home sections in page scroll order (hero is not listed: it has no anchor title). */
export const sections: { id: SectionId; title: Localized; inNav: boolean }[] = [
  { id: "highlights", title: { en: "Highlights", id: "Sorotan" }, inNav: false },
  { id: "projects", title: { en: "Projects", id: "Proyek" }, inNav: true },
  { id: "about", title: { en: "About", id: "Tentang" }, inNav: true },
  { id: "skills", title: { en: "Skills", id: "Keahlian" }, inNav: true },
  { id: "experience", title: { en: "Experience", id: "Pengalaman" }, inNav: true },
  { id: "certificates", title: { en: "Certificates", id: "Sertifikat" }, inNav: true },
  { id: "resume", title: { en: "Resume", id: "CV & Portofolio" }, inNav: true },
  { id: "contact", title: { en: "Contact", id: "Kontak" }, inNav: true },
];

export const ui = {
  meta: {
    title: {
      en: "Nicholas Isaiah | Web, Systems & ML Portfolio",
      id: "Nicholas Isaiah | Portofolio Web, Sistem & ML",
    },
    description: {
      en: "Informatics Engineering student at Universitas Tarumanagara, based in Jakarta. Web and mobile products, IT systems, and machine learning.",
      id: "Mahasiswa Teknik Informatika Universitas Tarumanagara, berdomisili di Jakarta. Produk web dan mobile, sistem TI, dan machine learning.",
    },
    notFoundTitle: { en: "Page not found", id: "Halaman tidak ditemukan" },
  },
  a11y: {
    skipToContent: { en: "Skip to content", id: "Langsung ke konten" },
    primaryNav: { en: "Primary", id: "Utama" },
    home: { en: "Nicholas Isaiah, home", id: "Nicholas Isaiah, beranda" },
    openMenu: { en: "Open menu", id: "Buka menu" },
    closeMenu: { en: "Close menu", id: "Tutup menu" },
    switchToDark: { en: "Switch to dark theme", id: "Beralih ke tema gelap" },
    switchToLight: { en: "Switch to light theme", id: "Beralih ke tema terang" },
    switchLanguage: { en: "Baca dalam Bahasa Indonesia", id: "Read in English" },
    toolsList: { en: "Tools and technologies", id: "Alat dan teknologi" },
  },
  hero: {
    viewProjects: { en: "View projects", id: "Lihat proyek" },
    previewCv: { en: "Preview CV (PDF)", id: "Lihat CV (PDF)" },
    allDocuments: { en: "All CVs & Portfolio PDF", id: "Semua CV & PDF Portofolio" },
    scrollHint: { en: "Scroll to explore", id: "Gulir ke bawah" },
    portraitAlt: { en: "Portrait of Nicholas Isaiah", id: "Foto Nicholas Isaiah" },
  },
  about: {
    locationLabel: { en: "Location", id: "Lokasi" },
    educationLabel: { en: "Education", id: "Pendidikan" },
    gpaLabel: { en: "GPA", id: "IPK" },
    languagesLabel: { en: "Languages", id: "Bahasa" },
    pillarsLabel: { en: "Focus areas", id: "Bidang fokus" },
  },
  projects: {
    roleGroup: { en: "Group", id: "Kelompok" },
    roleIndividual: { en: "Individual", id: "Individu" },
    liveBadge: { en: "Live", id: "Live" },
    viewDetail: { en: "View project", id: "Lihat proyek" },
    cursorView: { en: "View", id: "Lihat" },
    coverPending: { en: "Screenshot pending", id: "Tangkapan layar menyusul" },
    backToProjects: { en: "Back to projects", id: "Kembali ke proyek" },
    roleLabel: { en: "Role", id: "Peran" },
    contextTitle: { en: "Context and goal", id: "Konteks dan tujuan" },
    builtTitle: { en: "What I built", id: "Yang saya bangun" },
    resultsTitle: { en: "Results", id: "Hasil" },
    lessonsTitle: { en: "What I learned", id: "Yang saya pelajari" },
    nextStepsTitle: { en: "Next steps", id: "Langkah selanjutnya" },
    screenshotsTitle: { en: "Screenshots", id: "Tangkapan layar" },
    nextProjectLabel: { en: "Next project", id: "Proyek berikutnya" },
    enlargeImage: { en: "Enlarge screenshot", id: "Perbesar tangkapan layar" },
    closeLightbox: { en: "Close lightbox", id: "Tutup pratinjau" },
    previousImage: { en: "Previous image", id: "Gambar sebelumnya" },
    nextImage: { en: "Next image", id: "Gambar berikutnya" },
    zoomIn: { en: "Zoom in", id: "Perbesar" },
    zoomOut: { en: "Zoom out", id: "Perkecil" },
    resetZoom: { en: "Reset zoom", id: "Atur ulang zoom" },
  },
  experience: {
    workTitle: { en: "Work", id: "Pekerjaan" },
    orgTitle: { en: "Organizations", id: "Organisasi" },
    documentationTitle: { en: "Field & studio documentation", id: "Dokumentasi lapangan & studio" },
  },
  certificates: {
    verify: { en: "Evidence", id: "Bukti" },
  },
  resume: {
    intro: {
      en: "Preview directly in your browser or download the PDF version tailored to the role.",
      id: "Lihat langsung di browser atau unduh versi PDF yang sesuai dengan posisi yang dilamar.",
    },
    cvGroupTitle: { en: "Curriculum Vitae (CV)", id: "Curriculum Vitae (CV)" },
    portfolioGroupTitle: {
      en: "Full Case-Study Portfolio (PDF)",
      id: "Portofolio Studi Kasus Lengkap (PDF)",
    },
    preview: { en: "Preview PDF", id: "Lihat PDF" },
    download: { en: "Download", id: "Unduh" },
    pending: { en: "PDF pending", id: "PDF menyusul" },
  },
  contact: {
    headline: {
      en: "Open for IT, Web/Mobile, and Data/ML internships.",
      id: "Terbuka untuk magang di bidang TI, Web/Mobile, dan Data/ML.",
    },
    sendEmail: { en: "Send email", id: "Kirim email" },
    copyEmail: { en: "Copy email", id: "Salin email" },
    copied: { en: "Email copied", id: "Email disalin" },
    github: { en: "GitHub", id: "GitHub" },
    linkedin: { en: "LinkedIn", id: "LinkedIn" },
    emailSubject: {
      en: "Internship Opportunity — Nicholas Isaiah",
      id: "Peluang Magang — Nicholas Isaiah",
    },
  },
  footer: {
    backToTop: { en: "Back to top", id: "Kembali ke atas" },
  },
  language: {
    en: { en: "EN", id: "EN" },
    id: { en: "ID", id: "ID" },
  },
  notFound: {
    eyebrow: { en: "Error 404", id: "Error 404" },
    title: { en: "This page does not exist.", id: "Halaman ini tidak ada." },
    body: {
      en: "The link may be broken or the page may have moved.",
      id: "Tautannya mungkin rusak atau halamannya sudah dipindahkan.",
    },
    cta: { en: "Back to home", id: "Kembali ke beranda" },
  },
} satisfies Record<string, Record<string, Localized>>;
