import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_SITE_DATA } from '../data/siteData';
import {
  checkBackendHealth,
  fetchEpisodeVotes,
  fetchRemoteSiteData,
  saveRemoteSiteData,
  submitLaunchSubscriber,
  toggleRemoteEpisodeVote,
  verifyAdminSession,
  type AdminSession,
  type BackendHealth,
} from '../lib/api';
import type { Language, LocalizedText, SiteConfigData } from '../types/site';
import { AppContext } from './useApp';

const STORAGE_KEYS = {
  lang: 'abrar_site_lang_v1',
  theme: 'abrar_site_theme_v1',
  data: 'abrar_site_config_v1',
  upvotes: 'abrar_yt_upvotes_v1',
  subscribers: 'abrar_yt_launch_list_v1',
  adminSession: 'abrar_admin_session_v1',
};

function mergeSiteData(parsed: Partial<SiteConfigData> | null | undefined): SiteConfigData {
  if (!parsed || !parsed.profile || !Array.isArray(parsed.portfolio)) {
    return DEFAULT_SITE_DATA;
  }
  return {
    ...DEFAULT_SITE_DATA,
    ...parsed,
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : DEFAULT_SITE_DATA.testimonials,
    profile: {
      ...DEFAULT_SITE_DATA.profile,
      ...parsed.profile,
      socialLinks: {
        ...DEFAULT_SITE_DATA.profile.socialLinks,
        ...(parsed.profile.socialLinks || {}),
      },
    },
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'bn' ? 'bn' : 'en';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [siteData, setSiteData] = useState<SiteConfigData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.data);
      if (saved) {
        return mergeSiteData(JSON.parse(saved) as Partial<SiteConfigData>);
      }
    } catch {
      // Fallback to default
    }
    return DEFAULT_SITE_DATA;
  });

  const [cloudLastSynced, setCloudLastSynced] = useState<string | null>(null);

  const [upvotedEpisodes, setUpvotedEpisodes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.upvotes);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [episodeVoteCounts, setEpisodeVoteCounts] = useState<Record<string, number>>({});

  const [notifyEmailList, setNotifyEmailList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.subscribers);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [adminSession, setAdminSessionState] = useState<AdminSession | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.adminSession);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as AdminSession;
      if (!parsed.token || !parsed.expiresAt || Date.now() > parsed.expiresAt) {
        localStorage.removeItem(STORAGE_KEYS.adminSession);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const [adminLoginOpen, setAdminLoginOpen] = useState(false);

  const [backendHealth, setBackendHealth] = useState<BackendHealth>({
    reachable: false,
    database: 'checking',
    adminConfigured: false,
    cloudinaryConfigured: false,
    cloudinaryCloudName: '',
  });

  const refreshBackendHealth = useCallback(async () => {
    const health = await checkBackendHealth();
    setBackendHealth(health);
    return health;
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Hydrate live site data & backend health from Cloudflare Worker D1 on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [health, remote, votes] = await Promise.all([
        checkBackendHealth(),
        fetchRemoteSiteData(),
        fetchEpisodeVotes(),
      ]);
      if (!active) return;
      setBackendHealth(health);
      if (remote?.data) {
        const merged = mergeSiteData(remote.data);
        setSiteData(merged);
        localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(merged));
        setCloudLastSynced(remote.updatedAt);
      }
      if (votes) {
        setEpisodeVoteCounts(votes);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Re-verify stored admin session against Cloudflare Worker if reachable
  useEffect(() => {
    if (!adminSession || !backendHealth.reachable) return;
    let active = true;
    verifyAdminSession(adminSession.token).then((status) => {
      if (active && status === 'invalid') {
        setAdminSessionState(null);
        localStorage.removeItem(STORAGE_KEYS.adminSession);
      }
    });
    return () => {
      active = false;
    };
  }, [adminSession, backendHealth.reachable]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'bn' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const setAdminSession = (session: AdminSession | null) => {
    setAdminSessionState(session);
    if (session) {
      localStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.adminSession);
    }
  };

  const logoutAdmin = () => setAdminSession(null);

  const updateSiteData = (next: SiteConfigData) => {
    setSiteData(next);
    localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(next));
  };

  const saveSiteToCloudflare = async (
    next: SiteConfigData
  ): Promise<{ ok: boolean; error?: string }> => {
    updateSiteData(next);
    if (!adminSession?.token) {
      return { ok: false, error: 'Admin session missing. Please log in again.' };
    }
    const res = await saveRemoteSiteData(next, adminSession.token);
    if (res.ok && res.updatedAt) {
      setCloudLastSynced(res.updatedAt);
    }
    return res;
  };

  const resetSiteData = async (): Promise<{ ok: boolean; error?: string }> => {
    setSiteData(DEFAULT_SITE_DATA);
    localStorage.removeItem(STORAGE_KEYS.data);
    if (adminSession?.token && backendHealth.reachable) {
      return saveSiteToCloudflare(DEFAULT_SITE_DATA);
    }
    return { ok: true };
  };

  const t = (text: LocalizedText) => text[lang] || text.en;

  const toggleEpisodeUpvote = (id: string) => {
    const already = upvotedEpisodes.includes(id);
    setUpvotedEpisodes((prev) => {
      const next = already ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEYS.upvotes, JSON.stringify(next));
      return next;
    });
    void toggleRemoteEpisodeVote(id, already ? -1 : 1).then((count) => {
      if (typeof count === 'number') {
        setEpisodeVoteCounts((prev) => ({ ...prev, [id]: count }));
      }
    });
  };

  const addLaunchSubscriber = (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    setNotifyEmailList((prev) => {
      if (prev.includes(clean)) return prev;
      const next = [...prev, clean];
      localStorage.setItem(STORAGE_KEYS.subscribers, JSON.stringify(next));
      return next;
    });
    void submitLaunchSubscriber(clean);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        siteData,
        updateSiteData,
        saveSiteToCloudflare,
        resetSiteData,
        t,
        upvotedEpisodes,
        episodeVoteCounts,
        toggleEpisodeUpvote,
        notifyEmailList,
        addLaunchSubscriber,
        adminSession,
        setAdminSession,
        logoutAdmin,
        adminLoginOpen,
        openAdminLogin: () => setAdminLoginOpen(true),
        closeAdminLogin: () => setAdminLoginOpen(false),
        backendHealth,
        refreshBackendHealth,
        cloudLastSynced,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
