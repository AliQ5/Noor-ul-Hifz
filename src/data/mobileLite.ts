export interface MobileFeature {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const MOBILE_LITE_FEATURES: MobileFeature[] = [
  {
    id: 'bulk-import',
    number: '01',
    title: 'Bulk Excel Student Import',
    subtitle: '.xlsx · .xls · .xlsm · .csv',
    description:
      'Import ID, Name, and Batch / Class / Timings directly from your existing spreadsheets with smart auto-column mapping across English, Urdu, Arabic, and Chinese.',
    highlights: [
      'Interactive worksheet & header-row picker',
      'Live row preview + default batch fallback',
      '1-tap Sample .xlsx template generator',
    ],
  },
  {
    id: 'one-tap-attendance',
    number: '02',
    title: '1-Tap Daily Attendance',
    subtitle: 'Exception-first speed',
    description:
      'All students default to Present (P) automatically. Just tap Late (L) or Absent (A) for exceptions, tap again to reset, and hit Save to commit in one SQLite transaction.',
    highlights: [
      'All Present quick reset & live P/L/A counters',
      'Batch filter pills & instant ID/Name search',
      'Today, Yesterday & native calendar picker',
    ],
  },
  {
    id: 'instant-pdf',
    number: '03',
    title: 'Instant Branded PDF Export',
    subtitle: 'WhatsApp & Email Ready',
    description:
      'Generate academy-branded PDF reports for Daily Attendance, Bulk Summary, and Individual Student histories with full RTL/LTR support and share directly via WhatsApp or email.',
    highlights: [
      'Editable Institute Name & Subtitle headers',
      'Clean print-ready tables & summary KPIs',
      'Instant system share sheet (expo-sharing)',
    ],
  },
  {
    id: 'custom-reports',
    number: '04',
    title: 'Bulk & Individual Date-Range Reports',
    subtitle: 'Presets + Custom From–To',
    description:
      'Filter attendance by Today, Yesterday, 7 Days, This Month, or any Custom From–To range across a whole batch or inspect any individual student’s chronological daily log.',
    highlights: [
      'Filter by All, Has Absent, Has Late, or 100% Present',
      'Tap any student to open day-by-day history',
      'Attendance rate % calculated automatically',
    ],
  },
  {
    id: 'zero-lag',
    number: '05',
    title: 'Buttery-Smooth Bottom Navigator',
    subtitle: 'React Native · FlashList · SQLite WAL',
    description:
      'Engineered with React Native (Expo SDK 58), Shopify FlashList, React.memo rows, haptic feedback, and offline SQLite WAL transactions for zero-lag scrolling even on large rosters.',
    highlights: [
      '4-tab bottom bar: Attendance, Reports, Students, Settings',
      '100% offline — works anywhere without internet',
      'Light & Dark mode + 5 accent color presets',
    ],
  },
  {
    id: 'rtl-ltr-cross',
    number: '06',
    title: '4 Languages (RTL/LTR) & Cross-Platform',
    subtitle: 'Android 7.0+ APK · iOS Ready',
    description:
      'Switch live between English (LTR), اردو Urdu (RTL), العربية Arabic (RTL), and 简体中文 Chinese Simplified (LTR). Built for Android & iOS with Android APK v1.0.0 ready to install.',
    highlights: [
      'Instant UI & PDF layout RTL/LTR adaptation',
      'Built-in Load Demo Students (18) for instant testing',
      'Direct Android APK download (v1.0.0)',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    aspect: 'Primary Device & Purpose',
    desktop: 'Windows 10/11 PC (V5.0.0) — Full Academy Administration, Analytics & WhatsApp Dispatch',
    mobile: 'Android & iOS — Pocket Daily Attendance & On-the-Go Reporting',
  },
  {
    aspect: 'WhatsApp Parent Messaging',
    desktop: 'Built-in Headless Baileys QR Engine + Category Message Templates + Save & Send Queue',
    mobile: 'Instant Branded PDF Share to WhatsApp / Email',
  },
  {
    aspect: 'Core Tracking Scope',
    desktop: '6 Categories (Absent, Late, Sabaq, Sabaqi, Manzil, Leave) + Composite Scoring',
    mobile: 'Fast 3-State Attendance (Present default, 1-Tap Late & Absent)',
  },
  {
    aspect: 'Student & Contact Import',
    desktop: 'Bulk .xlsx/.xlsm Roster Mapper + CSV/Excel Parent Contacts Importer (Father Name & Phone)',
    mobile: 'Smart Excel/CSV Importer (ID, Name, Batch/Class/Timings) + Sample Generator',
  },
  {
    aspect: 'Reporting & Exports',
    desktop: 'OpenPyXL Excel Charts (=SUM formulas), Excel Copy Matrix & ReportLab PDFs',
    mobile: 'Instant Branded Daily, Bulk & Individual PDF Exports + WhatsApp Share',
  },
  {
    aspect: 'Date Filtration',
    desktop: 'All-Time, Today, Yesterday, Date, Custom Range, Week, Month, Year',
    mobile: 'Today, Yesterday, 7 Days, This Month & Custom From–To Date Range',
  },
  {
    aspect: 'Database & Offline Mode',
    desktop: '100% Offline Local SQLite (%LOCALAPPDATA%) with Snapshot Backups',
    mobile: '100% Offline expo-sqlite (WAL Mode) + FlashList Zero-Lag Rendering',
  },
  {
    aspect: 'Languages & Themes',
    desktop: 'EN, AR (RTL), UR (RTL), ZH · Light/Dark + 8 Accents + Guide Book',
    mobile: 'EN, UR (RTL), AR (RTL), ZH · Light/Dark + 5 Accents + Demo Mode',
  },
];

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download APK',
    detail: 'Tap "Download Noor-Ul-Hifz Lite v1.0.0 (Android APK)" to fetch Noor-Ul-Hifz-Lite-v1.0.0.apk directly from GitHub Releases.',
  },
  {
    step: '02',
    title: 'Allow Install Unknown Apps',
    detail: 'Open the downloaded APK on your Android 7.0+ phone and allow installation from your browser or file manager when prompted.',
  },
  {
    step: '03',
    title: 'Open & Import Excel or Demo',
    detail: 'Launch Noor-Ul-Hifz Lite, import your student roster from .xlsx/.csv, or tap "Load Sample Demo Students (18)" in Settings to start immediately.',
  },
];
