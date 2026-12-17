import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { UI } from '../data/uiStrings';

export function Navbar() {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    siteData,
    t,
    adminSession,
    openAdminLogin,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogoDoubleClick = () => {
    setMobileOpen(false);
    if (adminSession) {
      navigate('/admin');
    } else {
      openAdminLogin();
    }
  };

  const navItems = [
    { to: '/', label: t(UI.nav.home), end: true },
    { to: '/portfolio', label: t(UI.nav.portfolio) },
    { to: '/youtube', label: t(UI.nav.youtube) },
    { to: '/earning', label: t(UI.nav.earning) },
    { to: '/blog', label: t(UI.nav.guides) },
    { to: '/contact', label: t(UI.nav.contact) },
  ];

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
      <div className="liquid-glass mx-auto flex h-16 max-w-7xl items-center justify-between rounded-[22px] px-4 sm:px-5">
        <Link
          to="/"
          className="group flex select-none items-center gap-2.5 text-left"
          onClick={() => setMobileOpen(false)}
          onDoubleClick={(e) => {
            e.preventDefault();
            handleLogoDoubleClick();
          }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 font-display text-sm font-bold text-white shadow-md shadow-sky-500/25 transition-transform duration-300 group-hover:scale-105">
            {siteData.profile.brandShort}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[#0b162c] dark:text-[#f0f7ff] sm:text-base">
              {siteData.profile.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[#4a5d7a] dark:text-[#98aecb] sm:block">
              {lang === 'en' ? 'Creator & Contributor' : 'ক্রিয়েটর ও কন্ট্রিবিউটর'}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500/18 to-blue-500/15 text-sky-700 shadow-xs dark:from-sky-400/20 dark:to-blue-500/20 dark:text-sky-300'
                    : 'text-[#4a5d7a] hover:bg-sky-500/8 hover:text-[#0b162c] dark:text-[#98aecb] dark:hover:bg-sky-400/10 dark:hover:text-[#f0f7ff]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language between English and Bengali"
            className="liquid-pill inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[#0b162c] transition active:scale-95 dark:text-[#f0f7ff]"
          >
            <span className={lang === 'en' ? 'text-sky-600 dark:text-sky-300' : 'opacity-60'}>
              EN
            </span>
            <span className="opacity-30">/</span>
            <span className={lang === 'bn' ? 'text-sky-600 dark:text-sky-300' : 'opacity-60'}>
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[#0b162c] transition active:scale-95 dark:text-[#f0f7ff]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/35 active:scale-95 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t(UI.nav.cta)}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[#0b162c] dark:text-[#f0f7ff] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="liquid-glass mx-auto mt-2 max-w-7xl rounded-[22px] p-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-700 dark:bg-sky-400/20 dark:text-sky-300'
                      : 'text-[#4a5d7a] hover:bg-sky-500/8 dark:text-[#98aecb]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
