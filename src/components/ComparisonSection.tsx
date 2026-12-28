import { Check, Laptop, Smartphone } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/mobileLite';
import { LINKS } from '../data/releases';
import { Reveal } from './Reveal';

export function ComparisonSection() {
  return (
    <section id="compare" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              Two devices · One workflow
            </span>
            <h2 className="font-display text-[clamp(36px,5.2vw,76px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
              Desktop V5.0.0{' '}
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                and
              </em>{' '}
              Mobile Lite.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
              Teachers use <strong>Noor-Ul-Hifz Lite</strong> during class for quick 1-tap attendance and WhatsApp PDFs, while coordinators use <strong>Desktop V5.0.0</strong> at the office desk for full 6-category Sabaq, Sabqi, Manzil analytics, Excel workbooks, and automated WhatsApp parent dispatch.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-7 dark:border-white/10 dark:bg-[#0d1527]">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-stone-800 dark:bg-white/10 dark:text-slate-200">
                    <Laptop className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" />
                    Desktop V5.0.0 · Obsidian Studio
                  </span>
                  <span className="text-stone-500 dark:text-slate-400">Windows 10 / 11</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                  Full Hifz Administration &amp; WhatsApp Dispatch
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  Tracks all 6 categories (Absent, Late, Sabaq, Sabaqi, Manzil, Leave), batch leaderboards, OpenPyXL charts, ReportLab PDFs, and automated headless WhatsApp parent messaging with templates.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={LINKS.desktopV50Zip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-stone-50 px-5 py-2.5 text-xs font-semibold text-stone-900 transition hover:border-teal-600 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  Download Desktop V5.0.0 (ZIP)
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-teal-600/35 bg-white p-7 dark:border-teal-400/30 dark:bg-[#0d1527]">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/12 px-3 py-1 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile Lite v1.0.0
                  </span>
                  <span className="text-stone-500 dark:text-slate-400">Android APK &amp; iOS Ready</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                  Fast Classroom Attendance &amp; PDFs
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  Built for speed on mobile: bulk Excel/CSV import, Present-by-default attendance (tap only Late or Absent), custom From–To batch &amp; student reports, and instant PDF sharing.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={LINKS.mobileLiteApk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  Download Mobile Lite v1.0.0 (APK)
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-white/10 dark:bg-[#0b1120]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50/90 dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                      Capability
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white">
                      Desktop V5.0.0 (Windows)
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      Noor-Ul-Hifz Lite v1.0.0 (Mobile)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.aspect}
                      className="transition-colors hover:bg-stone-50/60 dark:hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-4 font-semibold text-stone-900 dark:text-white">
                        {row.aspect}
                      </td>
                      <td className="px-6 py-4 text-stone-600 dark:text-slate-300">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 dark:text-slate-400" />
                          <span>{row.desktop}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-stone-600 dark:text-slate-300">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                          <span>{row.mobile}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
