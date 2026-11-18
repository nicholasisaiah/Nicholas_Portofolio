2.1 Product overview
Product: a personal portfolio website for Nicholas Isaiah.
One-line pitch: a clean, fast, bilingual portfolio that shows real shipped work, with calm and purposeful motion.
Primary goal: help recruiters understand within 30 seconds who Nicholas is, what he has built, and how to contact him.
Audience: HR, recruiters, and hiring managers for internships in IT Support, Web/Mobile Development, and Machine Learning/Data.
Success metrics:
• A recruiter can find the project list, the CV download, and the contact email without scrolling more than two screens.
• Lighthouse mobile score of 90 or higher in Performance, Accessibility, Best Practices, and SEO.
• Largest Contentful Paint under 2.5 s on a mid-range phone.
• Works fully in English and Indonesian.
2.2 Positioning
• Headline idea: Builds web and mobile products, digs into data, and explains tech clearly.
• Three pillars, shown as tags: Web & Mobile, IT Support & Systems, Machine Learning & Data.
• Tone: confident, plain, honest. Short sentences. No buzzwords, no exaggeration. Be transparent about AI assistance and group work where relevant.
2.3 Design direction
Keywords: simple, clean, editorial, calm, lots of whitespace, one signature accent color.
Signature color: Cobalt (a clean, confident blue) used sparingly for links, key buttons, active states, and small highlights. Everything else is ink black, paper white, and soft grays. Alternatives if Nicholas prefers another feel: Emerald #0E9F6E or Vermilion #FF4D2E (change only the --accent tokens).
Color tokens (put in app/globals.css):
:root {
  --bg: #F7F6F2;        /* paper */
  --surface: #FFFFFF;
  --ink: #111111;
  --muted: #6B6B66;
  --line: #E4E2DA;
  --accent: #2B4EFF;    /* cobalt */
  --accent-ink: #FFFFFF;
}
[data-theme="dark"] {
  --bg: #0B0B0C;
  --surface: #141416;
  --ink: #F4F4F1;
  --muted: #9A9A94;
  --line: #262629;
  --accent: #7C97FF;
  --accent-ink: #0B0B0C;
}
Light mode is the default. Provide a light/dark toggle that follows the system setting on first visit and remembers the choice.
Typography: Geist for headings and body, Geist Mono for small labels (tags, dates, metrics). Scale: hero 56 to 88 px (fluid with clamp), section titles 32 to 44 px, body 17 to 18 px, labels 12 to 13 px uppercase with letter-spacing 0.06em. Headings use tight tracking (-0.02em).
Layout: max content width 1120 px, 12-column grid, 8 px spacing scale, generous vertical rhythm (96 to 160 px between sections on desktop, 64 to 96 px on mobile). Cards use 16 px radius and 1 px --line borders, almost no shadows.
Components: navbar (logo mark, section links, language toggle, theme toggle), pill tags, project card, metric counter, timeline item, certificate card, button (primary solid accent, secondary outline), footer.
Logo mark: a simple wordmark "Nicholas Isaiah" or the initials "NI" in Geist, with a small accent dot.
Do not: use heavy gradients, glassmorphism everywhere, 3D scenes, stock illustrations, carousels that hide content, or more than one accent color.
2.4 Motion spec (important)
Motion must feel smooth and purposeful, not decorative. Use the motion library for component animation and Lenis for smooth scrolling.
Motion tokens:
export const ease = [0.22, 1, 0.36, 1];           // soft ease-out
export const dur = { fast: 0.25, base: 0.6, slow: 0.9 };
export const stagger = 0.08;
Effects to implement:
1.  Hero intro: headline reveals line by line (each line masked, sliding up 100% to 0, dur.slow, stagger 0.08). The accent word gets an animated underline that draws left to right after the reveal. Sub-text and buttons fade up after the headline.
2.  Scroll reveal: sections and cards fade in and move up 24 px (dur.base, ease), once, when 20% visible. Lists stagger their items.
3.  Navbar: hides when scrolling down and returns when scrolling up. An active-section pill slides between links using a shared layoutId.
4.  Smooth scroll: Lenis with moderate smoothing; anchor links scroll smoothly to sections.
5.  Project cards: on hover the image scales to 1.03, the arrow icon moves diagonally, and a 1 px accent line draws along the bottom border. On desktop a small "View" label follows the cursor over the card. On touch devices use a press (scale 0.98) feedback only.
6.  Metric counters: numbers count up once when visible (about 1.2 s, ease-out).
7.  Skills marquee: a slow, infinite horizontal marquee of tool names. Pause on hover.
8.  Experience timeline: the vertical line fills according to scroll progress (use useScroll and scaleY), and each entry fades in as the line reaches it.
9.  Buttons: subtle magnetic hover on the primary CTA (max 6 px displacement, desktop only).
10.  Page transitions: between the home page and a project page, a short fade and 16 px slide (dur.fast).
11.  Theme toggle: smooth color transition (200 ms) on background-color and color.
Reduced motion: when prefers-reduced-motion: reduce, disable Lenis, the marquee, magnetic effect, cursor follower, counters (show final value), and parallax; keep only simple opacity fades of 150 ms.
Performance: animate only transform and opacity; no layout-thrashing; no animation on elements outside the viewport.
2.5 Information architecture and pages
Routes (with locale segment [lang], values en and id, default en, a language toggle in the navbar, and hreflang tags):
• /[lang] home (single page with anchored sections)
• /[lang]/projects/[slug] project detail
• /[lang]/not-found friendly 404
Home sections (in order):
1.  Hero: headline, one-line intro, status pill "Open to internships", buttons "View projects" and "Download CV". Optional portrait (round or soft-rounded square) if public/images/profile.jpg exists; otherwise show only text. Small scroll hint.
2.  About: 3 to 4 short sentences, plus a compact info row: location (Jakarta), education, GPA, languages. Three pillar tags.
3.  Highlights: 4 metric counters (see content).
4.  Selected projects: 3 large cards (Vienna Stationery, Web Attendance System, ML Clustering Paper). Each card shows the cover image, title, one-line summary, role tag (Group or Individual), and 3 to 4 tech tags. Link to the detail page.
5.  Skills: grouped list (Web & Mobile, Data & ML, Systems & DevOps basics, Collaboration) with a marquee of tool names above it.
6.  Experience: timeline with two groups, Work (campus marketing, event sales) and Organizations (Radio UNTAR, MC, BEM FTI, OSIS). Each entry has role, organization, dates, and 1 to 2 lines.
7.  Certificates: 4 cards with issuer, date, one-line description, and a verify link when available.
8.  Resume: download buttons for CV (EN), CV (ID), and CV (ML, EN).
9.  Contact: big headline, email button (mailto), GitHub link, and a "copy email" button with a toast. No phone number.
10.  Footer: name, year, back-to-top link, language and theme toggles.
Project detail page: hero (title, summary, role, period, tech tags, links), a short "Context and goal" paragraph, "What I built" list, "Results" list with numbers, "What I learned" list, screenshot gallery (lazy-loaded, click to enlarge with keyboard-accessible lightbox), and "Next project" link.
2.6 Content (source of truth, do not invent anything else)
Owner: Nicholas Isaiah. Location: Jakarta, Indonesia. Email: contact.nicholasisaiah@gmail.com. GitHub: https://github.com/nicholasisaiah. LinkedIn: none for now (hide the link). Do not show the phone number.
Education: Universitas Tarumanagara, Bachelor of Informatics Engineering, 2024 to present, Semester 5, GPA 3.67 (through Semester 4). SMA Fons Vitae 1, Science track (MIPA), graduated 2024.
Hero copy (EN): "Hi, I’m Nicholas. I build web and mobile products, dig into data, and explain tech clearly." Sub: "Informatics Engineering student at Universitas Tarumanagara, based in Jakarta." Hero copy (ID): "Halo, saya Nicholas. Saya membangun produk web dan mobile, menggali data, dan menjelaskan teknologi dengan jelas." Sub: "Mahasiswa Teknik Informatika Universitas Tarumanagara, berdomisili di Jakarta."
Highlight metrics: 2 shipped full-stack systems; 42,436 sensor records analyzed in a machine learning paper; 3 years in a row at Jakarta Fair (2024, 2025, 2026); GPA 3.67.
Projects:
1.  Vienna Stationery Website (vienna-stationery). Group project for a Digital Marketing course, September 2026 to present (in progress). Role: designed and built the entire website, using AI as a development aid; a teammate handled social media and the written paper. Summary: bilingual (Indonesian and English) full-stack shop and journal for an aesthetic stationery brand. Facts: 70+ products with variants and Buy-on-Shopee links; journal with 23 articles, archive, and tag filters; likes and comments backed by Supabase with Row Level Security; newsletter sign-up through an API route; own translation files with a language switch remembered by the browser; auto-deploy from GitHub to Vercel; custom domain; visitor analytics; SEO set-up (sitemap, robots, structured data, link previews). Current goal: attract visitors and rank on the first page of Google. Tech: Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Vercel. Links: https://viennastationery.my.id and https://github.com/nicholasisaiah/viennastationery-webs. Lessons: a website is design and wording as much as code; using AI speeds up work but direction, review, and testing stay with the builder; SEO compounds slowly. Screenshots: home, shop, journal, article with video, mobile views.
2.  Web Attendance Management System (attendance-system). Group project (5 members), Capstone, Universitas Tarumanagara, April to June 2026 (8 weeks). Role: development team member (TODO(nicholas): replace with the exact part you built). Summary: a web admin portal and an Android app that turn raw fingerprint-machine logs (CSV) into attendance records that admins and students follow in real time (case study: SMK Asisi). Facts: admin portal with weekly chart, student, class, and schedule management, announcements, CSV import, daily Present/Late/Absent recap, dark mode, sorting; Android app with attendance history and percentage, schedule, real-time announcements, profile, change password; Row Level Security separates admin and student access; real-time sync verified with simulated data for 86 students, no data loss; all three supervisor recommendations implemented. Tech: Next.js, Flutter, Supabase, PostgreSQL, Vercel, Figma, GitHub. Link: https://github.com/nicholasisaiah/Aplikasi_Attendance. The live demo is offline: show a note "Live demo is offline; screenshots below." Lessons: test security rules from the user’s point of view; design the database early; coordinate to avoid merge conflicts. Next steps: iOS version, push notifications, automatic fingerprint-machine integration, automated testing.
3.  Urban Air Quality and Noise Clustering (ml-clustering-paper). Individual project, Machine Learning course, 2026. Summary: unsupervised learning study that clusters 42,436 sensor records (air quality, noise, body signals from 40 people in Nottingham, UK) and compares the clusters with self-reported comfort. Facts: K-Means (full data), K-Medoids (implemented from scratch with Voronoi iteration) and Agglomerative Clustering (Ward); the last two on an 8,000-row random sample; k = 3 chosen with Elbow and Silhouette; metrics Silhouette, Davies-Bouldin, Calinski-Harabasz; K-Means best overall (Silhouette 0.1775, Calinski-Harabasz 10,024.46); the cluster with the most "very uncomfortable" records had 35.6% Label 1 versus 17.3% and 12.4% elsewhere; stated limitations (association not causation, 40 participants, low Silhouette values, sampled comparison). Tech: Python, pandas, NumPy, scikit-learn, SciPy, Matplotlib, Seaborn. Dataset: https://data.mendeley.com/datasets/mbwxy48223/1. Code link: TODO(nicholas): add GitHub repo link for the notebook. Figures available: PCA clusters, dendrogram, label-share chart, comparison table.
Experience (Work):
• Marketing, Universitas Tarumanagara (campus presentations), 2026: presented the university and its programs to students at schools and events in many cities, including Padang, Jakarta, and Balikpapan (Edufair Career Day).
• Sales Associate (SPB), major events, 2024 to 2026: Jakarta Fair 2024, 2025, and 2026 (League World by Berca Sportsindo, Milklife by Activate Asia, Bogasari); Krista Interfood 2026 (Bogasari); Hypermart x Beauty Inside Out 2026 at Lippo Mall Nusantara (CAVE); JRF 2026 (Hydroplus); Big Bang Festival 2025 (Le Minerale by Mayora). Trusted to return to Jakarta Fair three years in a row with different brands.
Experience (Organizations):
• Radio Universitas Tarumanagara (Radio UNTAR), October 2025 to present: Radio Announcer, Active Crew Batch 46, Member of Public Relations (negotiation with external parties, Memoranda of Understanding).
• Master of Ceremony, New Student Admissions (PMB) 2025 and Radio Announcing Competition (RAC) 2025 to 2026.
• BEM Faculty of Information Technology (BEM FTI), October 2024 to June 2025: Junior Member, Academic Department.
• OSIS SMA Fons Vitae 1, March to September 2023: Secretary of the Core OSIS; Promotion and Registration Section, FONSVINACENT-64.
Skills:
• Web & Mobile: Next.js, React, TypeScript, Tailwind CSS, Flutter (Dart), JavaScript, REST API.
• Data & ML: Python, pandas, NumPy, scikit-learn, SciPy, Matplotlib, Seaborn, SQL, PCA, clustering, model evaluation.
• Systems & DevOps basics: Supabase, PostgreSQL, Row Level Security, Git, GitHub, Vercel, Linux administration basics, domain and DNS set-up, manual integration testing.
• Collaboration: presentation, public speaking, negotiation, customer service, teamwork, time management.
Certificates:
• Red Hat System Administration I (RH124), Red Hat, 15 November 2025, 40-hour course (certificate of attendance). Verify: https://www.credly.com/badges/aaedab89-f7a6-4bb5-8864-1bfd81c985eb
• Data Science Fundamentals (Belajar Dasar Data Science), Dicoding, 31 January 2025, passed final exam, 11 hours. Verify: https://www.dicoding.com/certificates/6RPNR6JL8X2M
• Tech Talk 4.0: The Future of AI in Web Development, GDSC Widyatama University, 10 May 2024, participant.
• Introduction to Capital Market Investment Seminar, Universitas Tarumanagara with Stockbit and Bibit.id, 16 May 2025, participant.
Resume files: /public/resume/NicholasIsaiah_CV_EN.pdf, /public/resume/NicholasIsaiah_CV_ID.pdf, /public/resume/NicholasIsaiah_CV_ML_EN.pdf.
2.7 Technical architecture
• Next.js App Router with a [lang] segment; static generation for all pages (generateStaticParams).
• Folder structure: app/[lang]/, components/ (ui, sections, motion), content/ (profile.ts, projects.ts, experience.ts, certificates.ts, ui.ts), lib/ (motion tokens, i18n helper), public/ (images, resume, og).
• Content types are strict TypeScript interfaces; every translatable field is { en: string; id: string }.
• Language: locale from the URL; toggle navigates between /en/... and /id/.... Missing translation falls back to English and logs a warning in development.
• Theme: data-theme attribute on <html>, set before first paint to avoid flash.
• Contact: mailto: link and copy-to-clipboard only (no form, no backend) in the first version.
• Analytics: Vercel Analytics (optional, can be added in Phase 4).
• Images: next/image, WebP or AVIF, explicit width and height, descriptive alt text from content files.
2.8 SEO, accessibility, and performance
• Per-page metadata and Open Graph image, sitemap.ts, robots.ts, canonical and hreflang, JSON-LD Person schema on the home page.
• Page titles: "Nicholas Isaiah | Web, Systems & ML Portfolio" (EN) and the equivalent in ID.
• WCAG AA contrast in both themes (verify the accent against both backgrounds), focus-visible outline in accent color, 44 px minimum touch targets, logical heading order, lightbox with focus trap and Escape to close.
• Performance budgets: JS under 200 KB gzipped on the home page, no layout shift (CLS under 0.05), fonts with display: swap.
2.9 Phases and acceptance criteria
Phase 0: Setup. Create the Next.js project, Tailwind v4, fonts, tokens, [lang] routing, content types, layout shell (navbar, footer), theme and language toggles. Done when: the empty shell renders in both languages and both themes, build and lint pass.
Phase 1: Static content. Build all home sections from the content files with no motion. Done when: every section matches section 2.5, copy comes only from /content, and the page is fully responsive at 375, 768, and 1280 px.
Phase 2: Motion. Add all effects from section 2.4 plus reduced-motion handling. Done when: every effect works at 60 fps in the browser, reduced motion disables the listed effects, and no layout shift appears.
Phase 3: Project pages. Build the detail template, the gallery with lightbox, and the three projects with real screenshots. Done when: each project page matches section 2.5 and all links work.
Phase 4: SEO, performance, deploy. Metadata, sitemap, robots, JSON-LD, Open Graph image, analytics, Lighthouse fixes, deploy to Vercel. Done when: Lighthouse mobile is 90 or higher in all categories.
Phase 5: QA. Cross-browser check (Chrome, Safari, Firefox), keyboard-only walkthrough, copy review in both languages, broken-link check, final content review by Nicholas. Done when: the checklist is complete and no TODO markers remain.
2.10 Out of scope for version 1
Blog or CMS, contact form with a backend, login or admin area, 3D scenes, audio, comments, chatbot. These can be added later.
2.11 Risks and guidelines
• Do not exaggerate. Mark group work as group work and state AI assistance where it applies.
• Do not publish private data (phone number) or photos of students.
• If a screenshot shows personal data, blur it before publishing.
• Keep the site fast; motion must never block reading or navigation.
2.12 Asset checklist and open questions
[ ] Professional portrait (public/images/profile.jpg), plain background, optional.
[ ] Screenshots: Vienna (home, shop, journal, article, mobile), Attendance (mobile screens, admin dashboard, student data), ML paper (PCA figure, dendrogram, label chart, comparison table).
[ ] Open Graph image (1200 by 630).
[ ] CV PDFs in three versions.
[ ] GitHub link for the ML notebook, and the exact Capstone role.
[ ] Decide the final accent color (default Cobalt).
[ ] Optional custom domain.