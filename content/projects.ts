import type { Project } from "./types";

/** Source of truth: PRD.md section 2.6. Do not add facts that are not there. */
export const projects: Project[] = [
  {
    slug: "vienna-stationery",
    title: { en: "Vienna Stationery Website", id: "Website Vienna Stationery" },
    summary: {
      en: "Bilingual (Indonesian and English) full-stack shop and journal for an aesthetic stationery brand.",
      id: "Toko dan jurnal full-stack dwibahasa (Indonesia dan Inggris) untuk merek alat tulis estetik.",
    },
    role: "group",
    roleDetail: {
      en: "Designed and built the entire website, using AI as a development aid. A teammate handled social media and the written paper.",
      id: "Merancang dan membangun seluruh website, dengan AI sebagai alat bantu pengembangan. Rekan tim menangani media sosial dan makalah tertulis.",
    },
    context: {
      en: "Group project for a Digital Marketing course. Current goal: attract visitors and rank on the first page of Google.",
      id: "Proyek kelompok untuk mata kuliah Digital Marketing. Tujuan saat ini: menarik pengunjung dan masuk halaman pertama Google.",
    },
    period: {
      en: "September 2026 – present (in progress)",
      id: "September 2026 – sekarang (sedang berjalan)",
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    facts: [
      {
        en: "Own translation files with a language switch remembered by the browser.",
        id: "File terjemahan sendiri dengan pengalih bahasa yang diingat oleh browser.",
      },
      {
        en: "Journal with archive and tag filters.",
        id: "Jurnal dengan arsip dan filter tag.",
      },
      {
        en: "Likes and comments backed by Supabase with Row Level Security.",
        id: "Fitur suka dan komentar berbasis Supabase dengan Row Level Security.",
      },
      {
        en: "Newsletter sign-up through an API route.",
        id: "Pendaftaran newsletter melalui API route.",
      },
      {
        en: "Auto-deploy from GitHub to Vercel, custom domain, and visitor analytics.",
        id: "Deploy otomatis dari GitHub ke Vercel, domain kustom, dan analitik pengunjung.",
      },
      {
        en: "SEO set-up: sitemap, robots, structured data, and link previews.",
        id: "Pengaturan SEO: sitemap, robots, structured data, dan pratinjau tautan.",
      },
    ],
    results: [
      {
        en: "100+ products with variants and Buy-on-Shopee links.",
        id: "100+ produk dengan varian dan tautan Beli di Shopee.",
      },
      { en: "23 journal articles published.", id: "23 artikel jurnal diterbitkan." },
    ],
    lessons: [
      {
        en: "A website is design and wording as much as code.",
        id: "Website adalah soal desain dan kata-kata, sama pentingnya dengan kode.",
      },
      {
        en: "Writing content in two languages shows how much text and layout depend on the audience.",
        id: "Menulis konten dalam dua bahasa menunjukkan betapa teks dan tata letak bergantung pada audiens.",
      },
      {
        en: "Using AI speeds up work, but direction, review, and testing stay with the builder.",
        id: "AI mempercepat pekerjaan, tetapi arah, review, dan pengujian tetap tanggung jawab pembuatnya.",
      },
      { en: "SEO compounds slowly.", id: "Hasil SEO bertumbuh perlahan." },
    ],
    links: [
      { label: { en: "Live site", id: "Situs live" }, href: "https://viennastationery.my.id" },
      {
        label: { en: "GitHub", id: "GitHub" },
        href: "https://github.com/nicholasisaiah/viennastationery-webs",
      },
    ],
    cover: {
      src: "/images/projects/ss web vienna 1.png",
      alt: {
        en: "Vienna Stationery website home page",
        id: "Halaman utama website Vienna Stationery",
      },
    },
    gallery: [
      {
        src: "/images/projects/ss web vienna 1.png",
        alt: { en: "Vienna Stationery home page (desktop)", id: "Halaman utama Vienna Stationery (desktop)" },
        caption: { en: "Home (desktop)", id: "Beranda (desktop)" },
      },
      {
        src: "/images/projects/ss web vienna 4.png",
        alt: { en: "Vienna Stationery shop page with product cards and variants", id: "Halaman toko Vienna Stationery dengan kartu produk dan varian" },
        caption: { en: "Shop: product cards, variants, and Buy on Shopee button", id: "Toko: kartu produk, varian, dan tombol Beli di Shopee" },
      },
      {
        src: "/images/projects/ss web vienna 6.png",
        alt: { en: "Vienna Stationery journal archive and categories", id: "Arsip jurnal dan kategori Vienna Stationery" },
        caption: { en: "Journal: featured article and categories", id: "Jurnal: artikel unggulan dan kategori" },
      },
      {
        src: "/images/projects/ss web vienna 7.png",
        alt: { en: "Vienna Stationery journal article with video and pull quote", id: "Artikel jurnal Vienna Stationery dengan video dan kutipan" },
        caption: { en: "Article page: video and pull quote", id: "Halaman artikel: video dan kutipan" },
      },
      {
        src: "/images/projects/ss app vienna 2.jpeg",
        alt: { en: "Vienna Stationery home page on mobile", id: "Halaman utama Vienna Stationery di mobile" },
        caption: { en: "Home (mobile)", id: "Beranda (mobile)" },
      },
      {
        src: "/images/projects/ss app vienna 1.jpeg",
        alt: { en: "Vienna Stationery mobile menu with ID and EN switch", id: "Menu mobile Vienna Stationery dengan pengalih ID dan EN" },
        caption: { en: "Mobile menu with ID / EN switch", id: "Menu mobile dengan pengalih ID / EN" },
      },
      {
        src: "/images/projects/ss app vienna 3.jpeg",
        alt: { en: "Vienna Stationery mobile article with likes and comments", id: "Artikel mobile Vienna Stationery dengan suka dan komentar" },
        caption: { en: "Article with likes and comments (mobile)", id: "Artikel dengan suka dan komentar (mobile)" },
      },
    ],
    featured: true,
  },
  {
    slug: "attendance-system",
    title: { en: "Web Attendance Management System", id: "Sistem Manajemen Absensi Berbasis Web" },
    summary: {
      en: "A web admin portal and an Android app that turn raw fingerprint-machine logs (CSV) into attendance records that admins and students follow in real time.",
      id: "Portal admin web dan aplikasi Android yang mengubah log mentah mesin sidik jari (CSV) menjadi data absensi yang dipantau admin dan siswa secara real time.",
    },
    role: "group",
    roleDetail: {
      en: "Development team member (group of 5): designed the database schema, authentication, and Row Level Security; optimized data retrieval and Realtime sync; tested integration with simulated data for 86 students; deployed to Vercel.",
      id: "Anggota tim pengembang (kelompok 5 orang): merancang skema database, autentikasi, dan Row Level Security; mengoptimalkan pengambilan data dan sinkronisasi Realtime; menguji integrasi dengan data simulasi 86 siswa; deploy ke Vercel.",
    },
    context: {
      en: "Capstone project at Universitas Tarumanagara, with SMK Asisi as the case study.",
      id: "Proyek Capstone di Universitas Tarumanagara, dengan SMK Asisi sebagai studi kasus.",
    },
    period: { en: "April – June 2026 (8 weeks)", id: "April – Juni 2026 (8 minggu)" },
    tech: ["Next.js", "Flutter", "Supabase", "PostgreSQL", "Vercel", "Figma", "GitHub"],
    facts: [
      {
        en: "Admin portal: weekly chart; student, class, and schedule management; announcements; CSV import; daily Present/Late/Absent recap; dark mode; sorting.",
        id: "Portal admin: grafik mingguan; pengelolaan siswa, kelas, dan jadwal; pengumuman; impor CSV; rekap harian Hadir/Terlambat/Absen; mode gelap; pengurutan.",
      },
      {
        en: "Android app: attendance history and percentage, schedule, real-time announcements, profile, change password.",
        id: "Aplikasi Android: riwayat dan persentase kehadiran, jadwal, pengumuman real time, profil, ganti kata sandi.",
      },
      {
        en: "Row Level Security separates admin and student access.",
        id: "Row Level Security memisahkan akses admin dan siswa.",
      },
    ],
    results: [
      {
        en: "Real-time sync verified with simulated data for 86 students, with no data loss.",
        id: "Sinkronisasi real time diverifikasi dengan data simulasi 86 siswa, tanpa kehilangan data.",
      },
      {
        en: "All three supervisor recommendations implemented.",
        id: "Ketiga rekomendasi dosen pembimbing telah diterapkan.",
      },
    ],
    lessons: [
      {
        en: "Test security rules from the user’s point of view.",
        id: "Uji aturan keamanan dari sudut pandang pengguna.",
      },
      { en: "Design the database early.", id: "Rancang database sejak awal." },
      {
        en: "Coordinate to avoid merge conflicts.",
        id: "Berkoordinasi untuk menghindari merge conflict.",
      },
    ],
    nextSteps: [
      { en: "iOS version", id: "Versi iOS" },
      { en: "Push notifications", id: "Notifikasi push" },
      {
        en: "Automatic fingerprint-machine integration",
        id: "Integrasi otomatis dengan mesin sidik jari",
      },
      { en: "Automated testing", id: "Pengujian otomatis" },
    ],
    links: [
      {
        label: { en: "GitHub", id: "GitHub" },
        href: "https://github.com/nicholasisaiah/Aplikasi_Attendance",
      },
    ],
    note: {
      en: "Live demo is offline; screenshots below.",
      id: "Demo live sedang offline; lihat tangkapan layar di bawah.",
    },
    cover: {
      src: "/images/projects/attendance-system/admin-dashboard.jpeg",
      alt: {
        en: "Attendance system admin dashboard",
        id: "Dasbor admin sistem absensi",
      },
    },
    gallery: [
      {
        src: "/images/projects/attendance-system/admin-dashboard.jpeg",
        alt: { en: "Attendance admin dashboard and weekly chart", id: "Dasbor admin dan grafik mingguan sistem absensi" },
        caption: { en: "Admin Portal: attendance overview and weekly chart", id: "Portal Admin: ringkasan absensi dan grafik mingguan" },
      },
      {
        src: "/images/projects/attendance-system/student-data.jpeg",
        alt: { en: "Student attendance data table and Fingerprint ID", id: "Tabel data siswa dan Fingerprint ID" },
        caption: { en: "Admin Portal: student data and Fingerprint ID", id: "Portal Admin: data siswa dan Fingerprint ID" },
      },
      {
        src: "/images/projects/attendance-system/mobile-home.jpeg",
        alt: { en: "Attendance Android app home and announcements", id: "Beranda dan pengumuman aplikasi Android absensi" },
        caption: { en: "Mobile: student home & announcements", id: "Mobile: beranda siswa & pengumuman" },
      },
      {
        src: "/images/projects/attendance-system/mobile-detail.jpeg",
        alt: { en: "Attendance Android app attendance detail (93%)", id: "Detail kehadiran aplikasi Android absensi (93%)" },
        caption: { en: "Mobile: attendance detail (93%)", id: "Mobile: detail kehadiran (93%)" },
      },
      {
        src: "/images/projects/attendance-system/mobile-schedule.jpeg",
        alt: { en: "Attendance Android app class schedule", id: "Jadwal pelajaran di aplikasi Android absensi" },
        caption: { en: "Mobile: class schedule", id: "Mobile: jadwal pelajaran" },
      },
    ],
    featured: true,
  },
  {
    slug: "ml-clustering-paper",
    title: {
      en: "Urban Air Quality and Noise Clustering",
      id: "Clustering Kualitas Udara dan Kebisingan Perkotaan",
    },
    summary: {
      en: "Unsupervised learning study that clusters 42,436 sensor records and compares the clusters with self-reported comfort.",
      id: "Studi unsupervised learning yang mengelompokkan 42.436 data sensor dan membandingkan klaster dengan tingkat kenyamanan yang dilaporkan sendiri.",
    },
    role: "individual",
    roleDetail: { en: "Individual project.", id: "Proyek individu." },
    context: {
      en: "Machine Learning course. Data: air quality, noise, and body signals from 40 people in Nottingham, UK.",
      id: "Mata kuliah Machine Learning. Data: kualitas udara, kebisingan, dan sinyal tubuh dari 40 orang di Nottingham, Inggris.",
    },
    period: { en: "2026", id: "2026" },
    tech: ["Python", "pandas", "NumPy", "scikit-learn", "SciPy", "Matplotlib", "Seaborn"],
    facts: [
      {
        en: "Explored the DigitalExposome dataset (42,436 rows, 11 sensor features, no missing values) and scaled all features with Min-Max scaling.",
        id: "Mengeksplorasi dataset DigitalExposome (42.436 baris, 11 fitur sensor, tanpa nilai kosong) dan menskalakan semua fitur dengan Min-Max scaling.",
      },
      {
        en: "K-Means on the full data; K-Medoids (implemented from scratch with Voronoi iteration) and Agglomerative Clustering (Ward) on an 8,000-row random sample.",
        id: "K-Means pada seluruh data; K-Medoids (diimplementasikan dari nol dengan iterasi Voronoi) dan Agglomerative Clustering (Ward) pada sampel acak 8.000 baris.",
      },
      {
        en: "k = 3 chosen by combining the Elbow method and Silhouette score (k = 2 to 10).",
        id: "k = 3 dipilih dengan menggabungkan metode Elbow dan skor Silhouette (k = 2 hingga 10).",
      },
      {
        en: "Evaluated with Silhouette, Davies-Bouldin, and Calinski-Harabasz, and visualized with PCA and a dendrogram.",
        id: "Dievaluasi dengan Silhouette, Davies-Bouldin, dan Calinski-Harabasz, serta divisualisasikan dengan PCA dan dendrogram.",
      },
    ],
    results: [
      {
        en: "K-Means performed best overall (Silhouette 0.1775, Calinski-Harabasz 10,024.46); K-Medoids had the lowest Davies-Bouldin Index (1.726).",
        id: "K-Means terbaik secara keseluruhan (Silhouette 0,1775, Calinski-Harabasz 10.024,46); K-Medoids memiliki Davies-Bouldin Index terendah (1,726).",
      },
      {
        en: "The cluster with the most “very uncomfortable” records had 35.6% Label 1 (versus 17.3% and 12.4% elsewhere), while the third cluster had the most “very comfortable” records (45.9% Label 5).",
        id: "Klaster dengan data “sangat tidak nyaman” terbanyak memiliki 35,6% Label 1 (dibandingkan 17,3% dan 12,4% di klaster lain), sedangkan klaster ketiga memiliki data “sangat nyaman” terbanyak (45,9% Label 5).",
      },
      {
        en: "Stated limitations: association is not causation, only 40 participants in one city, low Silhouette values, and a sampled comparison.",
        id: "Keterbatasan yang dinyatakan: asosiasi bukan kausalitas, hanya 40 partisipan di satu kota, nilai Silhouette rendah, dan perbandingan berbasis sampel.",
      },
    ],
    lessons: [
      {
        en: "Clustering results should be judged with several metrics and by interpretation, not by one score. Low Silhouette values (0.15–0.18) show that clusters overlap.",
        id: "Hasil clustering harus dinilai dengan beberapa metrik dan interpretasi, bukan satu skor saja. Nilai Silhouette yang rendah (0,15–0,18) menunjukkan klaster saling tumpang tindih.",
      },
      {
        en: "Distance-based algorithms depend on feature scaling, and algorithms needing a full distance matrix grow in memory quickly—sampling is a trade-off that must be reported.",
        id: "Algoritma berbasis jarak bergantung pada penskalaan fitur, dan algoritma yang memerlukan matriks jarak penuh cepat memakan memori—sampling adalah kompromi yang harus dilaporkan.",
      },
      {
        en: "Writing the paper taught me to explain technical choices clearly (why Min-Max, why k = 3).",
        id: "Menulis makalah melatih saya menjelaskan pilihan teknis secara jelas (mengapa Min-Max, mengapa k = 3).",
      },
    ],
    nextSteps: [
      { en: "DBSCAN", id: "DBSCAN" },
      { en: "Local Indonesian data", id: "Data lokal Indonesia" },
      {
        en: "Predictive model using cluster labels",
        id: "Model prediktif menggunakan label klaster",
      },
    ],
    links: [
      {
        label: { en: "Dataset", id: "Dataset" },
        href: "https://data.mendeley.com/datasets/mbwxy48223/1",
      },
      // TODO(nicholas): add GitHub repo link for the notebook.
    ],
    cover: {
      src: "/images/projects/ml-clustering-paper/pca.jpeg",
      alt: {
        en: "PCA plot of the three clusters",
        id: "Plot PCA dari tiga klaster",
      },
    },
    gallery: [
      {
        src: "/images/projects/ml-clustering-paper/pca.jpeg",
        alt: { en: "Clusters of the three algorithms in 2D (PCA)", id: "Klaster tiga algoritma dalam 2D (PCA)" },
        caption: { en: "Clusters of the three algorithms in 2D (PCA)", id: "Klaster tiga algoritma dalam 2D (PCA)" },
      },
      {
        src: "/images/projects/ml-clustering-paper/dendrogram.jpeg",
        alt: { en: "Dendrogram of Agglomerative Clustering (500 samples)", id: "Dendrogram Agglomerative Clustering (500 sampel)" },
        caption: { en: "Dendrogram of Agglomerative Clustering (500 samples)", id: "Dendrogram Agglomerative Clustering (500 sampel)" },
      },
      {
        src: "/images/projects/ml-clustering-paper/label-share.jpeg",
        alt: { en: "Comfort labels inside each K-Means cluster", id: "Label kenyamanan di dalam setiap klaster K-Means" },
        caption: { en: "Comfort labels inside each K-Means cluster", id: "Label kenyamanan di dalam setiap klaster K-Means" },
      },
      {
        src: "/images/projects/ml-clustering-paper/comparison-table.png",
        alt: { en: "Comparison of the three clustering algorithms", id: "Perbandingan tiga algoritma clustering" },
        caption: { en: "Comparison of the three algorithms", id: "Perbandingan tiga algoritma" },
      },
    ],
    featured: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
