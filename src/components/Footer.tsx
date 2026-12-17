import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { UI } from '../data/uiStrings';
import { YouTubeIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { lang, siteData, t } = useApp();
  const { profile } = siteData;

  const platformBadges = [
    { name: 'Adobe Stock', url: profile.socialLinks.adobeStock },
    { name: 'Shutterstock', url: profile.socialLinks.shutterstock },
    { name: 'Freepik', url: profile.socialLinks.freepik },
    { name: 'Vecteezy', url: profile.socialLinks.vecteezy },
  ];

  return (
    <footer className="mt-8 border-t border-sky-500/15 bg-white/45 backdrop-blur-xl dark:border-sky-400/15 dark:bg-[#070f20]/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 font-display text-sm font-bold text-white shadow-md shadow-sky-500/25">
                {profile.brandShort}
              </span>
              <span className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {profile.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
              {t(profile.aboutStory)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {profile.socialLinks.youtube ? (
                <a
                  href={profile.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b162c] transition hover:border-sky-400 dark:text-[#f0f7ff]"
                >
                  <YouTubeIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                  YouTube
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ) : (
                <Link
                  to="/youtube"
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b162c] transition hover:border-sky-400 dark:text-[#f0f7ff]"
                >
                  <YouTubeIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                  {lang === 'en' ? 'YouTube (Launching)' : 'ইউটিউব (আসছে)'}
                </Link>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b162c] transition hover:border-sky-400 dark:text-[#f0f7ff]"
              >
                <Mail className="h-3.5 w-3.5 text-sky-500" />
                {profile.email}
              </a>
              {profile.whatsapp && (
                <a
                  href={`https://wa.me/${profile.whatsapp.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:border-emerald-400 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                  {profile.whatsapp}
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en' ? 'Explore' : 'পেজসমূহ'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/portfolio"
                  className="text-[#0b162c] transition hover:text-sky-600 dark:text-[#f0f7ff] dark:hover:text-sky-300"
                >
                  {t(UI.nav.portfolio)}
                </Link>
              </li>
              <li>
                <Link
                  to="/youtube"
                  className="text-[#0b162c] transition hover:text-sky-600 dark:text-[#f0f7ff] dark:hover:text-sky-300"
                >
                  {t(UI.nav.youtube)}
                </Link>
              </li>
              <li>
                <Link
                  to="/earning"
                  className="text-[#0b162c] transition hover:text-sky-600 dark:text-[#f0f7ff] dark:hover:text-sky-300"
                >
                  {t(UI.nav.earning)}
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-[#0b162c] transition hover:text-sky-600 dark:text-[#f0f7ff] dark:hover:text-sky-300"
                >
                  {t(UI.nav.guides)}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#0b162c] transition hover:text-sky-600 dark:text-[#f0f7ff] dark:hover:text-sky-300"
                >
                  {t(UI.nav.contact)}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en' ? 'Contributor Marketplaces' : 'কন্ট্রিবিউটর প্ল্যাটফর্ম'}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {platformBadges.map((plat) =>
                plat.url ? (
                  <a
                    key={plat.name}
                    href={plat.url}
                    target="_blank"
                    rel="noreferrer"
                    className="liquid-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#0b162c] transition hover:border-sky-400 dark:text-[#f0f7ff]"
                  >
                    {plat.name}
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ) : (
                  <Link
                    key={plat.name}
                    to="/earning"
                    className="liquid-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#0b162c] transition hover:border-sky-400 dark:text-[#f0f7ff]"
                  >
                    {plat.name}
                  </Link>
                )
              )}
            </div>

            <div className="liquid-glass mt-6 rounded-[20px] p-4">
              <p className="text-xs font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                {t(profile.tagline)}
              </p>
              <p className="mt-1 text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                {t(profile.availability)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-sky-500/12 pt-6 text-xs text-[#4a5d7a] dark:border-sky-400/15 dark:text-[#98aecb] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {profile.name}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'সর্বস্বত্ব সংরক্ষিত।'}
          </p>
          <p>{t(profile.location)}</p>
        </div>
      </div>
    </footer>
  );
}
