import type { Certificate } from "./types";

/** Source of truth: PRD.md section 2.6 and Nicholas's Portfolio PDF. */
export const certificates: Certificate[] = [
  {
    title: {
      en: "Red Hat System Administration I (RH124)",
      id: "Red Hat System Administration I (RH124)",
    },
    issuer: "Red Hat",
    date: { en: "15 November 2025", id: "15 November 2025" },
    description: {
      en: "40-hour course (certificate of attendance): Linux command line, managing files, users & permissions, and monitoring system processes and services.",
      id: "Kursus 40 jam (sertifikat kehadiran): baris perintah Linux, pengelolaan berkas, pengguna & izin, serta pemantauan proses dan layanan sistem.",
    },
    verifyUrl: "https://www.credly.com/badges/aaedab89-f7a6-4bb5-8864-1bfd81c985eb",
  },
  {
    title: {
      en: "Data Science Fundamentals (Belajar Dasar Data Science)",
      id: "Belajar Dasar Data Science",
    },
    issuer: "Dicoding (Google Developers Authorized Training Partner)",
    date: { en: "31 January 2025", id: "31 Januari 2025" },
    description: {
      en: "Passed final exam (11 hours): data analysis workflow, SQL/NoSQL, Excel, Tableau, and intro to machine learning.",
      id: "Lulus ujian akhir (11 jam): alur analisis data, SQL/NoSQL, Excel, Tableau, dan pengantar machine learning.",
    },
    verifyUrl: "https://www.dicoding.com/certificates/6RPNR6JL8X2M",
  },
  {
    title: {
      en: "Tech Talk 4.0: The Future of AI in Web Development",
      id: "Tech Talk 4.0: The Future of AI in Web Development",
    },
    issuer: "GDSC Widyatama University",
    date: { en: "10 May 2024", id: "10 Mei 2024" },
    description: {
      en: "Participant: explored AI in modern web development, later applied as a development aid in Vienna Stationery.",
      id: "Peserta: membahas peran AI dalam pengembangan web modern, yang kemudian diterapkan sebagai alat bantu di Vienna Stationery.",
    },
    verifyUrl: null,
  },
  {
    title: {
      en: "Introduction to Capital Market Investment Seminar",
      id: "Seminar Pengenalan Investasi Pasar Modal",
    },
    issuer: "Universitas Tarumanagara with Stockbit and Bibit.id",
    date: { en: "16 May 2025", id: "16 Mei 2025" },
    description: {
      en: "Participant: basics of capital market investing, financial literacy, and long-term compounding mindset.",
      id: "Peserta: dasar-dasar investasi pasar modal, literasi keuangan, dan pola pikir jangka panjang.",
    },
    verifyUrl: null,
  },
];
