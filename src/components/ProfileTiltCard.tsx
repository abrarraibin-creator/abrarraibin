import { Layers, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useApp } from '../context/useApp';
import { YouTubeIcon } from './Icons';

export function ProfileTiltCard() {
  const { lang, siteData, t } = useApp();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35, hovered: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;
    setTilt({
      rotateX,
      rotateY,
      glowX: Math.round(x * 100),
      glowY: Math.round(y * 100),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35, hovered: false });
  };

  const photoSrc =
    siteData.profile.avatarImage || siteData.profile.heroImage || '/images/hero-studio.jpg';

  return (
    <div
      className="relative mx-auto w-full max-w-[440px]"
      style={{ perspective: '1200px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid="profile-tilt-card"
    >
      {/* Ambient Sky-Blue Aura behind the Liquid Glass Card */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[38px] bg-gradient-to-tr from-sky-400/35 via-cyan-300/25 to-blue-500/30 blur-2xl transition-opacity duration-500 dark:from-sky-500/25 dark:via-cyan-400/15 dark:to-indigo-500/25"
        style={{ opacity: tilt.hovered ? 1 : 0.7 }}
      />

      {/* Interactive 3D Liquid Glass Frame */}
      <div
        className="liquid-glass relative overflow-hidden rounded-[32px] p-4 transition-transform duration-300 ease-out sm:p-5"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
            tilt.hovered ? 1.02 : 1
          })`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic Cursor Liquid Specular Reflection */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 0.85 : 0.25,
            background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.45) 0%, rgba(125,211,252,0.12) 32%, transparent 65%)`,
          }}
        />

        {/* Top Status Strip (sits above portrait so face is never covered) */}
        <div className="relative z-10 mb-3 flex items-center justify-between gap-2 px-1">
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {lang === 'en' ? 'Creator Studio' : 'ক্রিয়েটর স্টুডিও'}
          </span>

          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-[#0b162c] dark:text-[#f0f7ff]">
            <YouTubeIcon className="h-3.5 w-3.5 text-[#ef4444]" />
            {lang === 'en' ? 'YouTube Next' : 'ইউটিউব আসছে'}
          </span>
        </div>

        {/* Natural-Aspect Portrait Container (fits passport, square, or landscape without cropping) */}
        <div className="relative flex items-center justify-center overflow-hidden rounded-[24px] border border-white/65 bg-gradient-to-br from-sky-100/65 via-white/45 to-blue-100/55 p-2 shadow-inner dark:border-sky-300/20 dark:from-[#07152c] dark:via-[#0b1c3a] dark:to-[#071630]">
          <img
            src={photoSrc}
            alt={siteData.profile.name}
            className="mx-auto block h-auto max-h-[390px] w-auto max-w-full rounded-[18px] object-contain shadow-sm transition-transform duration-500 ease-out"
            style={{
              transform: tilt.hovered
                ? `scale(1.03) translate(${(tilt.glowX - 50) * -0.06}px, ${(tilt.glowY - 50) * -0.06}px)`
                : 'scale(1)',
            }}
          />
        </div>

        {/* Profile Footer Identity Bar (iOS Card Style) */}
        <div className="relative z-10 mt-4 flex items-center justify-between gap-3 px-1">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {siteData.profile.name}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
              <MapPin className="h-3.5 w-3.5 text-sky-500" />
              {t(siteData.profile.location)}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25">
              <Layers className="h-4 w-4" />
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Subtle Startup Pill Tags */}
        <div className="relative z-10 mt-3 flex flex-wrap gap-1.5 px-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
            <Sparkles className="h-3 w-3" />
            Adobe Stock Contributor
          </span>
          <span className="rounded-full bg-cyan-500/12 px-2.5 py-1 text-[11px] font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
            {lang === 'en' ? 'Online Earning' : 'অনলাইন আর্নিং'}
          </span>
        </div>
      </div>
    </div>
  );
}
