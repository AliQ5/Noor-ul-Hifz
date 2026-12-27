import { BookOpen, Database, FileSpreadsheet, Globe, Layers, Users } from 'lucide-react';
import { Reveal } from './Reveal';

const DESKTOP_FEATURES = [
  {
    num: '01',
    icon: Globe,
    title: 'Modern React 19 SPA & Multi-Language i18n',
    description:
      'Powered by React 19, Vite, and Tailwind CSS v4 inside Microsoft Edge WebView2. Switch live between English, العربية Arabic (RTL), اردو Urdu (RTL), and 简体中文 Chinese Simplified from the header or Settings—persisted cleanly in SQLite.',
    note: 'New in V4.3 Final',
    span: 'lg:col-span-2',
    variant: 'featured',
  },
  {
    num: '02',
    icon: Users,
    title: 'Batch Filters, Custom Order & Excel Matrix',
    description:
      'Filter Class Rosters & Comparative Analytics by All-Time, Today, Yesterday, Specific Date, Custom Range (From–To), Week, Month, or Year. Drag-and-drop custom student order and 1-click copy values, tables, or full Excel matrices.',
    note: 'Upgraded in V4.2.4 – V4.3',
    span: '',
    variant: 'standard',
  },
  {
    num: '03',
    icon: FileSpreadsheet,
    title: 'Dynamic Excel Charts & Branded PDF Reports',
    description:
      'Generate spreadsheets with native OpenPyXL Bar & Pie charts, live =SUM(...) formulas, and executive KPI cards—or export high-resolution ReportLab PDFs with your uploaded institute logo, Arabic subtitle, and verification signature blocks.',
    note: 'V4.2.3 Engine · V4.3 Final',
    span: '',
    variant: 'standard',
  },
  {
    num: '04',
    icon: Layers,
    title: 'Multi-Student Category Collection & ID Copy',
    description:
      'Gather all students flagged for Absent, Takheer, Sabaq, Sabaqi, or Manzil across any date or range. Copy comma-separated IDs (e.g. 102, 105, 108) in 1 click for SMS/WhatsApp, or export category rosters to Excel and PDF.',
    note: 'Category Collector',
    span: '',
    variant: 'standard',
  },
  {
    num: '05',
    icon: BookOpen,
    title: 'Interactive Guide Book, Themes & Branding',
    description:
      'Searchable step-by-step User Guide Book built directly into Settings, alongside Dark/Light mode switching, 8 curated Islamic accent palettes + custom hex dropper, and custom institute title & logo branding.',
    note: 'New Guide Book in V4.3',
    span: '',
    variant: 'standard',
  },
  {
    num: '06',
    icon: Database,
    title: '100% Offline SQLite & Bulk Roster Column Mapping',
    description:
      'Stores records securely on your machine at %LOCALAPPDATA%\\Noor-ul-Hifz\\student_logs.db. Import entire student rosters from any .xlsx / .xlsm file with interactive column mapping (ID, Name, Batch, Age), live preview, and instant local backups.',
    note: '100% Private · Zero Cloud Lock-in · No Subscription',
    span: 'lg:col-span-3',
    variant: 'wide',
  },
];

export function DesktopFeatures() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              Everything you need · Desktop V4.3
            </span>
            <h2 className="font-display text-[clamp(38px,5.6vw,84px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
              Simple on the surface.
              <br />
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                Powerful
              </em>{' '}
              underneath.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DESKTOP_FEATURES.map((item, idx) => {
            const Icon = item.icon;
            const isWide = item.variant === 'wide';
            const isFeatured = item.variant === 'featured';

            return (
              <Reveal key={item.num} delayMs={idx * 45} className={item.span}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                    isFeatured
                      ? 'border-teal-600/30 bg-stone-900 text-white dark:bg-[#0d1527]'
                      : 'border-stone-200/90 bg-white text-stone-900 dark:border-white/10 dark:bg-[#101828] dark:text-white'
                  } ${isWide ? 'lg:flex-row lg:items-end lg:gap-10' : 'min-h-[320px]'}`}
                >
                  <div className={isWide ? 'max-w-2xl' : undefined}>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-sm font-semibold ${
                          isFeatured ? 'text-white/55' : 'text-stone-400 dark:text-white/50'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`grid h-14 w-14 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-105 ${
                          isFeatured
                            ? 'bg-teal-500/20 text-teal-300'
                            : 'bg-teal-500/10 text-teal-700 dark:bg-white/10 dark:text-teal-300'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-[15px] leading-relaxed ${
                        isFeatured ? 'text-slate-300' : 'text-stone-600 dark:text-slate-300'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className={isWide ? 'mt-6 shrink-0 lg:mt-0' : 'mt-6'}>
                    <span
                      className={`inline-block rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        isFeatured
                          ? 'bg-teal-600 text-white'
                          : 'bg-stone-100 text-stone-700 dark:bg-white/10 dark:text-slate-200'
                      }`}
                    >
                      {item.note}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
