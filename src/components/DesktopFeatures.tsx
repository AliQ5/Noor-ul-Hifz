import { BookOpen, Contact, Database, FileSpreadsheet, MessageSquare, QrCode } from 'lucide-react';
import { Reveal } from './Reveal';

const DESKTOP_FEATURES = [
  {
    num: '01',
    icon: QrCode,
    title: 'Headless WhatsApp QR Engine & Auto Dispatch',
    description:
      'Link your WhatsApp account in-app via QR code (@whiskeysockets/baileys) with persistent local sessions and a bundled Node.js runtime. Configure anti-spam delays, send test messages, and dispatch parent updates automatically with live delivery logs.',
    note: 'New in V5.0.0',
    span: 'lg:col-span-2',
    variant: 'featured',
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'Category Message Templates & Live Variables',
    description:
      'Create, edit, duplicate, and assign default templates per category (Absent, Takheer, Sabaq, Sabaqi, Manzil, or custom) using live variables like {{student_name}}, {{father_name}}, {{batch}}, {{category}}, and {{date}}.',
    note: 'New in V5.0.0',
    span: '',
    variant: 'standard',
  },
  {
    num: '03',
    icon: Contact,
    title: 'Parent Contacts CSV / Excel Importer & Save & Send',
    description:
      'Download .xlsx or .csv templates (ID, Name, Fathers name, Contact no) and save parent numbers locally in SQLite with automatic country-code normalization. Choose Save Only or Save & Send Message right from Daily Entry.',
    note: 'New in V5.0.0',
    span: '',
    variant: 'standard',
  },
  {
    num: '04',
    icon: FileSpreadsheet,
    title: 'Batch Filters, Excel Copy Matrix & Native Charts',
    description:
      'Filter Class Rosters & Comparative Analytics by custom date ranges, drag-and-drop custom student sequences, copy tab-separated Excel matrices in 1 click, or export OpenPyXL Bar/Pie charts and branded ReportLab PDFs.',
    note: 'Upgraded in V4.3 – V5.0.0',
    span: '',
    variant: 'standard',
  },
  {
    num: '05',
    icon: BookOpen,
    title: 'Obsidian Monochrome UI, 4 Languages & Guide Book',
    description:
      'Frameless native splash loader, collapsible Iconsax sidebar, 4 full UI languages (English, Arabic RTL, Urdu RTL, Simplified Chinese), 8 Islamic accent palettes, Light/Dark mode, and a searchable in-app Guide Book.',
    note: 'Obsidian Studio V5.0.0',
    span: '',
    variant: 'standard',
  },
  {
    num: '06',
    icon: Database,
    title: '100% Offline SQLite WAL Pool & Bulk Roster Mapping',
    description:
      'Stores records securely on your machine at %LOCALAPPDATA%\\Noor-ul-Hifz\\student_logs.db with SQLite WAL connection pooling, TTL caching, and gzip-compressed local API serving. Import entire .xlsx/.xlsm rosters with interactive column mapping.',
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
              Everything you need · Desktop V5.0.0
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
