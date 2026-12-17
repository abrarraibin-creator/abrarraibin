import { createContext, useContext } from 'react';
import type { AdminSession, BackendHealth } from '../lib/api';
import type { Language, LocalizedText, SiteConfigData } from '../types/site';

export interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  siteData: SiteConfigData;
  updateSiteData: (next: SiteConfigData) => void;
  saveSiteToCloudflare: (next: SiteConfigData) => Promise<{ ok: boolean; error?: string }>;
  resetSiteData: () => Promise<{ ok: boolean; error?: string }>;
  t: (text: LocalizedText) => string;
  upvotedEpisodes: string[];
  episodeVoteCounts: Record<string, number>;
  toggleEpisodeUpvote: (id: string) => void;
  notifyEmailList: string[];
  addLaunchSubscriber: (email: string) => void;
  adminSession: AdminSession | null;
  setAdminSession: (session: AdminSession | null) => void;
  logoutAdmin: () => void;
  adminLoginOpen: boolean;
  openAdminLogin: () => void;
  closeAdminLogin: () => void;
  backendHealth: BackendHealth;
  refreshBackendHealth: () => Promise<BackendHealth>;
  cloudLastSynced: string | null;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
