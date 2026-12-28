import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, Moon, Smartphone, Sun, X } from 'lucide-react';
import { LINKS } from '../data/releases';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#mobile-lite', label: 'Mobile Lite', tag: 'v1.0.0' },
  { href: '#screens', label: 'Screenshots' },
  { href: '#features', label: 'Features' },
  { href: '#compare', label: 'Compare' },
  { href: '#releases', label: 'Releases' },
  { href: '#contact', label: 'Support' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-stone-200/80 bg-[#faf8f3]/88 py-3 backdrop-blur-lg dark:border-white/10 dark:bg-[#060913]/88'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Noor-ul-Hifz home"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-stone-300/70 bg-white p-1 shadow-xs transition-transform duration-300 group-hover:scale-105 dark:border-white/15 dark:bg-[#0b1120]">
            <img
              src="/assets/noor-ul-hifz-logo.png"
              alt="Noor-ul-Hifz Logo"
              className="h-full w-full rounded-lg object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="font-display text-base font-bold tracking-tight text-stone-900 dark:text-white">
              Noor-ul-Hifz
            </strong>
            <small
              lang="ar"
              className="font-arabic text-xs font-semibold text-teal-700 dark:text-teal-400"
            >
              نور الحفظ
            </small>
          </span>
        </a>

        {/* Desktop Nav with original rolling text hover */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium text-stone-600 transition-colors hover:text-stone-950 dark:text-slate-300 dark:hover:text-white"
            >
              <span className="roll">
                <span>{item.label}</span>
              </span>
              {item.tag && (
                <span className="rounded-full bg-teal-600/12 px-2 py-0.5 text-[10px] font-bold tracking-wide text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                  {item.tag}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300/80 bg-white/80 text-stone-700 transition-colors hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={LINKS.mobileLiteApk}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-stone-300 bg-white/80 px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:border-teal-600 sm:inline-flex dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-teal-400"
          >
            <Smartphone className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            <span>Lite APK</span>
          </a>

          <a
            href={LINKS.desktopV50Zip}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-600 sm:inline-flex dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <span className="roll">
              <span>Download V5.0</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white/90 text-stone-900 lg:hidden dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-stone-200 bg-[#faf8f3] p-6 lg:hidden dark:border-white/10 dark:bg-[#0b1120]">
          <nav className="divide-y divide-stone-200 dark:divide-white/10" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white"
              >
                <span>{item.label}</span>
                {item.tag && (
                  <span className="rounded-full bg-teal-600/15 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-400/20 dark:text-teal-300">
                    {item.tag}
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-3">
            <a
              href={LINKS.mobileLiteApk}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-teal-700 px-5 py-3.5 text-sm font-bold text-white dark:bg-teal-600"
            >
              <Smartphone className="h-4 w-4" />
              Download Noor-Ul-Hifz Lite v1.0.0 (APK)
            </a>
            <a
              href={LINKS.desktopV50Zip}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3.5 text-sm font-bold text-stone-900 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <ArrowDown className="h-4 w-4" />
              Download Desktop V5.0.0 (Windows)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
