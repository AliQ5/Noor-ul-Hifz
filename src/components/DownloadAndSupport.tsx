import { ArrowDown, ArrowUpRight, Smartphone } from 'lucide-react';
import { LINKS } from '../data/releases';
import { Reveal } from './Reveal';

export function DownloadAndSupport() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* MONUMENTAL DOWNLOAD SECTION (preserving original signature layout) */}
      <section
        id="download"
        className="relative overflow-hidden border-t border-stone-200/80 bg-[#ede7da] py-20 sm:py-28 dark:border-white/10 dark:bg-[#0e1629]"
      >
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="relative z-10 max-w-4xl">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-600 sm:text-sm dark:text-teal-300">
              Official Releases · Desktop V5.0.0 &amp; Mobile Lite v1.0.0
            </span>

            <a
              href={LINKS.desktopV50Zip}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 block"
            >
              <span className="block font-display text-[clamp(56px,13vw,180px)] font-extrabold leading-[0.95] tracking-[-0.07em] text-stone-950 dark:text-white">
                <span className="roll">
                  <span>download</span>
                </span>
              </span>
            </a>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={LINKS.mobileLiteApk}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Smartphone className="h-4 w-4" />
                <span>Download Noor-Ul-Hifz Lite v1.0.0 (Android APK)</span>
              </a>

              <a
                href={LINKS.desktopV50Zip}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <span>Noor-ul-Hifz-Setup-5.0.0.zip · Windows 10 / 11</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          <Reveal className="mt-10 ml-auto w-40 rounded-full bg-white p-3 shadow-xl sm:w-56 md:absolute md:right-8 md:bottom-0 md:mt-0 dark:bg-[#0b1120]">
            <div className="animate-bob aspect-square overflow-hidden rounded-full">
              <img
                src="/assets/noor-ul-hifz-logo.png"
                alt="Noor-ul-Hifz logo"
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT & SUPPORT (original hairline list) */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              Help &amp; Support
            </span>
            <h2 className="font-display text-[clamp(36px,5vw,70px)] font-bold leading-[0.96] tracking-[-0.045em] text-stone-950 dark:text-white">
              Need assistance or have{' '}
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                questions?
              </em>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-stone-600 dark:text-slate-400">
              Reach out for institute onboarding, feature suggestions, or technical support.
            </p>
          </Reveal>

          <div className="border-t-[1.5px] border-stone-900 dark:border-white">
            {[
              {
                label: 'Email Support',
                value: LINKS.emailRaw,
                href: LINKS.email,
                external: false,
              },
              {
                label: 'Web Help & Support Portal',
                value: 'noorulhifz.netlify.app',
                href: LINKS.website,
                external: true,
              },
              {
                label: 'Source & Issue Tracker',
                value: 'GitHub Repository',
                href: LINKS.githubRepo,
                external: true,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 border-b border-stone-200 py-6 transition-all duration-300 hover:pl-3 dark:border-white/10"
              >
                <span className="text-xs text-stone-500 dark:text-slate-400">{item.label}</span>
                <strong className="col-start-1 font-display text-xl font-bold tracking-tight text-stone-950 sm:text-2xl dark:text-white">
                  {item.value}
                </strong>
                <span className="col-start-2 row-span-2 grid h-12 w-12 place-items-center rounded-full border border-stone-300 text-stone-700 transition-all duration-300 group-hover:rotate-45 group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white dark:border-white/15 dark:text-slate-200 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-slate-950">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MONUMENTAL EDITORIAL FOOTER */}
      <footer className="overflow-hidden border-t border-stone-200/80 bg-[#f3efe6] pt-14 pb-9 dark:border-white/10 dark:bg-[#03050c]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div
            aria-hidden="true"
            className="footer-wordmark-outline mb-12 whitespace-nowrap font-display text-[clamp(56px,14.5vw,210px)] font-extrabold leading-[0.85] tracking-[-0.07em] select-none"
          >
            Noor-ul-Hifz
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-stone-300/70 pt-7 text-sm dark:border-white/15">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-stone-300/70 bg-white p-0.5 dark:border-white/15 dark:bg-[#0b1120]">
                <img
                  src="/assets/noor-ul-hifz-logo.png"
                  alt="Noor-ul-Hifz logo"
                  className="h-full w-full rounded object-cover"
                />
              </span>
              <span className="font-display font-bold text-stone-900 dark:text-white">
                Noor-ul-Hifz
              </span>
              <small
                lang="ar"
                className="font-arabic text-sm font-semibold text-teal-700 dark:text-teal-400"
              >
                نور الحفظ
              </small>
            </div>

            <p className="text-stone-600 dark:text-slate-400">
              © {currentYear} Noor-ul-Hifz · Developed by{' '}
              <b className="text-stone-900 dark:text-white">ALI QURESHI</b>
            </p>

            <a
              href="#top"
              className="roll font-medium text-stone-700 hover:text-stone-950 dark:text-slate-300 dark:hover:text-white"
            >
              <span>Back to top ↑</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
