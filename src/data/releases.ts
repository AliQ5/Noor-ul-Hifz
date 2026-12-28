export const LINKS = {
  githubRepo: 'https://github.com/AliQ5/Noor-ul-Hifz_App',
  githubIssues: 'https://github.com/AliQ5/Noor-ul-Hifz_App/issues',
  website: 'https://noorulhifz.netlify.app/',
  email: 'mailto:aliaqureshi75@gmail.com',
  emailRaw: 'aliaqureshi75@gmail.com',
  desktopV50Zip:
    'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_5.0.0/Noor-ul-Hifz-Setup-5.0.0.zip',
  desktopV50Exe:
    'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_5.0.0/Noor-ul-Hifz-Setup-5.0.0.exe',
  desktopV43Zip:
    'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.3/Noor-ul-Hifz-Setup-4.3.zip',
  mobileLiteApk:
    'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/vl_1.0.0/Noor-Ul-Hifz-Lite-v1.0.0.apk',
};

export interface DesktopTourScreen {
  label: string;
  img: string;
}

export interface DesktopTourTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  points: { title: string; detail: string }[];
  screens: DesktopTourScreen[];
}

export const DESKTOP_TOUR_TABS: DesktopTourTab[] = [
  {
    id: 'dashboard',
    label: 'Dashboard & Quick Actions',
    badge: 'V5.0.0 · Obsidian Studio',
    title: 'Obsidian Bento Dashboard & Quick Dispatch',
    description:
      'Redesigned in V5.0.0 with a monochrome obsidian bento layout, quick workspace actions (Import Daily Report, Send Parent Messages, Message Templates, Parent Contacts), live WhatsApp connection indicator in the header, and SQLite WAL performance.',
    screens: [{ label: 'V5.0.0 Dashboard', img: '/assets/screenshots/v50-dashboard.jpg' }],
    points: [
      {
        title: 'Header Link WhatsApp & Language Switcher',
        detail:
          'Instant WhatsApp connection pill alongside live English, Arabic (RTL), Urdu (RTL), Simplified Chinese, Light/Dark mode, and Help & Support.',
      },
      {
        title: 'Quick Workspace Actions',
        detail:
          'One-click shortcuts to Import Daily Report, Send Parent Messages, Message Templates, and Parent Contacts CSV/Excel.',
      },
      {
        title: 'KPI Metric Cards & Contact Coverage',
        detail:
          'Live counters for Registered Students, WhatsApp Contact Coverage %, Total Logged Entries, Distinct Dates, and Active Message Templates.',
      },
      {
        title: 'Collapsible Iconsax Sidebar',
        detail:
          'Clean Workspace, Messaging (Daily Entry, Send Messages, Message Templates, WhatsApp Connect), and System navigation.',
      },
    ],
  },
  {
    id: 'batches',
    label: 'Batches, Matrix & Analytics',
    badge: 'V5.0.0 Class Management',
    title: 'Batches, Copy Matrix & Analytics',
    description:
      'Manage study circles with custom student sequence ordering, timeframe filtration (All-Time, Today, Custom Range), one-click Excel Copy Matrix, and comparative batch leaderboards.',
    screens: [
      { label: 'V5.0.0 Rosters & Custom Order', img: '/assets/screenshots/v50-batches-roster.jpg' },
      { label: 'Excel Copy Matrix', img: '/assets/screenshots/v43-excel-matrix.png' },
      { label: 'Comparative Analytics', img: '/assets/screenshots/v43-batch-analytics.png' },
    ],
    points: [
      {
        title: 'Custom Sequence Ordering',
        detail:
          'Drag-and-drop rows or use Up/Down controls to lock your exact batch order across rosters, exports, and copy grids.',
      },
      {
        title: 'Full Roster & Analytics Filtration',
        detail:
          'Filter by Today, Yesterday, Specific Date, Custom Date Range (From–To), Week, Month, Year, or Category.',
      },
      {
        title: 'One-Click Excel Copy-Paste',
        detail:
          'Copy Values Only, Full Table, or use the Excel Copy Matrix to paste tab-separated counts straight into Excel.',
      },
      {
        title: 'Batch Performance Leaderboard',
        detail: 'Ranks batches by composite score with medals and Islamic grade tiers.',
      },
    ],
  },
  {
    id: 'reports',
    label: 'Reports, PDF & Collection',
    badge: 'V5.0.0 Performance & Exports',
    title: 'Student Reports, PDFs & Category Collector',
    description:
      'Evaluate individual students with dynamic Excel charts and branded PDF transcripts, or collect entire rosters of students flagged for any issue across any timeframe.',
    screens: [
      { label: 'V5.0.0 Student Report', img: '/assets/screenshots/v50-student-report.png' },
      { label: 'V5.0.0 Category Collector', img: '/assets/screenshots/v50-category-collection.jpg' },
    ],
    points: [
      {
        title: 'Dynamic Excel (.xlsx) & Official PDF',
        detail:
          'Generate OpenPyXL workbooks with native Bar/Pie charts & =SUM(...) formulas, or branded ReportLab PDFs.',
      },
      {
        title: 'Multi-Student Category Collection',
        detail:
          'Filter students across Absent, Takheer, Sabaq, Sabaqi, Manzil, or Leave for any date or custom duration.',
      },
      {
        title: 'One-Click Student ID Copying',
        detail:
          'Copy all collected IDs comma-separated (102, 105, 108), as a list, or individually for instant messaging.',
      },
      {
        title: 'Composite Scoring & 20-Day Streak',
        detail: 'Visual clearance KPIs, Mumtaz–Maqbool achievement badges, and color-coded daily timelines.',
      },
    ],
  },
  {
    id: 'directory',
    label: 'Students & Parent Contacts',
    badge: 'Master Roster & Contacts',
    title: 'All Students Directory & Parent Contacts',
    description:
      'Centralized directory displaying every student with Father’s Name, WhatsApp Contact No, batch tags, running totals, bulk student import, and CSV/Excel parent contact import.',
    screens: [
      { label: 'V5.0.0 Students Directory', img: '/assets/screenshots/v50-students-directory.jpg' },
      { label: 'Parent Contacts (CSV/Excel)', img: '/assets/screenshots/v50-parent-contacts.jpg' },
    ],
    points: [
      {
        title: 'Parent Contacts Importer (.xlsx / .csv)',
        detail:
          'Download ready-made templates (ID, Name, Fathers name, Contact no) and upload contacts into SQLite with automatic country-code normalization.',
      },
      {
        title: 'Bulk Import Students (.xlsx / .xlsm)',
        detail:
          'Interactive column mapping for Student ID, Name, Batch/Class, and Age with auto-batch creation and live preview.',
      },
      {
        title: 'Running Condition Tallies',
        detail:
          'Instantly inspect lifetime absence, takheer, sabaq, sabaqi, manzil, and leave counts per student.',
      },
      {
        title: 'Export Directory (.xlsx)',
        detail: 'Export the full student directory cleanly to Microsoft Excel anytime.',
      },
    ],
  },
  {
    id: 'ingest',
    label: 'Daily Entry & Save & Send',
    badge: 'V5.0.0 WhatsApp Workflow',
    title: 'Daily Entry, Excel Import & Save & Send',
    description:
      'Log daily attendance manually or import teacher Excel workbooks, then choose Save Only or Save & Send Message to launch the automated WhatsApp dispatch queue.',
    screens: [
      { label: 'V5.0.0 Save & Send Entry', img: '/assets/screenshots/v50-manual-entry.png' },
      { label: 'Excel Sheet Drag & Drop', img: '/assets/screenshots/v43-excel-import.png' },
      { label: 'Excel Column Config', img: '/assets/screenshots/v50-excel-config.png' },
    ],
    points: [
      {
        title: 'Save Only vs. Save & Send Message',
        detail:
          'Save records silently to SQLite or immediately open the Send Messages queue with category-matched parent templates.',
      },
      {
        title: 'Automated Sheet Parsing',
        detail:
          'Ingest teacher workbooks (.xlsx / .xlsm) with automatic ID/name mapping, live parse preview, and date override.',
      },
      {
        title: 'Clean Same-Day Upsert',
        detail: 'Re-importing replaces daily marks cleanly without accumulating duplicate entries.',
      },
      {
        title: 'Configurable Mappings',
        detail: 'Customize worksheet name (یومیہ رپورٹ), date cell (G1), and ID/Name columns in Settings.',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings, Guide Book & Categories',
    badge: 'Languages, Branding & Categories',
    title: 'Settings, Parent Contacts, Guide Book & Categories',
    description:
      'Switch between 4 full UI languages (with automatic RTL/LTR layout), manage parent contacts, explore the searchable Guide Book, configure categories, and customize branding.',
    screens: [
      { label: 'Parent Contacts (V5.0)', img: '/assets/screenshots/v50-parent-contacts.jpg' },
      { label: 'Categories Manager', img: '/assets/screenshots/v50-categories-manager.jpg' },
      { label: 'Guide Book', img: '/assets/screenshots/v50-guide-book.jpg' },
      { label: 'Brand & Identity', img: '/assets/screenshots/v50-brand-identity.jpg' },
      { label: 'Excel Import Config', img: '/assets/screenshots/v50-excel-config.png' },
      { label: 'Arabic (RTL)', img: '/assets/screenshots/v43-settings-arabic-rtl.png' },
      { label: 'Light Mode', img: '/assets/screenshots/v43-settings-light-cobalt.png' },
    ],
    points: [
      {
        title: '4 Full UI Languages',
        detail:
          'English (LTR), العربية Arabic (RTL), اردو Urdu (RTL), and 简体中文 Chinese Simplified (LTR) across all pages.',
      },
      {
        title: 'Categories Manager & Excel Row Ranges',
        detail:
          'Add custom monitored categories or toggle Active/Deactivate on Absent, Takheer, Sabaq, Sabaqi, Manzil, and Leave.',
      },
      {
        title: 'Searchable Guide Book & Branding',
        detail:
          'In-app step-by-step handbook plus custom institute name, logo upload (used in PDFs), and 8 Islamic accent palettes.',
      },
      {
        title: '1-Click SQLite Snapshot Backups',
        detail: 'Keep local backups safe and monitor offline database size directly in the sidebar.',
      },
    ],
  },
];

export interface ReleaseCardItem {
  version: string;
  badge: string;
  tier: 'test' | 'previous' | 'beta' | 'milestone' | 'archive';
  title: string;
  summary: string;
  bullets: string[];
  url: string;
  buttonLabel: string;
  fileTag: string;
}

export const TEST_RELEASES: ReleaseCardItem[] = [
  {
    version: 'Version 4.2.4',
    badge: "Test Release · Basa'ir Ultra",
    tier: 'test',
    title: 'Noor-ul-Hifz V4.2.4 (Test)',
    summary:
      'Feature test build introducing interactive bulk student roster Excel import, custom drag-and-drop sequence ordering in batches, and the one-click Batch Excel Copy Matrix.',
    bullets: [
      'Bulk student roster import (.xlsx / .xlsm) with interactive column mapping (ID, Name, Batch, Age) and auto-batch creation.',
      'Custom student sequence ordering inside batches via drag-and-drop rows or Up/Down buttons with Reset Order control.',
      'One-click Batch Excel Copy Matrix with Student ID, Name, Header Row, blank-zero, and orientation toggles.',
      'Persists custom ordering across Batch Rosters, All Students views, Excel exports, and copy grids.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.4/Noor-ul-Hifz-Setup-4.2.4.zip',
    buttonLabel: 'Download V4.2.4 Test (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.2.4.zip',
  },
  {
    version: 'Version 4.2.3',
    badge: "Test Release · Basa'ir Pro",
    tier: 'test',
    title: 'Noor-ul-Hifz V4.2.3 (Test)',
    summary:
      'Feature test build introducing dynamic OpenPyXL Excel reports with native Bar/Pie charts, official ReportLab PDF transcripts with academy branding, and multi-student category collection.',
    bullets: [
      'Dynamic Excel report generator with native Bar/Pie charts, KPI summary cards, and live =SUM(...) formulas.',
      'Official PDF transcripts powered by ReportLab with uploaded academy logo, Arabic subtitle, and signature verification blocks.',
      'Multi-student category collection across Absent, Takheer, Sabaq, Sabaqi, and Manzil with flexible date filters.',
      '1-click Student ID copying (comma-separated, newline list, or individual) plus category roster Excel/PDF exports.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.3/Noor-ul-Hifz-Setup-4.2.3.zip',
    buttonLabel: 'Download V4.2.3 Test (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.2.3.zip',
  },
];

export const PREVIOUS_RELEASES: ReleaseCardItem[] = [
  {
    version: 'Version 4.3',
    badge: "Previous Production · Basa'ir Final",
    tier: 'previous',
    title: 'Noor-ul-Hifz V4.3',
    summary:
      "Previous Basa'ir Final production release combining custom date-range batch filtration & Excel copy-paste, searchable in-app Guide Book, and 4-language RTL/LTR UI.",
    bullets: [
      'Full Batch Roster & Comparative Analytics timeframe filtration + 1-click Excel Copy-Paste.',
      'Searchable interactive User Guide Book built directly inside Settings.',
      '4 full UI languages: English, Arabic (RTL), Urdu (RTL), and Simplified Chinese.',
      'Dynamic OpenPyXL Excel charts, ReportLab PDFs, and Category Collector.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.3/Noor-ul-Hifz-Setup-4.3.zip',
    buttonLabel: 'Download V4.3 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.3.zip',
  },
  {
    version: 'Version 4.2.2',
    badge: "Previous Production · Basa'ir",
    tier: 'previous',
    title: 'Noor-ul-Hifz V4.2.2',
    summary:
      'First React 19 + Tailwind v4 WebView2 production release featuring class-based Dark/Light mode, 8 curated accent palettes with hex dropper, and a 57-point automated test suite.',
    bullets: [
      'Full React 19 SPA desktop overhaul via Microsoft Edge WebView2.',
      'Instant class-based Dark/Light mode switching and 8 Islamic accent presets.',
      'Study batches, timeframe leaderboards, and 20-day student streak timelines.',
      'Automated 57-point production verification test suite.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.2/Noor-ul-Hifz-Setup-4.2.2.zip',
    buttonLabel: 'Download V4.2.2 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.2.2.zip',
  },
  {
    version: 'Version 4.2.1',
    badge: "Beta · Basa'ir Series",
    tier: 'beta',
    title: 'Noor-ul-Hifz V4.2.1 (Beta)',
    summary:
      'Introduced timeframe progress tracking over time (Day, Week, Month, Year, All-Time), Canvas leaderboard, composite scoring (0–100%) with Islamic grade tiers, and student streak timeline.',
    bullets: [
      'Batch progress tracking across Day, Week, Month, Year, and All-Time.',
      'Canvas leaderboard ranking batches by composite score index.',
      'Islamic grade tiers: Mumtaz ممتاز, Jayyid Jiddan, Jayyid, and Maqbool.',
      'Student streak timeline row with color-coded status badges.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.1/Noor-ul-Hifz-Setup-4.2.1.zip',
    buttonLabel: 'Download V4.2.1 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.2.1.zip',
  },
  {
    version: 'Version 4.2.0',
    badge: 'Beta · Nizam Series',
    tier: 'beta',
    title: 'Noor-ul-Hifz V4.2.0 (Beta)',
    summary:
      'Pioneered the study batches & classes architecture, student batch assignments, side-by-side roster inspection, and the 5-section segmented settings bar.',
    bullets: [
      'Study batches and classes system with schedule descriptions.',
      'Student batch enrollment and bulk assignment capabilities.',
      'Side-by-side roster table with student search and deletion safety.',
      'One-click Excel batch roster export.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2/Noor-ul-Hifz-Setup-4.2.zip',
    buttonLabel: 'Download V4.2.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.2.zip',
  },
  {
    version: 'Version 4.1.0',
    badge: 'Beta · Hawiyyah Series',
    tier: 'beta',
    title: 'Noor-ul-Hifz V4.1.0 (Beta)',
    summary:
      'Introduced institute branding & identity personalization: custom madrasah name, Arabic subtitle (نور الحفظ), 5 preset logo emblems, and custom image upload.',
    bullets: [
      'Custom institute name and Arabic title/subtitle configuration.',
      '5 preset Islamic logo icons: Classic Noon (ن), Holy Qur’an, Masjid, Crescent Moon, and Star.',
      'Custom logo image file upload (.png, .jpg, .ico).',
      'Branded Excel report header exports.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.1/Noor-ul-Hifz-Setup-4.1.zip',
    buttonLabel: 'Download V4.1.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.1.zip',
  },
  {
    version: 'Version 4.0.0',
    badge: 'Milestone · Itqan Series',
    tier: 'milestone',
    title: 'Noor-ul-Hifz V4.0.0',
    summary:
      'High-speed SQLite WAL engine, multi-dimensional record filtering (Date, Day of Week, Week #, Month, Year), dynamic summaries, and initial Dark/Light themes.',
    bullets: [
      'SQLite WAL mode concurrency engine with multi-column indexed caching.',
      'Multi-dimensional record filtering (Date, Day of Week, Week #, Month, Year).',
      'Dynamic filtered tallies and lifetime totals side-by-side.',
      '8 curated accent color palettes and interface font scaling.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4/Noor-ul-Hifz-Setup-4.0.zip',
    buttonLabel: 'Download V4.0.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-4.0.zip',
  },
];

export const ARCHIVED_RELEASES: ReleaseCardItem[] = [
  {
    version: 'Version 3.0',
    badge: "Muraja'ah Series",
    tier: 'archive',
    title: 'Noor-ul-Hifz V3.0',
    summary:
      'Introduced persistent local AppData database storage, manual student entry without Excel, configurable categories, same-day upsert fixes, and 1-click backups.',
    bullets: [
      'Persistent storage in %LOCALAPPDATA%\\Noor-ul-Hifz.',
      'Manual student entry module without requiring Excel.',
      'Clean same-day record replacement / upsert handling.',
      'Configurable custom tracking categories and 1-click backups.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_3/Noor-ul-Hifz-Setup-3.0.zip',
    buttonLabel: 'Download V3.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-3.0.zip',
  },
  {
    version: 'Version 2.0',
    badge: 'Initial Executable',
    tier: 'archive',
    title: 'Noor-ul-Hifz V2.0',
    summary:
      'Introduced standalone Windows executable packaging, fixed-range daily Excel imports, and running student directories.',
    bullets: [
      'Standalone Windows executable packaging (PyInstaller setup).',
      'Fixed-range Excel daily report import from یومیہ رپورٹ.',
      'Dashboard overview with total students and daily absent/late counts.',
      'Collect Reports lookup by student ID with Excel export.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_2/Noor-ul-Hifz-Setup-2.0.zip',
    buttonLabel: 'Download V2.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz-Setup-2.0.zip',
  },
  {
    version: 'Version 1.0',
    badge: 'Initial Prototype',
    tier: 'archive',
    title: 'Noor-ul-Hifz V1.0',
    summary:
      'The original lightweight prototype that pioneered offline student monitoring for Qur’an memorization institutes.',
    bullets: [
      'Initial Python application release with local SQLite storage.',
      'Basic daily Excel workbook parsing.',
      '5 core categories tracking (غیر حاضری، تاخیر، سبق، سبقی، منزل).',
      'Basic student tally calculations and offline workflow.',
    ],
    url: 'https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_1/Noor-ul-Hifz_V1.zip',
    buttonLabel: 'Download V1.0 (ZIP)',
    fileTag: 'Noor-ul-Hifz_V1.zip',
  },
];

export const EVOLUTION_ROWS = [
  {
    version: 'V5.0.0',
    series: 'Obsidian Studio',
    arch: 'React 19 + Tailwind v4 + Headless Baileys WhatsApp Engine + SQLite WAL Pool',
    capabilities:
      'Automated headless WhatsApp parent dispatch via QR pairing, customizable category Message Templates with live variables, CSV/Excel Parent Contacts importer, Save Only vs. Save & Send workflow, monochrome obsidian bento UI, and instant splash loader.',
    status: 'Official Product',
    highlight: true,
  },
  {
    version: 'V4.3',
    series: "Basa'ir Final",
    arch: 'React 19 + Tailwind v4 + Multi-Lang i18n (RTL/LTR) + SQLite',
    capabilities:
      'Batch & Analytics custom date-range filtration + direct Excel copy-paste, searchable in-app Guide Book in Settings, full Multi-Language UI (English, Arabic, Urdu, Simplified Chinese), plus all V4.2.3–V4.2.4 tools.',
    status: 'Previous Production',
  },
  {
    version: 'V4.2.4',
    series: "Basa'ir Ultra",
    arch: 'React 19 + Tailwind v4 + ReportLab + OpenPyXL + Custom Sort',
    capabilities:
      'Bulk student roster Excel import with interactive column mapping (ID, Name, Batch, Age), custom drag-and-drop / arrow ordering inside batches, and Batch Excel Copy Matrix.',
    status: 'Test Release',
  },
  {
    version: 'V4.2.3',
    series: "Basa'ir Pro",
    arch: 'React 19 + Tailwind v4 + ReportLab + OpenPyXL Charts',
    capabilities:
      'Dynamic Excel reports with native Bar/Pie charts & formulas, official PDF report generator with custom logo/branding, multi-student category collection, and 1-click Student ID copying.',
    status: 'Test Release',
  },
  {
    version: 'V4.2.2',
    series: "Basa'ir",
    arch: 'React 19 + Tailwind v4 + WebView2',
    capabilities:
      'Full React SPA overhaul, class-based dark/light mode, 8-swatch accent palette picker + hex dropper, Help & Support web CTA, 57-point test suite.',
    status: 'Previous Production',
  },
  {
    version: 'V4.2.1',
    series: "Basa'ir",
    arch: 'Tkinter + Canvas',
    capabilities:
      'Batch progress over time (Day, Week, Month, Year, All-Time), Canvas leaderboard, composite scoring (0–100%) with Islamic grade tiers, student streak row.',
    status: 'Beta Milestone',
  },
  {
    version: 'V4.2.0',
    series: 'Nizam',
    arch: 'Tkinter Polished',
    capabilities:
      'Study batches/classes system, student batch assignments, 5-section segmented settings bar, side-by-side rosters.',
    status: 'Beta Milestone',
  },
  {
    version: 'V4.1.0',
    series: 'Hawiyyah',
    arch: 'Tkinter Custom',
    capabilities:
      'Custom institute name, Arabic subtitle, preset logo icons, custom image upload.',
    status: 'Beta Milestone',
  },
  {
    version: 'V4.0.0',
    series: 'Itqan',
    arch: 'Tkinter High-Speed',
    capabilities:
      'SQLite WAL mode, multi-faceted filtering (Date, Day, Week, Month, Year, Date Range), bulk Excel export, initial theme toggles.',
    status: 'Milestone',
  },
  {
    version: 'V3.0',
    series: "Muraja'ah",
    arch: 'Tkinter Native',
    capabilities:
      'Dynamic condition categories (Absent, Takheer, Sabaq, Sabaqi, Manzil), manual entry dialog, initial search, %LOCALAPPDATA% storage.',
    status: 'Archived',
  },
  {
    version: 'V2.0',
    series: 'Initial',
    arch: 'Legacy Tkinter',
    capabilities:
      'Basic Excel daily attendance parsing, fixed column structure, local database storage, one-file executable packaging.',
    status: 'Archived',
  },
];
