import { ArrowDown, ArrowRight, Smartphone } from 'lucide-react';
import { LINKS } from '../data/releases';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-12 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Top Eyebrows (preserving original left/right rhythm) */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="inline-flex items-center gap-2.5 font-medium text-stone-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-teal-600 ring-4 ring-teal-500/20 dark:bg-teal-400" />
            Built for Hifz &amp; Qur&apos;an institutes
          </span>

          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 sm:text-sm dark:text-slate-400">
            <span className="rounded-full bg-teal-700 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
              v5.0.0 Obsidian Studio
            </span>
            <span>Windows · WhatsApp Dispatch ·</span>
            <a
              href="#mobile-lite"
              className="inline-flex items-center gap-1 rounded-full border border-teal-600/35 bg-teal-500/10 px-2.5 py-0.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-500/20 dark:border-teal-400/30 dark:text-teal-300"
            >
              <Smartphone className="h-3 w-3" />
              Mobile Lite v1.0.0
            </a>
          </div>
        </div>

        {/* Iconic Staggered Display Headline */}
        <h1 className="mt-7 font-display text-[clamp(48px,11.5vw,164px)] font-extrabold leading-[0.88] tracking-[-0.06em] text-stone-950 dark:text-white">
          <span className="block">Bye bye</span>
          <span className="block sm:pl-[8vw]">
            <em className="font-serif-accent font-normal italic tracking-[-0.02em] text-teal-700 dark:text-teal-400">
              scattered
            </em>{' '}
            sheets…
          </span>
          <span className="mt-1 block text-right">
            hello{' '}
            <span
              lang="ar"
              className="font-arabic inline-block align-[-0.06em] text-[0.78em] font-bold tracking-normal text-teal-800 dark:text-teal-300"
            >
              نور الحفظ
            </span>
          </span>
        </h1>

        {/* Editorial Bottom Split */}
        <div className="mt-10 grid items-end gap-8 border-t border-stone-200/90 pt-7 lg:grid-cols-[minmax(0,1fr)_auto] dark:border-white/10">
          <Reveal>
            <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
              Noor-ul-Hifz turns daily teacher sheets into a calm, organised offline record of attendance, late arrivals, Sabaq, Sabaqi and Manzil—and now dispatches parent WhatsApp messages automatically. Available in{' '}
              <strong className="font-semibold text-stone-900 dark:text-white">
                Desktop V5.0.0 (Obsidian Studio)
              </strong>{' '}
              for Windows and{' '}
              <strong className="font-semibold text-teal-700 dark:text-teal-300">
                Noor-Ul-Hifz Lite (v1.0.0)
              </strong>{' '}
              for Android &amp; iOS.
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="flex flex-wrap gap-3">
              <a
                href={LINKS.mobileLiteApk}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-700/25 transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Smartphone className="h-4 w-4" />
                <span>Download Noor-Ul-Hifz Lite v1.0.0 (Android APK)</span>
              </a>

              <a
                href={LINKS.desktopV50Zip}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-900 transition hover:border-stone-400 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <span>Desktop V5.0.0 (Windows)</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#releases"
                className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-5 py-3.5 text-sm font-medium text-stone-600 transition hover:border-stone-400 hover:text-stone-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <span>All releases</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Hero Stage with original tilted Stickers + App Frame */}
        <Reveal className="relative mt-14 sm:mt-20">
          <div
            aria-hidden="true"
            className="animate-bob-tilt absolute -top-10 left-2 z-10 hidden h-28 w-28 place-items-center rounded-full bg-teal-600 text-center text-sm font-bold leading-tight text-white shadow-xl sm:grid lg:-left-6"
          >
            <span>
              V5.0.0
              <br />
              + Lite v1.0
            </span>
          </div>

          <div
            aria-hidden="true"
            className="animate-bob absolute -right-3 bottom-8 z-10 hidden h-24 w-24 place-items-center rounded-full border border-stone-200 bg-stone-900 text-4xl font-bold text-teal-300 shadow-xl lg:grid dark:border-white/15 dark:bg-[#0b1120]"
          >
            <span lang="ar" className="font-arabic -translate-y-0.5">
              ن
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-stone-300/80 bg-[#0d131f] shadow-2xl shadow-stone-900/15 dark:border-white/15 dark:shadow-black/60">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#090e1a] px-5 py-3.5 text-slate-200">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <span
                  lang="ar"
                  className="font-arabic grid h-6 w-6 place-items-center rounded-full bg-teal-600 text-xs font-bold text-white"
                >
                  ن
                </span>
                <span>Noor-ul-Hifz V5.0.0 — Obsidian Studio &amp; WhatsApp Dispatch</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Offline Storage · 148 KB
              </div>
            </div>

            <img
              src="/assets/screenshots/v50-dashboard.jpg"
              alt="Noor-ul-Hifz V5.0.0 Obsidian Studio Dashboard Interface"
              className="w-full object-cover"
              loading="eager"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
