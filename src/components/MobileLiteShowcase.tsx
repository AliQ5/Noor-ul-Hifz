import { useState } from 'react';
import {
  ArrowDown,
  Calendar,
  Check,
  FileSpreadsheet,
  FileText,
  Globe,
  Layers,
  Settings,
  Smartphone,
  Users,
  Zap,
} from 'lucide-react';
import { INSTALL_STEPS, MOBILE_LITE_FEATURES } from '../data/mobileLite';
import { LINKS } from '../data/releases';
import { Reveal } from './Reveal';

type PhoneTab = 'attendance' | 'reports' | 'students' | 'settings';
type AttStatus = 'P' | 'L' | 'A';
type LangCode = 'en' | 'ur' | 'ar' | 'zh';

const INITIAL_DEMO_STUDENTS: { id: string; name: string; batch: string; status: AttStatus }[] = [
  { id: '101', name: 'Abdullah Tariq', batch: 'Fajr Hifz A', status: 'P' },
  { id: '102', name: 'Muhammad Hamza', batch: 'Fajr Hifz A', status: 'L' },
  { id: '103', name: 'Zain ul Abideen', batch: 'Fajr Hifz A', status: 'P' },
  { id: '104', name: 'Umar Farooq', batch: 'Asr Nazirah B', status: 'A' },
  { id: '105', name: 'Saad Bin Muaz', batch: 'Asr Nazirah B', status: 'P' },
];

const FEATURE_ICONS = [FileSpreadsheet, Zap, FileText, Calendar, Layers, Globe];

const LANG_SAMPLE: Record<LangCode, { title: string; dir: 'ltr' | 'rtl'; subtitle: string }> = {
  en: { title: 'Noor-Ul-Hifz Lite', dir: 'ltr', subtitle: 'Daily Attendance · Offline SQLite' },
  ur: { title: 'نور الحفظ لائٹ', dir: 'rtl', subtitle: 'یومیہ حاضری · آف لائن ایس کیو لائٹ' },
  ar: { title: 'نور الحفظ لايت', dir: 'rtl', subtitle: 'الحضور اليومي · قاعدة بيانات محلية' },
  zh: { title: 'Noor-Ul-Hifz 轻量版', dir: 'ltr', subtitle: '每日考勤 · 离线 SQLite' },
};

export function MobileLiteShowcase() {
  const [activeTab, setActiveTab] = useState<PhoneTab>('attendance');
  const [students, setStudents] = useState(INITIAL_DEMO_STUDENTS);
  const [reportMode, setReportMode] = useState<'bulk' | 'individual'>('bulk');
  const [previewLang, setPreviewLang] = useState<LangCode>('en');

  const counts = students.reduce(
    (acc, s) => {
      acc[s.status] += 1;
      return acc;
    },
    { P: 0, L: 0, A: 0 }
  );

  const toggleStatus = (id: string, target: 'L' | 'A') => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        return { ...s, status: s.status === target ? 'P' : target };
      })
    );
  };

  const resetAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, status: 'P' })));
  };

  const langMeta = LANG_SAMPLE[previewLang];

  return (
    <section
      id="mobile-lite"
      className="border-y border-stone-200/80 bg-[#f3efe6]/70 py-20 sm:py-28 dark:border-white/10 dark:bg-[#090e1c]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-teal-300">
                <span className="h-[1.5px] w-7 bg-current" />
                Mobile Companion · v1.0.0 · <span lang="ur" className="font-urdu text-sm normal-case">نور الحفظ لائٹ</span>
              </span>

              <h2 className="font-display text-[clamp(38px,5.6vw,78px)] font-bold leading-[0.95] tracking-[-0.045em] text-stone-950 dark:text-white">
                Noor-Ul-Hifz Lite.
                <br />
                <em className="font-serif-accent font-normal italic text-teal-700 dark:text-teal-400">
                  In your pocket.
                </em>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
                Built with React Native (Expo), FlashList, and offline SQLite for Android and iOS. Mark class attendance in seconds, import Excel rosters directly on your phone, and share branded PDFs over WhatsApp without internet.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-stone-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                v1.0.0
              </span>
              <span className="rounded-full border border-teal-600/30 bg-teal-500/10 px-3.5 py-1.5 text-teal-800 dark:border-teal-400/30 dark:text-teal-300">
                Android 7.0+ APK
              </span>
              <span className="rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-stone-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                iOS Ready
              </span>
            </div>
          </div>
        </Reveal>

        {/* Split: Interactive Tactile Phone + Capabilities */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          {/* Interactive Phone Frame */}
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-[355px]">
              <div className="rounded-[2.5rem] border-[6px] border-stone-800 bg-stone-950 p-3 shadow-2xl dark:border-slate-700">
                <div className="flex items-center justify-between px-4 pt-1 pb-2 text-[10px] font-medium text-slate-400">
                  <span>9:41</span>
                  <span className="h-3.5 w-20 rounded-full bg-stone-900 ring-1 ring-white/10" />
                  <span>SQLite WAL</span>
                </div>

                <div
                  dir={activeTab === 'settings' ? langMeta.dir : 'ltr'}
                  className="flex h-[465px] flex-col overflow-hidden rounded-[2rem] bg-[#0b1120] text-slate-100"
                >
                  {/* Screen Header */}
                  <div className="border-b border-white/10 bg-[#0f192d] px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">
                        {activeTab === 'settings' ? langMeta.title : 'Noor-Ul-Hifz Lite'}
                      </h3>
                      <span className="rounded-full bg-teal-500/20 px-2 py-0.5 text-[10px] font-bold text-teal-300">
                        v1.0.0
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {activeTab === 'settings'
                        ? langMeta.subtitle
                        : activeTab === 'attendance'
                          ? 'Tap L or A — unmarked default to Present'
                          : activeTab === 'reports'
                            ? 'Bulk & Individual Custom Date-Range'
                            : 'Excel (.xlsx / .csv) Column Mapper'}
                    </p>
                  </div>

                  {/* Tab Screen */}
                  <div className="flex-1 overflow-y-auto p-3.5">
                    {activeTab === 'attendance' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-4 gap-1.5 text-center">
                          <div className="rounded-xl bg-white/5 p-2">
                            <div className="text-xs font-bold text-white">{students.length}</div>
                            <div className="text-[9px] text-slate-400">Total</div>
                          </div>
                          <div className="rounded-xl bg-emerald-500/15 p-2">
                            <div className="text-xs font-bold text-emerald-300">{counts.P}</div>
                            <div className="text-[9px] text-emerald-200">Present</div>
                          </div>
                          <div className="rounded-xl bg-amber-500/15 p-2">
                            <div className="text-xs font-bold text-amber-300">{counts.L}</div>
                            <div className="text-[9px] text-amber-200">Late</div>
                          </div>
                          <div className="rounded-xl bg-rose-500/15 p-2">
                            <div className="text-xs font-bold text-rose-300">{counts.A}</div>
                            <div className="text-[9px] text-rose-200">Absent</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-slate-400">Today · All Batches</span>
                          <button
                            type="button"
                            onClick={resetAllPresent}
                            className="rounded-lg bg-teal-500/20 px-2.5 py-1 text-[10px] font-semibold text-teal-300 transition hover:bg-teal-500/30"
                          >
                            All Present
                          </button>
                        </div>

                        <div className="space-y-2">
                          {students.map((st) => (
                            <div
                              key={st.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-white">
                                  #{st.id} · {st.name}
                                </p>
                                <p className="text-[10px] text-slate-400">{st.batch}</p>
                              </div>
                              <div className="flex shrink-0 items-center gap-1">
                                <span
                                  className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                                    st.status === 'P'
                                      ? 'bg-emerald-500 text-slate-950'
                                      : 'bg-white/5 text-slate-400'
                                  }`}
                                >
                                  P
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(st.id, 'L')}
                                  className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                                    st.status === 'L'
                                      ? 'bg-amber-400 text-slate-950'
                                      : 'bg-white/10 text-slate-300 hover:bg-amber-400/25'
                                  }`}
                                >
                                  L
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(st.id, 'A')}
                                  className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                                    st.status === 'A'
                                      ? 'bg-rose-500 text-white'
                                      : 'bg-white/10 text-slate-300 hover:bg-rose-500/25'
                                  }`}
                                >
                                  A
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'reports' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/5 p-1">
                          <button
                            type="button"
                            onClick={() => setReportMode('bulk')}
                            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                              reportMode === 'bulk'
                                ? 'bg-teal-600 text-white'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Bulk Summary
                          </button>
                          <button
                            type="button"
                            onClick={() => setReportMode('individual')}
                            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                              reportMode === 'individual'
                                ? 'bg-teal-600 text-white'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Individual Log
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {['Today', 'Yesterday', '7 Days', 'This Month', 'Custom'].map((preset, i) => (
                            <span
                              key={preset}
                              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                i === 2 ? 'bg-teal-600 text-white' : 'bg-white/5 text-slate-300'
                              }`}
                            >
                              {preset}
                            </span>
                          ))}
                        </div>

                        {reportMode === 'bulk' ? (
                          <div className="space-y-2">
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                              <div className="flex items-center justify-between text-xs font-bold">
                                <span>Fajr Hifz A · 7 Days</span>
                                <span className="text-teal-300">94.8%</span>
                              </div>
                              <p className="mt-1 text-[10px] text-slate-400">
                                18 Students · P: 119 · L: 4 · A: 3
                              </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                              <div className="flex items-center justify-between text-xs font-bold">
                                <span>#104 · Umar Farooq</span>
                                <span className="text-rose-400">Has Absent</span>
                              </div>
                              <p className="mt-1 text-[10px] text-slate-400">
                                Present: 5 · Late: 1 · Absent: 1 (71%)
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 p-3">
                              <p className="text-xs font-bold text-white">#101 · Abdullah Tariq</p>
                              <p className="text-[10px] text-teal-300">
                                100% Attendance · Fajr Hifz A
                              </p>
                            </div>
                            {['Dec 09 · Present', 'Dec 08 · Present', 'Dec 07 · Late'].map((log) => (
                              <div
                                key={log}
                                className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[11px]"
                              >
                                <span>{log}</span>
                                <Check className="h-3.5 w-3.5 text-teal-400" />
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 py-2 text-[11px] font-semibold text-white">
                          <FileText className="h-3.5 w-3.5" />
                          <span>Export Branded PDF &amp; Share</span>
                        </div>
                      </div>
                    )}

                    {activeTab === 'students' && (
                      <div className="space-y-3">
                        <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 p-3">
                          <p className="text-xs font-bold text-teal-300">
                            Bulk Import (.xlsx / .xls / .xlsm / .csv)
                          </p>
                          <p className="mt-1 text-[10px] text-slate-300">
                            Auto-maps ID, Name, and Batch / Class / Timings with worksheet picker &amp; live preview.
                          </p>
                        </div>

                        <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[11px]">
                          <div className="flex justify-between text-slate-400">
                            <span>Column A</span>
                            <strong className="text-white">ID</strong>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>Column B</span>
                            <strong className="text-white">Name</strong>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>Column C</span>
                            <strong className="text-white">Batch / Timings</strong>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-xl bg-white/5 p-2.5 text-center text-[10px] font-semibold text-slate-200">
                            Sample .xlsx Template
                          </div>
                          <div className="rounded-xl bg-teal-600/20 p-2.5 text-center text-[10px] font-semibold text-teal-200">
                            + Add / Edit Student
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'settings' && (
                      <div className="space-y-3">
                        <p className="text-[11px] text-slate-400">
                          Preview instant RTL / LTR switching:
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {(
                            [
                              ['en', 'English (LTR)'],
                              ['ur', 'اردو Urdu (RTL)'],
                              ['ar', 'العربية Arabic (RTL)'],
                              ['zh', '简体中文 (LTR)'],
                            ] as [LangCode, string][]
                          ).map(([code, label]) => (
                            <button
                              key={code}
                              type="button"
                              onClick={() => setPreviewLang(code)}
                              className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                                previewLang === code
                                  ? 'border-teal-400 bg-teal-500/20 text-teal-200'
                                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[11px]">
                          <p className="font-bold text-white">Institute Branding</p>
                          <p className="mt-0.5 text-slate-400">
                            Editable Institute Name &amp; Subtitle for PDF headers + 5 Accent Presets.
                          </p>
                        </div>

                        <div className="rounded-xl border border-teal-500/30 bg-teal-500/15 p-2.5 text-center text-[11px] font-semibold text-teal-200">
                          Load Sample Demo Students (18)
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Navigator */}
                  <div className="grid grid-cols-4 border-t border-white/10 bg-[#060913] px-2 py-2">
                    {(
                      [
                        ['attendance', 'Attendance', Check],
                        ['reports', 'Reports', FileText],
                        ['students', 'Students', Users],
                        ['settings', 'Settings', Settings],
                      ] as const
                    ).map(([id, label, Icon]) => {
                      const active = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveTab(id)}
                          className={`flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                            active ? 'text-teal-400' : 'text-slate-500 hover:text-slate-300'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-stone-500 dark:text-slate-400">
                Try tapping <strong>L</strong> / <strong>A</strong> or switching tabs above
              </p>
            </div>
          </Reveal>

          {/* Right: Editorial Cards + Direct APK CTA + 3-Step Install */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {MOBILE_LITE_FEATURES.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <Reveal key={feat.id} delayMs={idx * 45}>
                    <article className="group flex h-full flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 dark:border-white/10 dark:bg-[#0f172a]/90 dark:hover:border-teal-400/35">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-stone-400 dark:text-slate-500">
                            {feat.number}
                          </span>
                          <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-500/12 text-teal-700 transition-transform duration-500 group-hover:-rotate-12 dark:bg-teal-400/15 dark:text-teal-300">
                            <Icon className="h-5 w-5" />
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-stone-950 dark:text-white">
                          {feat.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
                          {feat.subtitle}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                          {feat.description}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-1.5 border-t border-stone-200/80 pt-3 text-xs text-stone-600 dark:border-white/10 dark:text-slate-300">
                        {feat.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Direct APK Box + 3-Step Install Strip */}
            <Reveal>
              <div className="rounded-3xl border border-teal-600/35 bg-white p-6 shadow-sm sm:p-7 dark:border-teal-400/30 dark:bg-[#0d1527]">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                      <Smartphone className="h-3.5 w-3.5" />
                      Android APK Release · v1.0.0
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
                      Get Noor-Ul-Hifz Lite on your phone
                    </h3>
                    <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                      Noor-Ul-Hifz-Lite-v1.0.0.apk · Android 7.0+ APK · iOS Ready
                    </p>
                  </div>

                  <a
                    href={LINKS.mobileLiteApk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    <span>Download Noor-Ul-Hifz Lite v1.0.0 (Android APK)</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </a>
                </div>

                {/* 3-Step Install Instructions (hairline architectural grid) */}
                <div className="mt-6 grid divide-y divide-stone-200 border-t border-stone-200 pt-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/10 dark:border-white/10">
                  {INSTALL_STEPS.map((st, idx) => (
                    <div
                      key={st.step}
                      className={`${idx === 0 ? 'sm:pr-4' : idx === 1 ? 'sm:px-4' : 'sm:pl-4'} py-3 sm:py-0`}
                    >
                      <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
                        {st.step}
                      </span>
                      <h4 className="mt-1 text-sm font-bold text-stone-900 dark:text-white">
                        {st.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                        {st.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
