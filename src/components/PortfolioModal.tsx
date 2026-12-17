import { Check, Copy, ExternalLink, Layers, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/useApp';
import { CATEGORY_LABELS, UI } from '../data/uiStrings';
import type { ContributorPlatform, PortfolioItem } from '../types/site';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  const { lang, siteData, t } = useApp();
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const copyKeywords = async () => {
    try {
      await navigator.clipboard.writeText(item.keywords.join(', '));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const getPlatformUrl = (plat: ContributorPlatform): string | undefined => {
    const links = siteData.profile.socialLinks;
    switch (plat) {
      case 'Adobe Stock':
        return links.adobeStock || undefined;
      case 'Shutterstock':
        return links.shutterstock || undefined;
      case 'Freepik':
        return links.freepik || undefined;
      case 'Vecteezy':
        return links.vecteezy || undefined;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030916]/70 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(item.title)}
    >
      <div
        className="liquid-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI.common.close)}
          className="liquid-pill absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#0b162c] transition hover:scale-105 dark:text-[#f0f7ff]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-12">
          <div className="bg-sky-950/10 md:col-span-7">
            <img
              src={item.image}
              alt={t(item.title)}
              className="h-full max-h-[460px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                <Layers className="h-3.5 w-3.5" />
                {t(CATEGORY_LABELS[item.category] ?? { en: item.category, bn: item.category })}
              </span>

              <h3 className="mt-3 font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {t(item.title)}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                {t(item.description)}
              </p>

              <div className="mt-5 space-y-3 rounded-2xl border border-sky-500/15 bg-white/70 p-3.5 text-xs dark:bg-[#081326]/70">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(UI.common.specs)}
                  </span>
                  <span className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                    {item.specs}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-sky-500/12 pt-2.5">
                  <span className="font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(UI.common.license)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-600 dark:text-cyan-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {item.license}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]">
                    {t(UI.common.keywords)}
                  </span>
                  <button
                    type="button"
                    onClick={copyKeywords}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-300"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? t(UI.common.copied) : t(UI.common.copyTags)}
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-[#0b162c] dark:bg-sky-400/15 dark:text-[#f0f7ff]"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-sky-500/15 pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'Target Contributor Platforms' : 'কন্ট্রিবিউটর প্ল্যাটফর্ম'}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.platforms.map((plat) => {
                  const url = getPlatformUrl(plat);
                  return url ? (
                    <a
                      key={plat}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
                    >
                      {plat}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span
                      key={plat}
                      className="liquid-pill inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff]"
                    >
                      {plat}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
