import { useState } from 'react';
import { Check } from 'lucide-react';
import { DESKTOP_TOUR_TABS } from '../data/releases';
import { Reveal } from './Reveal';

export function DesktopVisualTour() {
  const [activeTabId, setActiveTabId] = useState(DESKTOP_TOUR_TABS[0].id);
  const [screenIndices, setScreenIndices] = useState<Record<string, number>>({});

  const activeTab = DESKTOP_TOUR_TABS.find((t) => t.id === activeTabId) ?? DESKTOP_TOUR_TABS[0];
  const currentScreenIdx = screenIndices[activeTab.id] ?? 0;
  const currentScreen = activeTab.screens[currentScreenIdx] ?? activeTab.screens[0];

  return (
    <section
      id="screens"
      className="border-y border-stone-200/80 bg-[#f3efe6]/55 py-20 sm:py-28 dark:border-white/10 dark:bg-[#080d1a]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              Visual Tour · Real App Interface
            </span>
            <h2 className="font-display text-[clamp(36px,5.4vw,80px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
              Inside Noor-ul-Hifz V5.0.0.
              <br />
              <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                Real screens. Real workflow.
              </em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
              Explore live screenshots from the official Version 5.0.0 Obsidian Studio desktop software — featuring the new monochrome bento dashboard, Parent Contacts CSV/Excel importer, Save &amp; Send WhatsApp workflow, batch date-range filters, dynamic Excel &amp; PDF exports, and Multi-Language RTL/LTR themes.
            </p>
          </div>
        </Reveal>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="App screenshot tabs"
          className="mt-10 flex flex-wrap gap-2"
        >
          {DESKTOP_TOUR_TABS.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white shadow-sm dark:border-teal-500 dark:bg-teal-600'
                    : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div className="mt-8 grid items-center gap-8 rounded-3xl border border-stone-200/90 bg-white p-5 shadow-lg sm:p-8 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0b1120]">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#090e1a] dark:border-white/15">
              <img
                src={currentScreen.img}
                alt={`${activeTab.title} — ${currentScreen.label}`}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>

            {activeTab.screens.length > 1 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                  View Screen:
                </span>
                {activeTab.screens.map((scr, idx) => (
                  <button
                    key={scr.img}
                    type="button"
                    onClick={() =>
                      setScreenIndices((prev) => ({ ...prev, [activeTab.id]: idx }))
                    }
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      currentScreenIdx === idx
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-teal-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                    }`}
                  >
                    {scr.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <span className="inline-flex rounded-full bg-teal-500/12 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
              {activeTab.badge}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
              {activeTab.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
              {activeTab.description}
            </p>

            <ul className="mt-6 space-y-3">
              {activeTab.points.map((pt) => (
                <li key={pt.title} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-stone-600 dark:text-slate-300">
                    <strong className="font-semibold text-stone-900 dark:text-white">
                      {pt.title}:
                    </strong>{' '}
                    {pt.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
