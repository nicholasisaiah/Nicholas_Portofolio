import type { ExperienceItem, ProjectImage } from "./types";

/** Source of truth: PRD.md section 2.6 and Nicholas's CV / Portfolio PDFs. */
export const experience: ExperienceItem[] = [
  // Work
  {
    group: "work",
    role: { en: "Marketing (campus presentations)", id: "Marketing (presentasi kampus)" },
    org: { en: "Universitas Tarumanagara", id: "Universitas Tarumanagara" },
    period: { en: "2026", id: "2026" },
    description: {
      en: "Presented Universitas Tarumanagara and its study programs to students at schools and events in many cities (including SMA Don Bosco Padang, SMA Don Bosco Jakarta, and SMA Nasional KPS Balikpapan for Edufair Career Day), adapting delivery to classrooms and event stages.",
      id: "Mempresentasikan Universitas Tarumanagara dan program studinya kepada siswa di berbagai kota (termasuk SMA Don Bosco Padang, SMA Don Bosco Jakarta, dan SMA Nasional KPS Balikpapan untuk Edufair Career Day), menyesuaikan penyampaian untuk kelas maupun panggung acara.",
    },
  },
  {
    group: "work",
    role: {
      en: "Sales Associate (SPB) – Jakarta Fair Kemayoran",
      id: "Sales Associate (SPB) – Jakarta Fair Kemayoran",
    },
    org: {
      en: "League World (2024) · Milklife (2025) · Bogasari (2026)",
      id: "League World (2024) · Milklife (2025) · Bogasari (2026)",
    },
    period: { en: "2024 – 2026", id: "2024 – 2026" },
    description: {
      en: "Served and educated visitors at large, high-traffic events, explaining products and driving direct sales. Trusted to return to Jakarta Fair three years in a row with different brands while staying friendly under sales targets.",
      id: "Melayani dan mengedukasi pengunjung di acara berskala besar, menjelaskan produk serta mendorong penjualan langsung. Dipercaya kembali ke Jakarta Fair tiga tahun berturut-turut dengan merek berbeda sambil menjaga target penjualan.",
    },
  },
  {
    group: "work",
    role: {
      en: "Sales Associate (SPB) – Exhibitions, Malls & Festivals",
      id: "Sales Associate (SPB) – Pameran, Mal & Festival",
    },
    org: {
      en: "Bogasari · CAVE · Hydroplus · Le Minerale",
      id: "Bogasari · CAVE · Hydroplus · Le Minerale",
    },
    period: { en: "2025 – 2026", id: "2025 – 2026" },
    description: {
      en: "Krista Interfood 2026 (Bogasari); Hypermart x Beauty Inside Out 2026 at Lippo Mall Nusantara (CAVE); JRF 2026 (Hydroplus, engaging with visitors and influencers Dokter Tirta and Roland Sihombing); Big Bang Festival 2025 (Le Minerale by Mayora).",
      id: "Krista Interfood 2026 (Bogasari); Hypermart x Beauty Inside Out 2026 di Lippo Mall Nusantara (CAVE); JRF 2026 (Hydroplus, berinteraksi dengan pengunjung serta influencer Dokter Tirta dan Roland Sihombing); Big Bang Festival 2025 (Le Minerale oleh Mayora).",
    },
  },
  // Organizations
  {
    group: "organization",
    role: {
      en: "Radio Announcer · Active Crew Batch 46 · Public Relations",
      id: "Penyiar Radio · Active Crew Angkatan 46 · Hubungan Masyarakat",
    },
    org: {
      en: "Radio Universitas Tarumanagara (Radio UNTAR)",
      id: "Radio Universitas Tarumanagara (Radio UNTAR)",
    },
    period: { en: "October 2025 – present", id: "Oktober 2025 – sekarang" },
    description: {
      en: "Delivered on-air information clearly and in a structured way without visual aids; led strategic negotiations with external parties and prepared Memoranda of Understanding (MoU).",
      id: "Menyampaikan informasi siaran secara jelas dan terstruktur tanpa alat bantu visual; memimpin negosiasi dengan pihak eksternal serta menyiapkan Nota Kesepahaman (MoU).",
    },
  },
  {
    group: "organization",
    role: { en: "Master of Ceremony", id: "Master of Ceremony" },
    org: {
      en: "New Student Admissions (PMB) and Radio Announcing Competition (RAC)",
      id: "Penerimaan Mahasiswa Baru (PMB) dan Radio Announcing Competition (RAC)",
    },
    period: { en: "2025 – 2026", id: "2025 – 2026" },
    description: {
      en: "Hosted campus events in front of large audiences (PMB 2025 and RAC 2025–2026), managing live programme flow, timing, and committee coordination.",
      id: "Memandu acara kampus di depan audiens besar (PMB 2025 dan RAC 2025–2026), mengatur alur acara, waktu secara langsung, dan koordinasi panitia.",
    },
  },
  {
    group: "organization",
    role: { en: "Junior Member, Academic Department", id: "Anggota Muda, Departemen Akademik" },
    org: {
      en: "BEM Faculty of Information Technology (BEM FTI)",
      id: "BEM Fakultas Teknologi Informasi (BEM FTI)",
    },
    period: { en: "October 2024 – June 2025", id: "Oktober 2024 – Juni 2025" },
    description: {
      en: "Supported the faculty’s academic programs and activities and coordinated with department members.",
      id: "Mendukung program serta kegiatan akademik fakultas dan berkoordinasi dengan anggota departemen.",
    },
  },
  {
    group: "organization",
    role: { en: "Secretary, Core OSIS", id: "Sekretaris OSIS Inti" },
    org: { en: "OSIS SMA Fons Vitae 1", id: "OSIS SMA Fons Vitae 1" },
    period: { en: "March – September 2023", id: "Maret – September 2023" },
    description: {
      en: "Handled organizational administration and documentation (correspondence, meeting minutes) and served in the Promotion & Registration Section for FONSVINACENT-64.",
      id: "Menangani administrasi dan dokumentasi organisasi (surat-menyurat, notulensi rapat) serta Seksi Promosi dan Registrasi FONSVINACENT-64.",
    },
  },
];

export const experiencePhotos: ProjectImage[] = [
  {
    src: "/images/projects/radio.jpeg",
    alt: {
      en: "Nicholas Isaiah in the Radio UNTAR broadcast studio",
      id: "Nicholas Isaiah di studio siaran Radio UNTAR",
    },
    caption: {
      en: "In the Radio UNTAR broadcast studio",
      id: "Di studio siaran Radio UNTAR",
    },
  },
  {
    src: "/images/projects/SPB Bogasari with the team, Jakarta Fair 2026.jpeg",
    alt: {
      en: "SPB Bogasari team at Jakarta Fair 2026",
      id: "Tim SPB Bogasari di Jakarta Fair 2026",
    },
    caption: {
      en: "SPB Bogasari with the team, Jakarta Fair 2026",
      id: "SPB Bogasari bersama tim, Jakarta Fair 2026",
    },
  },
  {
    src: "/images/projects/bogasari krista interfood 2026.jpeg",
    alt: {
      en: "SPB Bogasari at Krista Interfood 2026",
      id: "SPB Bogasari di Krista Interfood 2026",
    },
    caption: {
      en: "SPB Bogasari, Krista Interfood 2026",
      id: "SPB Bogasari, Krista Interfood 2026",
    },
  },
  {
    src: "/images/projects/SPB CAVE, Hypermart x Beauty Inside Out 2026, Lippo Mall Nusantara.jpeg",
    alt: {
      en: "SPB CAVE at Hypermart x Beauty Inside Out 2026, Lippo Mall Nusantara",
      id: "SPB CAVE di Hypermart x Beauty Inside Out 2026, Lippo Mall Nusantara",
    },
    caption: {
      en: "SPB CAVE, Hypermart x Beauty Inside Out 2026, Lippo Mall Nusantara",
      id: "SPB CAVE, Hypermart x Beauty Inside Out 2026, Lippo Mall Nusantara",
    },
  },
  {
    src: "/images/projects/SPB Hydroplus with Dokter Tirta, JRF 2026.jpeg",
    alt: {
      en: "SPB Hydroplus with Dokter Tirta at JRF 2026",
      id: "SPB Hydroplus bersama Dokter Tirta di JRF 2026",
    },
    caption: {
      en: "SPB Hydroplus with Dokter Tirta, JRF 2026",
      id: "SPB Hydroplus bersama Dokter Tirta, JRF 2026",
    },
  },
  {
    src: "/images/projects/SPB Hydroplus with Roland Sihombing, JRF 2026.jpeg",
    alt: {
      en: "SPB Hydroplus with Roland Sihombing at JRF 2026",
      id: "SPB Hydroplus bersama Roland Sihombing di JRF 2026",
    },
    caption: {
      en: "SPB Hydroplus with Roland Sihombing, JRF 2026",
      id: "SPB Hydroplus bersama Roland Sihombing, JRF 2026",
    },
  },
];
