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

/** Home sections in PRD 2.5 order (hero is not listed: it has no anchor title). */
export const sections: { id: SectionId; title: Localized; inNav: boolean }[] = [
  { id: "about", title: { en: "About", id: "Tentang" }, inNav: true },
  { id: "highlights", title: { en: "Highlights", id: "Sorotan" }, inNav: false },
  { id: "projects", title: { en: "Projects", id: "Proyek" }, inNav: true },
  { id: "skills", title: { en: "Skills", id: "Keahlian" }, inNav: true },
  { id: "experience", title: { en: "Experience", id: "Pengalaman" }, inNav: true },
  { id: "certificates", title: { en: "Certificates", id: "Sertifikat" }, inNav: true },
  { id: "resume", title: { en: "Resume", id: "CV" }, inNav: true },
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
  },
  footer: {
    backToTop: { en: "Back to top", id: "Kembali ke atas" },
  },
  language: {
    /** Visible label on the toggle: the language you switch TO. */
    target: { en: "ID", id: "EN" },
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
  placeholder: {
    comingSoon: {
      en: "This section is being built.",
      id: "Bagian ini sedang dibuat.",
    },
  },
} satisfies Record<string, Record<string, Localized>>;
