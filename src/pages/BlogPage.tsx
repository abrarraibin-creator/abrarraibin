import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { UI } from '../data/uiStrings';

export function BlogPage() {
  const { lang, siteData, t } = useApp();
  const [query, setQuery] = useState('');

  const filtered = siteData.articles.filter((article) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      article.title.en.toLowerCase().includes(q) ||
      article.title.bn.toLowerCase().includes(q) ||
      article.excerpt.en.toLowerCase().includes(q) ||
      article.excerpt.bn.toLowerCase().includes(q) ||
      article.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-300">
          <BookOpen className="h-3.5 w-3.5" />
          {t(UI.sections.guidesKicker)}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl">
          {lang === 'en'
            ? 'Creator Notes, Stock Guides & Tutorials'
            : 'ক্রিয়েটর নোটস, স্টক গাইড ও টিউটোরিয়াল'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
          {lang === 'en'
            ? 'Practical field notes on getting approved on Adobe Stock, building a YouTube workflow, and developing sustainable online earning habits.'
            : 'অ্যাডোবি স্টক ফাইল অ্যাপ্রুভাল, ইউটিউব চ্যানেল শুরুর পরিকল্পনা এবং অনলাইন আর্নিংয়ের বাস্তব অভিজ্ঞতা নিয়ে লেখা আর্টিকেলসমূহ।'}
        </p>

        <div className="relative mt-8 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI.common.searchPlaceholder)}
            className="w-full rounded-2xl border border-sky-500/20 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            to={`/blog/${article.slug}`}
            className="liquid-glass group flex flex-col justify-between rounded-[26px] p-6 transition hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-sky-600 dark:text-sky-300">{t(article.category)}</span>
                <span className="text-[#4a5d7a] dark:text-[#98aecb]">{t(article.readTime)}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[#0b162c] group-hover:text-sky-600 dark:text-[#f0f7ff] dark:group-hover:text-sky-300">
                {t(article.title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {t(article.excerpt)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-300">
              {t(UI.sections.readMore)}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
