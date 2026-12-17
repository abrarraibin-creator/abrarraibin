import {
  Bell,
  CheckCircle2,
  Clapperboard,
  Lightbulb,
  MessageSquarePlus,
  Play,
  ThumbsUp,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { YouTubeIcon } from '../components/Icons';
import { useApp } from '../context/useApp';
import { UI } from '../data/uiStrings';
import { submitTopicSuggestion } from '../lib/api';

interface SuggestedTopic {
  id: string;
  topic: string;
  submittedAt: string;
}

const TOPIC_STORAGE_KEY = 'abrar_yt_topic_suggestions_v1';

export function YouTubePage() {
  const {
    lang,
    siteData,
    t,
    upvotedEpisodes,
    toggleEpisodeUpvote,
    notifyEmailList,
    addLaunchSubscriber,
  } = useApp();

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [topicInput, setTopicInput] = useState('');
  const [suggestions, setSuggestions] = useState<SuggestedTopic[]>(() => {
    try {
      const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SuggestedTopic[]) : [];
    } catch {
      return [];
    }
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    addLaunchSubscriber(email);
    setEmail('');
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
  };

  const handleSuggestTopic = (e: FormEvent) => {
    e.preventDefault();
    const clean = topicInput.trim();
    if (!clean) return;
    const next: SuggestedTopic[] = [
      { id: `${Date.now()}`, topic: clean, submittedAt: new Date().toLocaleDateString() },
      ...suggestions,
    ];
    setSuggestions(next);
    localStorage.setItem(TOPIC_STORAGE_KEY, JSON.stringify(next));
    void submitTopicSuggestion(clean);
    setTopicInput('');
  };

  const statusLabels = {
    scripting: { en: 'Scripting Now', bn: 'স্ক্রিপ্ট চলছে' },
    filming: { en: 'In Production', bn: 'ভিডিও তৈরি চলছে' },
    planned: { en: 'Planned Slate', bn: 'পরিকল্পিত' },
    idea: { en: 'Upcoming Idea', bn: 'আইডিয়া পর্যায়ে' },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header Banner */}
      <div className="liquid-glass grid items-center gap-10 rounded-[30px] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-[#ef4444]">
            <YouTubeIcon className="h-3.5 w-3.5" />
            {lang === 'en' ? 'CHANNEL LAUNCHPAD' : 'ইউটিউব চ্যানেল লঞ্চপ্যাড'}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl">
            {lang === 'en'
              ? 'Launching My YouTube Creator Journey'
              : 'আমার ইউটিউব চ্যানেল যাত্রা শুরু হচ্ছে'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
            {lang === 'en'
              ? "I'm preparing my channel to share practical tutorials on Adobe Stock, microstock contributor workflows, helpful creator tools, and an honest path to online earning."
              : 'অ্যাডোবি স্টক, কন্ট্রিবিউটর সাইটে কাজের নিয়ম, প্রয়োজনীয় ডিজাইন টুলস এবং বাস্তবসম্মত অনলাইন আর্নিং গাইড নিয়ে আসছে আমার নতুন ইউটিউব চ্যানেল।'}
          </p>

          {siteData.profile.socialLinks.youtube && (
            <a
              href={siteData.profile.socialLinks.youtube}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ef4444] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#dc2626]"
            >
              <Play className="h-4 w-4 fill-white" />
              {lang === 'en' ? 'Open Official YouTube Channel' : 'ইউটিউব চ্যানেল ভিজিট করুন'}
            </a>
          )}

          <form onSubmit={handleSubscribe} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Enter email for Episode 01 alert...'
                  : 'প্রথম ভিডিওর নোটিফিকেশনের জন্য ইমেইল দিন...'
              }
              className="flex-1 rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5"
            >
              {subscribed ? <CheckCircle2 className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
              {subscribed ? t(UI.common.notified) : t(UI.common.notifyMe)}
            </button>
          </form>

          {notifyEmailList.length > 0 && (
            <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
              {lang === 'en'
                ? `${notifyEmailList.length} early supporter(s) registered locally.`
                : `${notifyEmailList.length} জন লঞ্চ লিস্টে যুক্ত হয়েছেন।`}
            </p>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[24px] border border-white/60 bg-[#061224] p-2 shadow-xl dark:border-sky-400/20">
            <img
              src={siteData.profile.heroImage || '/images/hero-studio.jpg'}
              alt="YouTube Creator Setup"
              className="aspect-[16/10] w-full rounded-[18px] object-cover"
            />
            <div className="flex items-center justify-between px-3 py-3 text-xs text-white/90">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Clapperboard className="h-4 w-4 text-sky-400" />
                {lang === 'en' ? 'Season 01 • Creator Foundation' : 'সিজন ০১ • ক্রিয়েটর ফাউন্ডেশন'}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px]">
                EN + বাংলা
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Planned Episodes List */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-3xl">
              {lang === 'en' ? 'Planned Episode Lineup' : 'আসন্ন ভিডিও এপিসোড তালিকা'}
            </h2>
            <p className="mt-1.5 text-sm text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en'
                ? 'Vote on the topics you want to see filmed first.'
                : 'কোন ভিডিওটি আগে দেখতে চান তাতে ভোট দিন।'}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {siteData.episodes.map((ep) => {
            const upvoted = upvotedEpisodes.includes(ep.id);
            return (
              <div
                key={ep.id}
                className="liquid-glass flex flex-col justify-between rounded-[26px] p-6 transition hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-1 font-display text-xs font-bold text-white">
                        {ep.episodeNumber}
                      </span>
                      <span className="rounded-full bg-sky-500/12 px-3 py-1 text-[11px] font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                        {t(statusLabels[ep.status])}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                      {ep.durationEst}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                    {t(ep.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(ep.summary)}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-sky-500/12 pt-4">
                    {ep.takeaways.map((tk) => (
                      <li
                        key={tk.en}
                        className="flex items-center gap-2 text-xs font-medium text-[#0b162c] dark:text-[#f0f7ff]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                        {t(tk)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-sky-500/12 pt-4">
                  <span className="text-xs font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(ep.pillar)}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleEpisodeUpvote(ep.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      upvoted
                        ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                        : 'liquid-pill text-[#0b162c] dark:text-[#f0f7ff]'
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {upvoted
                      ? lang === 'en'
                        ? 'Voted'
                        : 'ভোট দিয়েছেন'
                      : lang === 'en'
                      ? 'Vote Topic'
                      : 'ভোট দিন'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Suggest a Video Topic Box */}
      <section className="liquid-glass mt-14 rounded-[28px] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          <Lightbulb className="h-4 w-4" />
          {lang === 'en' ? 'COMMUNITY TOPIC BOARD' : 'ভিডিও টপিক পরামর্শ'}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
          {lang === 'en'
            ? 'What Tutorial Should I Make First?'
            : 'প্রথমে কোন বিষয়ে ভিডিও দেখতে চান?'}
        </h2>

        <form onSubmit={handleSuggestTopic} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'e.g., How to withdraw Adobe Stock earnings from Bangladesh'
                : 'যেমন: বাংলাদেশ থেকে অ্যাডোবি স্টক পেমেন্ট তোলার নিয়ম'
            }
            className="flex-1 rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5"
          >
            <MessageSquarePlus className="h-4 w-4" />
            {lang === 'en' ? 'Submit Topic' : 'টপিক যোগ করুন'}
          </button>
        </form>

        {suggestions.length > 0 && (
          <div className="mt-5 space-y-2">
            {suggestions.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm dark:border-sky-400/15 dark:bg-[#071226]/75"
              >
                <span className="font-medium text-[#0b162c] dark:text-[#f0f7ff]">{item.topic}</span>
                <span className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                  {item.submittedAt}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
