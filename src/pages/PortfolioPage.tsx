import { CheckCircle2, Layers, Search, Sparkles, Tag, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { PortfolioCard } from '../components/PortfolioCard';
import { PortfolioModal } from '../components/PortfolioModal';
import { useApp } from '../context/useApp';
import { CATEGORY_LABELS, UI } from '../data/uiStrings';
import type { ContributorPlatform, PortfolioCategory, PortfolioItem } from '../types/site';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  '3D & Abstract',
  'Vectors & Tech',
  'Backgrounds',
  'Editorial & Print',
  'Icons & Mockups',
];

const PLATFORMS: Array<'All' | ContributorPlatform> = [
  'All',
  'Adobe Stock',
  'Shutterstock',
  'Freepik',
  'Vecteezy',
];

export function PortfolioPage() {
  const { lang, siteData, t } = useApp();
  const [category, setCategory] = useState<PortfolioCategory>('All');
  const [platform, setPlatform] = useState<'All' | ContributorPlatform>('All');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filtered = siteData.portfolio.filter((item) => {
    const matchCategory = category === 'All' || item.category === category;
    const matchPlatform = platform === 'All' || item.platforms.includes(platform);
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.en.toLowerCase().includes(q) ||
      item.title.bn.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.toLowerCase().includes(q)) ||
      item.category.toLowerCase().includes(q);
    return matchCategory && matchPlatform && matchSearch;
  });

  const workflowSteps = [
    {
      icon: Sparkles,
      title: { en: '1. Commercial Research', bn: '১. মার্কেট ও ট্রেন্ড রিসার্চ' },
      desc: {
        en: 'Identifying high-demand concepts with clean negative space buyers actually license.',
        bn: 'ক্রেতাদের চাহিদাসম্পন্ন কনসেপ্ট ও ক্লিন ডিজাইন থিম খুঁজে বের করা।',
      },
    },
    {
      icon: Layers,
      title: { en: '2. Creation & 100% QA', bn: '২. তৈরি ও কোয়ালিটি যাচাই' },
      desc: {
        en: 'Inspecting exports at 100% zoom for crisp edges, color balance, and zero artifacts.',
        bn: '১০০% জুমে শার্পনেস, কালার ব্যালেন্স এবং নিখুঁত ফাইল কোয়ালিটি নিশ্চিত করা।',
      },
    },
    {
      icon: Tag,
      title: { en: '3. Metadata & SEO', bn: '৩. টাইটেল ও এসইও কীওয়ার্ড' },
      desc: {
        en: 'Crafting descriptive titles and 25–49 accurate buyer-intent keywords per asset.',
        bn: 'সঠিক বর্ণনামূলক টাইটেল এবং প্রাসঙ্গিক ২৫–৪৯টি কীওয়ার্ড সেট করা।',
      },
    },
    {
      icon: UploadCloud,
      title: { en: '4. Multi-Site Distribution', bn: '৪. একাধিক সাইটে আপলোড' },
      desc: {
        en: 'Submitting across Adobe Stock, Shutterstock, Freepik, and Vecteezy consistently.',
        bn: 'অ্যাডোবি স্টক, শাটারস্টক, ফ্রিপিক ও ভেক্টিজিতে নিয়মিত ডিস্ট্রিবিউট করা।',
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-300">
          <Layers className="h-3.5 w-3.5" />
          {t(UI.sections.portfolioKicker)}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl">
          {lang === 'en' ? 'Microstock & Creative Asset Portfolio' : 'মাইক্রোস্টক ও ক্রিয়েটিভ পোর্টফোলিও'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
          {lang === 'en'
            ? 'Browse curated commercial design categories prepared for Adobe Stock and global contributor marketplaces. Click any card to inspect specs, license coverage, and SEO keywords.'
            : 'অ্যাডোবি স্টক ও কন্ট্রিবিউটর সাইটের জন্য তৈরি কমার্শিয়াল ভিজ্যুয়াল ক্যাটাগরিগুলো দেখুন। যেকোনো কার্ডে ক্লিক করে স্পেকস, লাইসেন্স ও কীওয়ার্ড দেখতে পারবেন।'}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="liquid-glass mt-10 space-y-4 rounded-[26px] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(UI.common.searchPlaceholder)}
              className="w-full rounded-2xl border border-sky-500/20 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en' ? 'Platform:' : 'প্ল্যাটফর্ম:'}
            </span>
            {PLATFORMS.map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatform(plat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  platform === plat
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                    : 'liquid-pill text-[#0b162c] dark:text-[#f0f7ff]'
                }`}
              >
                {plat === 'All' ? t(UI.common.all) : plat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-sky-500/12 pt-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#0b162c] text-white dark:bg-sky-400 dark:text-[#050b18]'
                  : 'liquid-pill text-[#4a5d7a] dark:text-[#98aecb]'
              }`}
            >
              {t(CATEGORY_LABELS[cat] ?? { en: cat, bn: cat })}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <PortfolioCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </div>
      ) : (
        <div className="liquid-glass mt-10 rounded-[26px] p-12 text-center">
          <p className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
            {lang === 'en' ? 'No matching portfolio assets found' : 'কোনো ফলাফল পাওয়া যায়নি'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setPlatform('All');
              setSearch('');
            }}
            className="mt-4 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2 text-xs font-semibold text-white"
          >
            {lang === 'en' ? 'Reset Filters' : 'ফিল্টার রিসেট করুন'}
          </button>
        </div>
      )}

      {/* Contributor Workflow Section */}
      <section className="liquid-glass mt-20 rounded-[30px] p-6 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          <CheckCircle2 className="h-4 w-4" />
          {lang === 'en' ? 'MY CONTRIBUTOR WORKFLOW' : 'আমার কন্ট্রিবিউটর ওয়ার্কফ্লো'}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-3xl">
          {lang === 'en'
            ? 'How Every Asset Moves From Idea to Marketplace Approval'
            : 'প্রতিটি ফাইল যেভাবে আইডিয়া থেকে মার্কেটপ্লেসে অ্যাপ্রুভ হয়'}
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title.en}
                className="rounded-[22px] border border-white/70 bg-white/75 p-5 shadow-xs dark:border-sky-400/15 dark:bg-[#071226]/75"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                  {t(step.title)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                  {t(step.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <PortfolioModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
