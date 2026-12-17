import { Globe, Pause, Play, Quote, Star } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/useApp';
import type { ClientFeedback } from '../types/site';

function FeedbackCard({ item, lang }: { item: ClientFeedback; lang: 'en' | 'bn' }) {
  const stars = Math.max(1, Math.min(5, Math.round(item.rating)));
  const feedbackText = lang === 'bn' ? item.feedback.bn : item.feedback.en;
  const roleText = lang === 'bn' ? item.clientRole.bn : item.clientRole.en;

  return (
    <article className="liquid-glass flex w-[320px] shrink-0 flex-col justify-between rounded-[26px] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/60 sm:w-[360px]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'
                }`}
              />
            ))}
            <span className="ml-1.5 text-xs font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {item.rating.toFixed(1)}
            </span>
          </div>

          <span className="rounded-full bg-sky-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
            {item.projectTag}
          </span>
        </div>

        <div className="mt-4 flex items-start gap-2">
          <Quote className="mt-0.5 h-4 w-4 shrink-0 text-sky-400 opacity-80" />
          <p className="text-sm leading-relaxed text-[#0b162c] dark:text-[#e6f0ff]">
            {feedbackText}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-sky-500/12 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={item.avatar || '/images/clients/client-us.svg'}
            alt={item.clientName}
            className="h-11 w-11 rounded-2xl border border-white/70 object-cover shadow-xs dark:border-sky-300/20"
          />
          <div>
            <h3 className="font-display text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {item.clientName}
            </h3>
            <p className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">{roleText}</p>
          </div>
        </div>

        <span className="liquid-pill inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
          <span>{item.countryFlag}</span>
          <span>{item.country}</span>
        </span>
      </div>
    </article>
  );
}

export function ClientFeedbackSection() {
  const { lang, siteData } = useApp();
  const [paused, setPaused] = useState(false);

  const items = siteData.testimonials || [];
  if (items.length === 0) return null;

  // Duplicate list for seamless infinite loop marquee
  const marqueeList = [...items, ...items];

  return (
    <section className="overflow-hidden py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              <Globe className="h-4 w-4" />
              {lang === 'en' ? 'GLOBAL CLIENT FEEDBACK' : 'বিদেশি ক্লায়েন্টদের মতামত'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
              {lang === 'en'
                ? 'Trusted by International Creators & Teams'
                : 'আন্তর্জাতিক ক্লায়েন্টদের প্রশংসা ও রেটিং'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en'
                ? 'Verified reviews across design packs, stock visuals, and creative collaborations — hover any card to pause.'
                : 'কমার্শিয়াল ভিজ্যুয়াল, ডিজাইন অ্যাসেট এবং কোলাবরেশন নিয়ে আন্তর্জাতিক ক্লায়েন্টদের অভিজ্ঞতা ও ৫-স্টার ফিডব্যাক।'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="liquid-pill inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-4 py-2 text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff] sm:self-auto"
          >
            {paused ? <Play className="h-3.5 w-3.5 text-sky-500" /> : <Pause className="h-3.5 w-3.5 text-sky-500" />}
            {paused
              ? lang === 'en'
                ? 'Resume Animation'
                : 'অ্যানিমেশন চালু'
              : lang === 'en'
              ? 'Pause Animation'
              : 'অ্যানিমেশন থামান'}
          </button>
        </div>
      </div>

      {/* Smooth Infinite Animated Marquee Track */}
      <div className="relative mt-9">
        <div className={`animate-testimonial-marquee gap-5 px-4 ${paused ? 'paused' : ''}`}>
          {marqueeList.map((item, idx) => (
            <FeedbackCard key={`${item.id}-${idx}`} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
