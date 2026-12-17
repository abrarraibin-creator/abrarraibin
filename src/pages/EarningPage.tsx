import { CheckCircle2, Coins, Compass, Layers, Sparkles, Wrench } from 'lucide-react';
import { EarningCalculator } from '../components/EarningCalculator';
import { useApp } from '../context/useApp';

export function EarningPage() {
  const { lang, siteData, t } = useApp();

  const toolStack = [
    {
      name: 'Adobe Illustrator / Vector Tools',
      role: { en: 'Vectors, icons & clean EPS files', bn: 'ভেক্টর, আইকন ও EPS ফাইল তৈরি' },
    },
    {
      name: 'Photoshop & Color Grading',
      role: { en: 'Mockups, 100% zoom QA & thumbnails', bn: 'মকআপ, কোয়ালিটি চেক ও থাম্বনেইল' },
    },
    {
      name: 'Video Editing & Screen Studio',
      role: { en: 'YouTube tutorials & workflow breakdowns', bn: 'ইউটিউব টিউটোরিয়াল ও ভিডিও এডিটিং' },
    },
    {
      name: 'Keyword & Metadata Workflow',
      role: { en: 'Buyer-intent titles & clean CSV tagging', bn: 'এসইও টাইটেল ও ট্যাগ ব্যবস্থাপনা' },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-300">
          <Coins className="h-3.5 w-3.5" />
          {lang === 'en' ? 'ONLINE EARNING STRATEGY' : 'অনলাইন আর্নিং কৌশল'}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl">
          {lang === 'en'
            ? 'Building Real Digital Income Step by Step'
            : 'ধাপে ধাপে টেকসই অনলাইন আর্নিং গড়ে তোলা'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
          {lang === 'en'
            ? 'My approach focuses on skills and digital assets that compound over time — starting with active contributor uploads on Adobe Stock and expanding into YouTube and custom creative services.'
            : 'শর্টকাটের বদলে আমি স্কিল ও ডিজিটাল অ্যাসেটের ওপর জোর দিই — শুরুতে অ্যাডোবি স্টক ও কন্ট্রিবিউটর সাইটে ফাইল তৈরি এবং সামনে ইউটিউব ও ক্রিয়েটিভ সার্ভিসের মাধ্যমে আয় বাড়ানো।'}
        </p>
      </div>

      {/* 4 Earning Pillars */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {siteData.earningPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="liquid-glass rounded-[26px] p-6 transition hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {t(pillar.title)}
              </h2>
              <span className="rounded-full bg-sky-500/12 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                {t(pillar.stageLabel)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
              {t(pillar.description)}
            </p>
            <ul className="mt-4 space-y-2 border-t border-sky-500/12 pt-4">
              {pillar.highlights.map((hl) => (
                <li
                  key={hl.en}
                  className="flex items-center gap-2 text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" />
                  {t(hl)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Interactive Calculator */}
      <div className="mt-14">
        <EarningCalculator />
      </div>

      {/* Contributor Platforms Guide */}
      <section className="mt-16">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          <Compass className="h-4 w-4" />
          {lang === 'en' ? 'CONTRIBUTOR PLATFORMS' : 'কন্ট্রিবিউটর প্ল্যাটফর্ম গাইড'}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-3xl">
          {lang === 'en'
            ? 'Where I Work & Distribute Digital Assets'
            : 'যেসব কন্ট্রিবিউটর সাইটে ফাইল সাবমিট করা হয়'}
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {siteData.platforms.map((plat) => (
            <div key={plat.id} className="liquid-glass rounded-[26px] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                  {plat.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-300">
                  <Layers className="h-3.5 w-3.5" />
                  {t(plat.focus)}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {t(plat.strengths)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {plat.assetTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-[#0b162c] dark:bg-sky-400/15 dark:text-[#f0f7ff]"
                  >
                    {type}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-2xl border border-sky-500/12 bg-white/70 p-3 text-xs text-[#4a5d7a] dark:bg-[#071226]/70 dark:text-[#98aecb]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" />
                <span>{t(plat.tip)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tool Stack */}
      <section className="liquid-glass mt-16 rounded-[28px] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0b162c] dark:text-[#f0f7ff]">
          <Wrench className="h-4 w-4 text-sky-500" />
          {lang === 'en' ? 'CREATOR TOOLKIT' : 'প্রয়োজনীয় ক্রিয়েটর টুলস'}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolStack.map((tool) => (
            <div
              key={tool.name}
              className="rounded-2xl border border-white/70 bg-white/75 p-4 dark:border-sky-400/15 dark:bg-[#071226]/75"
            >
              <h3 className="font-display text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {tool.name}
              </h3>
              <p className="mt-1 text-xs text-[#4a5d7a] dark:text-[#98aecb]">{t(tool.role)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
