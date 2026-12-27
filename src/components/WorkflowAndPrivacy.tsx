import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Select',
    desc: 'Choose or drag & drop the daily Excel report on Desktop, or bulk-import students from Excel/CSV on Mobile Lite.',
  },
  {
    num: '02',
    title: 'Review',
    desc: 'Preview student counts and category totals before saving, or tap only Late & Absent exceptions on Mobile.',
  },
  {
    num: '03',
    title: 'Set Date',
    desc: "Use today's date, or pick any previous day for historical records and custom From–To date-range reports.",
  },
  {
    num: '04',
    title: 'Save & Track',
    desc: 'Store locally into SQLite and explore batch rankings, student streaks, Excel charts, and branded PDFs.',
  },
];

export function WorkflowAndPrivacy() {
  return (
    <>
      {/* INTERLUDE (restored from original site) */}
      <section className="border-y border-stone-200/80 bg-[#f3efe6]/50 py-16 sm:py-24 dark:border-white/10 dark:bg-[#090e1c]">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-display text-[clamp(26px,4vw,52px)] font-bold leading-[1.12] tracking-[-0.04em] text-stone-950 dark:text-white">
              6 categories × 30 school days × every student in your institute.
              <br />
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                That&apos;s a lot of counting by hand.
              </em>
            </p>
            <a
              href="#workflow"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <span>This is why Noor-ul-Hifz exists</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* WORKFLOW (architectural hairline grid) */}
      <section id="workflow" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-6 lg:grid-cols-2">
              <div>
                <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
                  <span className="h-[1.5px] w-7 bg-current" />
                  How it works
                </span>
                <h2 className="font-display text-[clamp(38px,5.6vw,80px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
                  Four calm steps.
                  <br />
                  <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                    No clutter.
                  </em>
                </h2>
              </div>
            </div>
          </Reveal>

          <ol className="mt-14 grid border-t border-b border-stone-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/10">
            {WORKFLOW_STEPS.map((st, idx) => (
              <li
                key={st.num}
                className={`group flex min-h-[250px] flex-col justify-between p-7 transition-colors hover:bg-white/70 dark:hover:bg-white/[0.02] ${
                  idx < WORKFLOW_STEPS.length - 1
                    ? 'border-b border-stone-200 sm:border-r lg:border-b-0 dark:border-white/10'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-teal-700 dark:text-teal-400">
                    {st.num}
                  </span>
                  <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-600 dark:text-slate-600" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                    {st.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRIVACY (with original crescent glow feel) */}
      <section className="relative overflow-hidden bg-stone-950 py-20 text-white sm:py-28 dark:bg-[#03050c] dark:border-y dark:border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] h-56 w-56 rounded-full border border-teal-400/20 bg-teal-500/10 blur-2xl"
        />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
              <span className="h-[1.5px] w-7 bg-current" />
              Local by design
            </span>
            <h2 className="font-display text-[clamp(36px,5.6vw,78px)] font-bold leading-[0.96] tracking-[-0.045em] text-white">
              Your institute&apos;s records
              <br />
              <em className="font-serif-accent font-normal italic text-teal-300">
                stay with your institute.
              </em>
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Built around local SQLite storage at{' '}
              <code className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs text-teal-200 sm:text-sm">
                %LOCALAPPDATA%\Noor-ul-Hifz\student_logs.db
              </code>{' '}
              on Desktop and offline{' '}
              <code className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs text-teal-200 sm:text-sm">
                expo-sqlite
              </code>{' '}
              on Mobile Lite. Your daily records never leave your device—no remote dashboards, no recurring fees, and zero cloud lock-in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-slate-200">
              {[
                'Local SQLite database',
                'No account required',
                '100% Offline workflow',
                'Automated Backups',
              ].map((pt) => (
                <span
                  key={pt}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2"
                >
                  {pt}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              The project
            </span>
            <h2 className="font-display text-[clamp(36px,4.8vw,64px)] font-bold leading-[0.98] tracking-[-0.045em] text-stone-950 dark:text-white">
              Built with care for{' '}
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                real
              </em>{' '}
              institute workflows.
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="space-y-6 text-lg leading-relaxed text-stone-600 dark:text-slate-300">
              <p>
                Noor-ul-Hifz was created to replace scattered daily sheets with a consistent, practical record system. The goal isn&apos;t to make administration complicated. It&apos;s to make the information already being collected easier to keep, review, and use to inspire students.
              </p>
              <p className="text-xl text-stone-900 dark:text-white">
                <span lang="ar" className="font-arabic text-2xl font-bold text-teal-700 dark:text-teal-400">
                  نور الحفظ
                </span>{' '}
                means <em className="font-serif-accent italic">&ldquo;Light of Memorisation.&rdquo;</em>
              </p>

              <div className="flex items-center gap-4 pt-2">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-teal-700 font-display text-sm font-bold text-white dark:bg-teal-600">
                  AQ
                </div>
                <div>
                  <small className="block text-xs text-stone-500 dark:text-slate-400">
                    Author &amp; Developer
                  </small>
                  <strong className="font-display text-sm font-bold tracking-wide text-stone-950 dark:text-white">
                    ALI QURESHI
                  </strong>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
