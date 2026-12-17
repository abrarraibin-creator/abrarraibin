import { ArrowLeft, Calendar, Check, Clock, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { UI } from '../data/uiStrings';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, siteData, t } = useApp();
  const [copied, setCopied] = useState(false);

  const article = siteData.articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
          {lang === 'en' ? 'Guide not found' : 'গাইডটি পাওয়া যায়নি'}
        </h1>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {t(UI.common.backToGuides)}
        </Link>
      </div>
    );
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 hover:underline dark:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t(UI.common.backToGuides)}
      </Link>

      <div className="liquid-glass mt-6 rounded-[28px] p-6 sm:p-10">
        <span className="rounded-full bg-sky-500/12 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
          {t(article.category)}
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#0b162c] dark:text-[#f0f7ff] sm:text-4xl">
          {t(article.title)}
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-sky-500/15 py-3.5 text-xs text-[#4a5d7a] dark:text-[#98aecb]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
              {siteData.profile.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {t(article.readTime)}
            </span>
          </div>

          <button
            type="button"
            onClick={copyLink}
            className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold text-[#0b162c] dark:text-[#f0f7ff]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5 text-sky-500" />}
            {copied ? t(UI.common.copied) : lang === 'en' ? 'Share' : 'শেয়ার'}
          </button>
        </div>

        <p className="mt-8 rounded-2xl border-l-4 border-sky-500 bg-sky-500/8 p-5 text-base font-medium leading-relaxed text-[#0b162c] dark:text-[#f0f7ff]">
          {t(article.excerpt)}
        </p>

        <div className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading.en}>
              <h2 className="font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-2xl">
                {t(section.heading)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {t(section.body)}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-2 border-t border-sky-500/15 pt-6">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
