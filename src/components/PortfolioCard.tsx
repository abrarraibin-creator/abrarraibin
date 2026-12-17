import { ArrowUpRight, Eye } from 'lucide-react';
import { useApp } from '../context/useApp';
import { CATEGORY_LABELS, UI } from '../data/uiStrings';
import type { PortfolioItem } from '../types/site';

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}

export function PortfolioCard({ item, onSelect }: PortfolioCardProps) {
  const { t } = useApp();

  return (
    <article
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="liquid-glass group flex cursor-pointer flex-col overflow-hidden rounded-[26px] transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-500/15"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[24px] bg-sky-950/10">
        <img
          src={item.image}
          alt={t(item.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051226]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="liquid-pill absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
          {t(CATEGORY_LABELS[item.category] ?? { en: item.category, bn: item.category })}
        </span>
        <span className="liquid-pill absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-[#0b162c] opacity-0 transition-all duration-300 group-hover:opacity-100 dark:text-[#f0f7ff]">
          <Eye className="h-3.5 w-3.5 text-sky-500" />
          {t(UI.common.inspect)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#0b162c] transition-colors group-hover:text-sky-600 dark:text-[#f0f7ff] dark:group-hover:text-sky-300">
              {t(item.title)}
            </h3>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#4a5d7a] opacity-55 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-500 group-hover:opacity-100 dark:text-[#98aecb]" />
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
            {t(item.description)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-sky-500/12 pt-3">
          {item.platforms.map((plat) => (
            <span
              key={plat}
              className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
            >
              {plat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
