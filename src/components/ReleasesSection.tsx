import { useState } from 'react';
import { ArrowDown, Check, ChevronDown, ChevronUp, Laptop, Smartphone } from 'lucide-react';
import {
  ARCHIVED_RELEASES,
  EVOLUTION_ROWS,
  LINKS,
  PREVIOUS_RELEASES,
  TEST_RELEASES,
  type ReleaseCardItem,
} from '../data/releases';
import { Reveal } from './Reveal';

function ReleaseMiniCard({ item }: { item: ReleaseCardItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 dark:border-white/10 dark:bg-[#0d1527] dark:hover:border-white/20">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-bold text-stone-900 dark:text-white">
            {item.version}
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700 dark:bg-white/10 dark:text-slate-300">
            {item.badge}
          </span>
        </div>

        <h4 className="mt-3 font-display text-lg font-bold tracking-tight text-stone-950 dark:text-white">
          {item.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
          {item.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-stone-200/80 pt-4 text-xs text-stone-600 dark:border-white/10 dark:text-slate-300">
          {item.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-4 dark:border-white/10">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 dark:bg-white/10 dark:hover:bg-teal-600"
        >
          <span>{item.buttonLabel}</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <span className="font-mono text-[11px] text-stone-500 dark:text-slate-400">
          {item.fileTag}
        </span>
      </div>
    </article>
  );
}

export default function ReleasesSection() {
  const [showLegacy, setShowLegacy] = useState(false);

  return (
    <section
      id="releases"
      className="border-t border-stone-200/80 bg-[#f3efe6]/55 py-20 sm:py-28 dark:border-white/10 dark:bg-[#080d1a]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              Release History &amp; Downloads
            </span>
            <h2 className="font-display text-[clamp(36px,5.4vw,80px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
              Download Noor-ul-Hifz.
              <br />
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                Choose your release.
              </em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
              Download <strong>Noor-Ul-Hifz Lite v1.0.0</strong> for Android &amp; iOS, or <strong>Desktop V5.0.0 (Obsidian Studio + WhatsApp Dispatch)</strong> for Windows. Previous production builds (V4.3, V4.2.2), test builds (V4.2.4, V4.2.3), and legacy archives are provided below.
            </p>
          </div>
        </Reveal>

        {/* Primary Releases */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Mobile Lite v1.0.0 */}
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-3xl border border-teal-600/35 bg-white p-7 shadow-sm dark:border-teal-400/30 dark:bg-[#0d1527]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal-700 px-3 py-1 text-xs font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                    v1.0.0
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/12 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                    <Smartphone className="h-3 w-3" /> Mobile Edition
                  </span>
                  <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:bg-white/10 dark:text-slate-300">
                    Android 7.0+ · iOS Ready
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                  Noor-Ul-Hifz Lite (v1.0.0)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  Offline-first React Native (Expo) companion built with FlashList and SQLite WAL. Designed for 1-tap classroom attendance, Excel student import, custom date-range reports, and instant branded PDF exports.
                </p>

                <ul className="mt-4 space-y-2 text-xs text-stone-600 dark:text-slate-300">
                  {[
                    'Bulk Excel/CSV import (ID, Name, Batch / Class / Timings)',
                    '1-tap Late & Absent marking (Present by default)',
                    'Bulk & Individual Custom From–To Date-Range Reports',
                    '4 Languages (EN, اردو, العربية, 中文) with RTL/LTR',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-5 dark:border-white/10">
                <a
                  href={LINKS.mobileLiteApk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  <span>Download Noor-Ul-Hifz Lite v1.0.0 (Android APK)</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <p className="mt-2 text-center font-mono text-[11px] text-stone-500 dark:text-slate-400">
                  Noor-Ul-Hifz-Lite-v1.0.0.apk
                </p>
              </div>
            </article>
          </Reveal>

          {/* Desktop V5.0.0 */}
          <Reveal delayMs={70} className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm dark:border-white/15 dark:bg-[#0d1527]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-stone-900 px-3 py-1 text-xs font-bold text-white dark:bg-white dark:text-slate-950">
                    Version 5.0.0
                  </span>
                  <span className="rounded-full bg-teal-500/12 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                    ★ Official Production Product
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:bg-white/10 dark:text-slate-300">
                    <Laptop className="h-3 w-3" /> Windows 10 / 11 (64-bit)
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                  Noor-ul-Hifz V5.0.0 — Obsidian Studio + WhatsApp Dispatch
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  Major V5.0.0 production release introducing automated parent WhatsApp reporting via headless QR pairing (bundled Node.js runtime), customizable category Message Templates with live variables, CSV/Excel Parent Contacts importer, Save Only vs. Save &amp; Send workflow, monochrome obsidian bento UI, and an instant splash loader.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: 'Headless WhatsApp QR Engine',
                      desc: 'Link WhatsApp via QR code with persistent local sessions, anti-spam delay, and delivery logs.',
                    },
                    {
                      title: 'Message Templates & Variables',
                      desc: 'Customize templates per category with {{student_name}}, {{father_name}}, {{batch}}, and {{date}}.',
                    },
                    {
                      title: 'Parent Contacts CSV / Excel Import',
                      desc: 'Download .xlsx/.csv templates and save parent phone numbers locally with country-code normalization.',
                    },
                    {
                      title: 'Obsidian UI & SQLite WAL Pool',
                      desc: 'Frameless splash loader, collapsible sidebar, plus all V4.3 charts, PDFs, Guide Book & 4 languages.',
                    },
                  ].map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <h4 className="text-xs font-bold text-stone-900 dark:text-white">
                        {feat.title}
                      </h4>
                      <p className="mt-1 text-xs text-stone-600 dark:text-slate-300">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-white/10">
                <a
                  href={LINKS.desktopV50Exe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  <span>Download V5.0.0 Installer (.exe)</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={LINKS.desktopV50Zip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-teal-600 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <span>Portable (.zip)</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
                  Includes bundled WhatsApp Engine
                </span>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Test Releases */}
        <div className="mt-14">
          <div className="mb-5">
            <h3 className="font-display text-xl font-bold text-stone-950 dark:text-white">
              Test Releases (V4.2.4, V4.2.3)
            </h3>
            <p className="text-sm text-stone-600 dark:text-slate-400">
              Pre-release feature test builds leading into the official V4.3 production product
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {TEST_RELEASES.map((item) => (
              <ReleaseMiniCard key={item.version} item={item} />
            ))}
          </div>
        </div>

        {/* Toggle Previous & Archived */}
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowLegacy((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400 dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            {showLegacy ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            <span>
              {showLegacy
                ? 'Hide Previous Builds & Version Evolution Table'
                : 'Show All Previous Builds (V4.3 – V1.0) & Evolution Table'}
            </span>
          </button>

          {showLegacy && (
            <div className="mt-8 space-y-12">
              <div>
                <h3 className="font-display text-xl font-bold text-stone-950 dark:text-white">
                  Previous Production, Milestone &amp; Beta Releases (V4.3 – V4.0.0)
                </h3>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {PREVIOUS_RELEASES.map((item) => (
                    <ReleaseMiniCard key={item.version} item={item} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-stone-950 dark:text-white">
                  Archived Previous Generations (V3.0, V2.0, V1.0)
                </h3>
                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {ARCHIVED_RELEASES.map((item) => (
                    <ReleaseMiniCard key={item.version} item={item} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-stone-950 dark:text-white">
                  Version Evolution &amp; Comparison (V2.0 to V5.0.0)
                </h3>
                <div className="mt-4 overflow-hidden rounded-3xl border border-stone-200/90 bg-white dark:border-white/10 dark:bg-[#0b1120]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-200 bg-stone-50/90 dark:border-white/10 dark:bg-white/[0.04]">
                          <th className="px-5 py-3.5 font-bold">Version</th>
                          <th className="px-5 py-3.5 font-bold">Series</th>
                          <th className="px-5 py-3.5 font-bold">Architecture &amp; UI</th>
                          <th className="px-5 py-3.5 font-bold">Core Capabilities Added</th>
                          <th className="px-5 py-3.5 font-bold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/70 dark:divide-white/10">
                        {EVOLUTION_ROWS.map((row) => (
                          <tr
                            key={row.version}
                            className={
                              row.highlight ? 'bg-teal-500/5 dark:bg-teal-500/10' : undefined
                            }
                          >
                            <td className="px-5 py-3.5 font-bold text-stone-950 dark:text-white">
                              {row.version}
                            </td>
                            <td className="px-5 py-3.5 italic text-stone-600 dark:text-slate-300">
                              {row.series}
                            </td>
                            <td className="px-5 py-3.5 text-stone-700 dark:text-slate-200">
                              {row.arch}
                            </td>
                            <td className="px-5 py-3.5 text-stone-600 dark:text-slate-300">
                              {row.capabilities}
                            </td>
                            <td className="px-5 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  row.highlight
                                    ? 'bg-teal-600/15 text-teal-800 dark:bg-teal-400/20 dark:text-teal-300'
                                    : 'bg-stone-200/70 text-stone-700 dark:bg-white/10 dark:text-slate-300'
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
