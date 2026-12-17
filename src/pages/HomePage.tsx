import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  Coins,
  Layers,
  Mail,
  MessageCircle,
  Play,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  User,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ClientFeedbackSection } from '../components/ClientFeedbackSection';
import { EarningCalculator } from '../components/EarningCalculator';
import { YouTubeIcon } from '../components/Icons';
import { PortfolioCard } from '../components/PortfolioCard';
import { PortfolioModal } from '../components/PortfolioModal';
import { ProfileTiltCard } from '../components/ProfileTiltCard';
import { useApp } from '../context/useApp';
import { CATEGORY_LABELS, UI } from '../data/uiStrings';
import type { PortfolioCategory, PortfolioItem } from '../types/site';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  '3D & Abstract',
  'Vectors & Tech',
  'Backgrounds',
  'Editorial & Print',
  'Icons & Mockups',
];

export function HomePage() {
  const {
    lang,
    siteData,
    t,
    upvotedEpisodes,
    toggleEpisodeUpvote,
    notifyEmailList,
    addLaunchSubscriber,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyStatus, setNotifyStatus] = useState<'idle' | 'saved'>('idle');

  const filteredPortfolio =
    selectedCategory === 'All'
      ? siteData.portfolio
      : siteData.portfolio.filter((item) => item.category === selectedCategory);

  const handleLaunchNotify = (e: FormEvent) => {
    e.preventDefault();
    if (!notifyEmail.trim() || !notifyEmail.includes('@')) return;
    addLaunchSubscriber(notifyEmail);
    setNotifyEmail('');
    setNotifyStatus('saved');
    setTimeout(() => setNotifyStatus('idle'), 3000);
  };

  return (
    <div>
      {/* Hero Section with Top-Right Interactive 3D Mouse-Tilt Profile Card */}
      <section className="studio-grid relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                </span>
                <span>{t(siteData.profile.heroPill)}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl lg:text-[3.4rem]">
                {t(siteData.profile.heroTitle)}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-lg">
                {t(siteData.profile.heroSubtitle)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/35 active:scale-95"
                >
                  <Layers className="h-4 w-4" />
                  {t(UI.hero.primaryBtn)}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/youtube"
                  className="liquid-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#0b162c] transition-all hover:-translate-y-0.5 active:scale-95 dark:text-[#f0f7ff]"
                >
                  <Play className="h-4 w-4 fill-[#ef4444] text-[#ef4444]" />
                  {t(UI.hero.secondaryBtn)}
                </Link>
              </div>

              <div className="mt-10 border-t border-sky-500/15 pt-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#4a5d7a] dark:text-[#98aecb]">
                  {t(UI.hero.platformsLabel)}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {['Adobe Stock', 'Shutterstock', 'Freepik', 'Vecteezy', 'YouTube'].map((name) => (
                    <span
                      key={name}
                      className="liquid-pill rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProfileTiltCard />
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
        <div className="liquid-glass rounded-[30px] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-300">
                <User className="h-3.5 w-3.5" />
                {lang === 'en' ? 'ABOUT ME' : 'আমার সম্পর্কে'}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-3xl">
                {lang === 'en'
                  ? `Hi, I'm ${siteData.profile.name}`
                  : `হ্যালো, আমি ${siteData.profile.name}`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-base">
                {t(siteData.profile.aboutStory)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { en: 'Adobe Stock Contributor', bn: 'অ্যাডোবি স্টক কন্ট্রিবিউটর' },
                  { en: 'Microstock Marketplaces', bn: 'মাইক্রোস্টক মার্কেটপ্লেস' },
                  { en: 'YouTube Creator (Launching)', bn: 'ইউটিউব ক্রিয়েটর (আসছে)' },
                  { en: 'Digital Assets & Graphics', bn: 'ডিজিটাল অ্যাসেট ও গ্রাফিক্স' },
                ].map((chip) => (
                  <span
                    key={chip.en}
                    className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
                  >
                    {t(chip)}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-[24px] border border-sky-500/15 bg-white/60 p-5 dark:bg-[#071226]/70 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'Direct Contact & Collaborations' : 'সরাসরি যোগাযোগ'}
              </p>
              <a
                href={`mailto:${siteData.profile.email}`}
                className="flex items-center gap-3 rounded-2xl border border-white/75 bg-white/85 px-4 py-3 text-sm font-semibold text-[#0b162c] transition hover:border-sky-400 dark:border-sky-400/15 dark:bg-[#0b1830] dark:text-[#f0f7ff]"
              >
                <Mail className="h-4 w-4 text-sky-500" />
                <span>{siteData.profile.email}</span>
              </a>
              {siteData.profile.whatsapp && (
                <a
                  href={`https://wa.me/${siteData.profile.whatsapp.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/15 dark:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  <span>WhatsApp: {siteData.profile.whatsapp}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Bento Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {t(UI.sections.pillarsKicker)}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
            {t(UI.sections.pillarsTitle)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-base">
            {t(UI.sections.pillarsSub)}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="liquid-glass flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-cyan-500/20 text-sky-600 dark:text-sky-300">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  {lang === 'en' ? 'Active Now' : 'বর্তমানে সক্রিয়'}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Adobe Stock & Contributor Sites' : 'অ্যাডোবি স্টক ও কন্ট্রিবিউটর কাজ'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en'
                  ? 'Creating clean 3D abstracts, isometric tech graphics, gradients, and editorial assets ready for commercial licensing.'
                  : 'অ্যাডোবি স্টক ও মাইক্রোস্টক সাইটে বাণিজ্যিক ব্যবহারের জন্য থ্রি-ডি গ্রাফিক্স, ভেক্টর ও ব্যাকগ্রাউন্ড অ্যাসেট তৈরি করছি।'}
              </p>
            </div>
            <Link
              to="/portfolio"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-300"
            >
              {lang === 'en' ? 'View Asset Styles' : 'পোর্টফোলিও দেখুন'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="liquid-glass flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/12 text-[#ef4444]">
                  <YouTubeIcon className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-sky-500/15 px-3 py-1 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  {lang === 'en' ? 'Starting Soon' : 'শীঘ্রই আসছে'}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'YouTube Content & Tutorials' : 'ইউটিউব চ্যানেল ও টিউটোরিয়াল'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en'
                  ? 'Preparing Episode 01 on microstock onboarding, keyword strategy, creative tools, and honest beginner digital income.'
                  : 'অ্যাডোবি স্টক টিপস, ডিজিটাল টুলস এবং নতুনদের জন্য অনলাইন আর্নিংয়ের বাস্তব অভিজ্ঞতা নিয়ে ইউটিউব চ্যানেল শুরু করছি।'}
              </p>
            </div>
            <Link
              to="/youtube"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-300"
            >
              {lang === 'en' ? 'See Episode Slate' : 'ভিডিও পরিকল্পনা দেখুন'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="liquid-glass flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 text-blue-600 dark:text-blue-300">
                  <Coins className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-blue-500/12 px-3 py-1 text-[11px] font-bold text-blue-700 dark:text-blue-300">
                  {lang === 'en' ? 'Long-Term Focus' : 'দীর্ঘমেয়াদী লক্ষ্য'}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Online Earning Ecosystem' : 'টেকসই অনলাইন আর্নিং'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en'
                  ? 'Combining stock royalties, YouTube education, custom creator design, and digital downloads into diversified income.'
                  : 'মাইক্রোস্টক রয়্যালটি, ইউটিউব, কাস্টম ডিজাইন এবং ডিজিটাল প্রোডাক্টের সমন্বয়ে বহুমুখী আয়ের পথ তৈরি করছি।'}
              </p>
            </div>
            <Link
              to="/earning"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-300"
            >
              {lang === 'en' ? 'Explore Income Plan' : 'আয়ের পরিকল্পনা দেখুন'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                {t(UI.sections.portfolioKicker)}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
                {t(UI.sections.portfolioTitle)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-base">
                {t(UI.sections.portfolioSub)}
              </p>
            </div>

            <Link
              to="/portfolio"
              className="liquid-pill inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0b162c] transition hover:-translate-y-0.5 dark:text-[#f0f7ff]"
            >
              {t(UI.sections.viewAllPortfolio)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
                    : 'liquid-pill text-[#4a5d7a] hover:text-[#0b162c] dark:text-[#98aecb] dark:hover:text-[#f0f7ff]'
                }`}
              >
                {t(CATEGORY_LABELS[cat] ?? { en: cat, bn: cat })}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPortfolio.map((item) => (
              <PortfolioCard key={item.id} item={item} onSelect={setActiveModalItem} />
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Launchpad Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#ef4444]">
              <YouTubeIcon className="h-4 w-4" />
              {t(UI.sections.ytKicker)}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
              {t(UI.sections.ytTitle)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-base">
              {t(UI.sections.ytSub)}
            </p>

            <form
              onSubmit={handleLaunchNotify}
              className="liquid-glass mt-6 rounded-[24px] p-5"
            >
              <label
                htmlFor="home-yt-notify"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b162c] dark:text-[#f0f7ff]"
              >
                <Bell className="h-3.5 w-3.5 text-sky-500" />
                {lang === 'en'
                  ? 'Get Notified When Episode 01 Drops'
                  : 'প্রথম ভিডিও এলেই নোটিফিকেশন পান'}
              </label>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="home-yt-notify"
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'you@example.com' : 'আপনার ইমেইল লিখুন'}
                  className="flex-1 rounded-2xl border border-sky-500/20 bg-white/85 px-3.5 py-2.5 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5"
                >
                  {notifyStatus === 'saved' ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {t(UI.common.notified)}
                    </>
                  ) : (
                    t(UI.common.notifyMe)
                  )}
                </button>
              </div>
              {notifyEmailList.length > 0 && (
                <p className="mt-2.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                  {lang === 'en'
                    ? `${notifyEmailList.length} creator follower(s) saved on this browser's launch list.`
                    : `এই ব্রাউজারে ${notifyEmailList.length} জন লঞ্চ লিস্টে যুক্ত হয়েছেন।`}
                </p>
              )}
            </form>

            <Link
              to="/youtube"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-300"
            >
              {t(UI.sections.exploreYoutube)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {siteData.episodes.slice(0, 3).map((ep) => {
              const upvoted = upvotedEpisodes.includes(ep.id);
              return (
                <div
                  key={ep.id}
                  className="liquid-glass rounded-[24px] p-5 transition-all hover:-translate-y-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-0.5 font-display text-xs font-bold text-white">
                        {ep.episodeNumber}
                      </span>
                      <span className="text-xs font-semibold text-sky-600 dark:text-sky-300">
                        {t(ep.pillar)}
                      </span>
                      <span className="text-xs text-[#4a5d7a] dark:text-[#98aecb]">
                        • {ep.durationEst}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleEpisodeUpvote(ep.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                        upvoted
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'liquid-pill text-[#4a5d7a] dark:text-[#98aecb]'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      {upvoted
                        ? lang === 'en'
                          ? 'Interested ✓'
                          : 'দেখতে চাই ✓'
                        : lang === 'en'
                        ? "I'd watch"
                        : 'দেখতে চাই'}
                    </button>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                    {t(ep.title)}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(ep.summary)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Earning & Interactive Calculator */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                <TrendingUp className="h-4 w-4" />
                {t(UI.sections.earningKicker)}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
                {t(UI.sections.earningTitle)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb] sm:text-base">
                {t(UI.sections.earningSub)}
              </p>
            </div>
            <Link
              to="/earning"
              className="liquid-pill inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0b162c] transition hover:-translate-y-0.5 dark:text-[#f0f7ff]"
            >
              {t(UI.sections.openEarningHub)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <EarningCalculator />
        </div>
      </section>

      {/* Animated Foreign Clients Feedback */}
      <ClientFeedbackSection />

      {/* Guides Preview Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              <BookOpen className="h-4 w-4" />
              {t(UI.sections.guidesKicker)}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
              {t(UI.sections.guidesTitle)}
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-300"
          >
            {t(UI.sections.allGuides)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {siteData.articles.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="liquid-glass group flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-sky-600 dark:text-sky-300">{t(article.category)}</span>
                  <span className="text-[#4a5d7a] dark:text-[#98aecb]">{t(article.readTime)}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0b162c] group-hover:text-sky-600 dark:text-[#f0f7ff] dark:group-hover:text-sky-300">
                  {t(article.title)}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                  {t(article.excerpt)}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-300">
                {t(UI.sections.readMore)}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sky-Blue Startup Gradient CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 px-6 py-12 text-white shadow-2xl shadow-sky-500/25 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-cyan-300/25 blur-3xl" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                {t(siteData.profile.availability)}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                {t(UI.sections.ctaBannerTitle)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">
                {t(UI.sections.ctaBannerSub)}
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-50"
            >
              {t(UI.sections.ctaBannerBtn)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PortfolioModal item={activeModalItem} onClose={() => setActiveModalItem(null)} />
    </div>
  );
}
