import { Reveal } from './Reveal';

const MARQUEE_ITEMS = [
  { ur: 'غیر حاضری', en: 'Absent' },
  { ur: 'تاخیر', en: 'Late' },
  { ur: 'سبق کا ناغہ', en: 'Sabaq' },
  { ur: 'سبقی کا ناغہ', en: 'Sabqi' },
  { ur: 'منزل کا ناغہ', en: 'Manzil' },
  { ur: 'رخصت', en: 'Leave' },
];

export function MarqueeSection() {
  return (
    <>
      {/* MARQUEE */}
      <section
        aria-label="Daily categories tracked"
        className="mt-16 overflow-hidden bg-stone-900 py-6 text-stone-50 dark:bg-[#0b1120] dark:border-y dark:border-white/10"
      >
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-10 pr-10"
              aria-hidden={dup === 1}
            >
              {MARQUEE_ITEMS.map((item, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center gap-10">
                  <span className="inline-flex items-center gap-4 whitespace-nowrap font-display text-[clamp(24px,3.2vw,42px)] font-bold tracking-tight">
                    <b
                      lang="ur"
                      className="font-urdu text-[0.7em] font-medium leading-[2] text-teal-300"
                    >
                      {item.ur}
                    </b>
                    <span>{item.en}</span>
                  </span>
                  <span className="text-xl text-teal-500">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL STATEMENT */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <span className="h-[1.5px] w-7 bg-current" />
              A focused workflow
            </span>
          </Reveal>

          <p className="font-display text-[clamp(32px,5.6vw,82px)] font-bold leading-[1.08] tracking-[-0.045em] text-stone-950 dark:text-white">
            <Reveal>
              <span className="block">Every day your teachers note</span>
            </Reveal>
            <Reveal delayMs={60}>
              <span className="block">
                who was{' '}
                <span className="inline-flex -rotate-3 items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/12 px-4 py-0.5 text-[0.82em] text-rose-700 transition-transform duration-300 hover:rotate-0 hover:scale-105 dark:text-rose-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
                  absent
                </span>
                , who came
              </span>
            </Reveal>
            <Reveal delayMs={120}>
              <span className="block">
                <span className="inline-flex rotate-2 items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/12 px-4 py-0.5 text-[0.82em] text-amber-700 transition-transform duration-300 hover:rotate-0 hover:scale-105 dark:text-amber-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
                  late
                </span>{' '}
                and who missed
              </span>
            </Reveal>
            <Reveal delayMs={180}>
              <span className="block">
                <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border border-teal-600/30 bg-teal-500/12 px-4 py-0.5 text-[0.82em] text-teal-800 transition-transform duration-300 hover:rotate-0 hover:scale-105 dark:text-teal-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
                  Sabaq
                </span>{' '}
                <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                  or
                </em>{' '}
                <span className="inline-flex rotate-3 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-4 py-0.5 text-[0.82em] text-emerald-800 transition-transform duration-300 hover:rotate-0 hover:scale-105 dark:text-emerald-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
                  Manzil
                </span>
                .
              </span>
            </Reveal>
            <Reveal delayMs={240}>
              <span className="mt-2 block text-stone-400 dark:text-slate-500">
                Noor-ul-Hifz keeps all of it,
              </span>
            </Reveal>
            <Reveal delayMs={300}>
              <span className="block text-stone-400 dark:text-slate-500">
                and counts it for you.
              </span>
            </Reveal>
          </p>
        </div>
      </section>
    </>
  );
}
