import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Cloud,
  Coins,
  Download,
  Globe,
  Inbox,
  Layers,
  Lock,
  LogOut,
  PlusCircle,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  User,
  Video,
} from 'lucide-react';
import { useCallback, useState, type FormEvent } from 'react';
import { CloudinaryImageField } from '../components/CloudinaryImageField';
import { useApp } from '../context/useApp';
import {
  DEFAULT_CLOUDINARY_CLOUD_NAME,
  DEFAULT_CLOUDINARY_UPLOAD_PRESET,
  deleteAdminInboxItem,
  fetchAdminInbox,
  type AdminInboxData,
} from '../lib/api';
import type {
  BlogArticle,
  ClientFeedback,
  ContributorPlatform,
  PortfolioItem,
  SiteConfigData,
  YouTubeEpisode,
} from '../types/site';

type AdminTab = 'profile' | 'portfolio' | 'feedback' | 'youtube' | 'earning' | 'blog' | 'inbox';

const CLOUDINARY_UNSIGNED_STORAGE = 'abrar_cloudinary_unsigned_v1';
const ALL_PLATFORMS: ContributorPlatform[] = ['Adobe Stock', 'Shutterstock', 'Freepik', 'Vecteezy'];
const ALL_CATEGORIES: PortfolioItem['category'][] = [
  '3D & Abstract',
  'Vectors & Tech',
  'Backgrounds',
  'Editorial & Print',
  'Icons & Mockups',
];

export function AdminPage() {
  const {
    lang,
    siteData,
    saveSiteToCloudflare,
    resetSiteData,
    adminSession,
    logoutAdmin,
    openAdminLogin,
    backendHealth,
    refreshBackendHealth,
    cloudLastSynced,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('profile');
  const [editedDraft, setEditedDraft] = useState<SiteConfigData | null>(null);
  const draft = editedDraft ?? siteData;
  const setDraft = (next: SiteConfigData) => setEditedDraft(next);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [unsignedConfig, setUnsignedConfig] = useState<{ cloudName: string; uploadPreset: string }>(
    () => {
      try {
        const saved = localStorage.getItem(CLOUDINARY_UNSIGNED_STORAGE);
        return saved
          ? (JSON.parse(saved) as { cloudName: string; uploadPreset: string })
          : {
              cloudName: DEFAULT_CLOUDINARY_CLOUD_NAME,
              uploadPreset: DEFAULT_CLOUDINARY_UPLOAD_PRESET,
            };
      } catch {
        return {
          cloudName: DEFAULT_CLOUDINARY_CLOUD_NAME,
          uploadPreset: DEFAULT_CLOUDINARY_UPLOAD_PRESET,
        };
      }
    }
  );

  // New Portfolio form
  const [newAsset, setNewAsset] = useState<{
    titleEn: string;
    titleBn: string;
    category: PortfolioItem['category'];
    platforms: ContributorPlatform[];
    image: string;
    specs: string;
    license: string;
    keywords: string;
    descEn: string;
    descBn: string;
  }>({
    titleEn: '',
    titleBn: '',
    category: '3D & Abstract',
    platforms: ['Adobe Stock', 'Freepik'],
    image: '',
    specs: '4000 × 3000 px • Commercial JPG',
    license: 'Standard & Extended Commercial',
    keywords: 'microstock, commercial, abstract, background',
    descEn: '',
    descBn: '',
  });

  // New Episode form
  const [newEp, setNewEp] = useState<{
    episodeNumber: string;
    titleEn: string;
    titleBn: string;
    pillarEn: string;
    pillarBn: string;
    status: YouTubeEpisode['status'];
    durationEst: string;
    summaryEn: string;
    summaryBn: string;
  }>({
    episodeNumber: 'EP 05',
    titleEn: '',
    titleBn: '',
    pillarEn: 'Microstock Journey',
    pillarBn: 'মাইক্রোস্টক যাত্রা',
    status: 'planned',
    durationEst: '10–12 min',
    summaryEn: '',
    summaryBn: '',
  });

  // New Blog Article form
  const [newPost, setNewPost] = useState({
    slug: '',
    titleEn: '',
    titleBn: '',
    categoryEn: 'Creator Guide',
    categoryBn: 'ক্রিয়েটর গাইড',
    readTimeEn: '4 min read',
    readTimeBn: '৪ মিনিট পাঠ',
    excerptEn: '',
    excerptBn: '',
    headingEn: '',
    headingBn: '',
    bodyEn: '',
    bodyBn: '',
    tags: 'Adobe Stock, YouTube',
  });

  // New Client Feedback form
  const [newFeedback, setNewFeedback] = useState({
    clientName: '',
    roleEn: 'Creative Director',
    roleBn: 'ক্রিয়েটিভ ডিরেক্টর',
    country: 'United States',
    countryFlag: '🇺🇸',
    avatar: '',
    rating: 5,
    projectTag: 'Custom Design',
    feedbackEn: '',
    feedbackBn: '',
  });

  // Inbox state
  const [inbox, setInbox] = useState<AdminInboxData | null>(null);
  const [loadingInbox, setLoadingInbox] = useState(false);

  const loadInbox = useCallback(async () => {
    if (!adminSession?.token) return;
    setLoadingInbox(true);
    const data = await fetchAdminInbox(adminSession.token);
    setInbox(data);
    setLoadingInbox(false);
  }, [adminSession]);

  if (!adminSession) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="liquid-glass rounded-[30px] p-8 shadow-xl">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25">
            <Lock className="h-6 w-6" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
            {lang === 'en' ? 'Admin Authentication Required' : 'অ্যাডমিন লগইন প্রয়োজন'}
          </h1>
          <p className="mt-2 text-sm text-[#4a5d7a] dark:text-[#98aecb]">
            {lang === 'en'
              ? 'Sign in with your Gmail & Password to manage site content, Cloudinary media, and Cloudflare data.'
              : 'সাইটের সবকিছু এডিট করতে, Cloudinary ছবি আপলোড ও Cloudflare ডেটা ম্যানেজ করতে আপনার Gmail ও পাসওয়ার্ড দিয়ে লগইন করুন।'}
          </p>
          <button
            type="button"
            onClick={openAdminLogin}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5"
          >
            <ShieldCheck className="h-4 w-4" />
            {lang === 'en' ? 'Login with Gmail & Password' : 'Gmail ও পাসওয়ার্ড দিয়ে লগইন করুন'}
          </button>
        </div>
      </div>
    );
  }

  const showToast = (type: 'ok' | 'err', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handlePublish = async (nextDraft: SiteConfigData = draft) => {
    setSaving(true);
    const res = await saveSiteToCloudflare(nextDraft);
    setSaving(false);
    if (res.ok) {
      setEditedDraft(null);
      showToast(
        'ok',
        lang === 'en'
          ? 'Published live to Cloudflare D1 database!'
          : 'পরিবর্তনগুলো সফলভাবে Cloudflare D1-এ সেভ হয়েছে!'
      );
    } else {
      showToast(
        'err',
        res.error ||
          (lang === 'en'
            ? 'Saved locally, but Cloudflare sync failed.'
            : 'লোকালি সেভ হয়েছে, তবে Cloudflare-এ সিঙ্ক হয়নি।')
      );
    }
  };

  const handleSaveUnsignedConfig = () => {
    localStorage.setItem(CLOUDINARY_UNSIGNED_STORAGE, JSON.stringify(unsignedConfig));
    showToast(
      'ok',
      lang === 'en' ? 'Cloudinary preset settings saved.' : 'Cloudinary সেটিংস সেভ হয়েছে।'
    );
  };

  const handleAddPortfolio = async (e: FormEvent) => {
    e.preventDefault();
    if (!newAsset.titleEn.trim()) return;
    const item: PortfolioItem = {
      id: `ast-${Date.now()}`,
      title: {
        en: newAsset.titleEn.trim(),
        bn: newAsset.titleBn.trim() || newAsset.titleEn.trim(),
      },
      category: newAsset.category,
      platforms: newAsset.platforms.length > 0 ? newAsset.platforms : ['Adobe Stock'],
      image: newAsset.image.trim() || '/images/portfolio-abstract-3d.jpg',
      specs: newAsset.specs.trim() || '4000 × 3000 px',
      license: newAsset.license.trim() || 'Standard & Extended Commercial',
      keywords: newAsset.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      description: {
        en: newAsset.descEn.trim() || 'Commercial digital asset created by Md Abrar Raibin.',
        bn: newAsset.descBn.trim() || 'Md Abrar Raibin-এর তৈরি কমার্শিয়াল ডিজিটাল অ্যাসেট।',
      },
      featured: true,
    };
    const next = { ...draft, portfolio: [item, ...draft.portfolio] };
    setDraft(next);
    setNewAsset({
      ...newAsset,
      titleEn: '',
      titleBn: '',
      image: '',
      descEn: '',
      descBn: '',
    });
    await handlePublish(next);
  };

  const handleAddEpisode = async (e: FormEvent) => {
    e.preventDefault();
    if (!newEp.titleEn.trim()) return;
    const ep: YouTubeEpisode = {
      id: `ep-${Date.now()}`,
      episodeNumber: newEp.episodeNumber.trim() || 'EP NEW',
      title: {
        en: newEp.titleEn.trim(),
        bn: newEp.titleBn.trim() || newEp.titleEn.trim(),
      },
      pillar: {
        en: newEp.pillarEn.trim() || 'YouTube',
        bn: newEp.pillarBn.trim() || 'ইউটিউব',
      },
      status: newEp.status,
      durationEst: newEp.durationEst.trim() || '10 min',
      summary: {
        en: newEp.summaryEn.trim() || 'Upcoming episode.',
        bn: newEp.summaryBn.trim() || 'আসন্ন ভিডিও পর্ব।',
      },
      takeaways: [{ en: 'Actionable workflow guide', bn: 'কার্যকর ওয়ার্কফ্লো গাইড' }],
    };
    const next = { ...draft, episodes: [...draft.episodes, ep] };
    setDraft(next);
    setNewEp({ ...newEp, titleEn: '', titleBn: '', summaryEn: '', summaryBn: '' });
    await handlePublish(next);
  };

  const handleAddArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!newPost.titleEn.trim()) return;
    const slug = (
      newPost.slug.trim() ||
      newPost.titleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    ) || `guide-${Date.now()}`;

    const article: BlogArticle = {
      slug,
      title: { en: newPost.titleEn.trim(), bn: newPost.titleBn.trim() || newPost.titleEn.trim() },
      category: { en: newPost.categoryEn.trim(), bn: newPost.categoryBn.trim() },
      readTime: { en: newPost.readTimeEn.trim(), bn: newPost.readTimeBn.trim() },
      publishedDate: new Date().toISOString().slice(0, 10),
      excerpt: {
        en: newPost.excerptEn.trim() || newPost.bodyEn.slice(0, 120),
        bn: newPost.excerptBn.trim() || newPost.bodyBn.slice(0, 120) || newPost.excerptEn.trim(),
      },
      tags: newPost.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      sections: [
        {
          heading: {
            en: newPost.headingEn.trim() || 'Key Insights',
            bn: newPost.headingBn.trim() || 'মূল আলোচনা',
          },
          body: {
            en: newPost.bodyEn.trim() || newPost.excerptEn.trim(),
            bn: newPost.bodyBn.trim() || newPost.excerptBn.trim() || newPost.bodyEn.trim(),
          },
        },
      ],
    };

    const next = { ...draft, articles: [article, ...draft.articles] };
    setDraft(next);
    setNewPost({
      ...newPost,
      slug: '',
      titleEn: '',
      titleBn: '',
      excerptEn: '',
      excerptBn: '',
      headingEn: '',
      headingBn: '',
      bodyEn: '',
      bodyBn: '',
    });
    await handlePublish(next);
  };

  const handleAddFeedback = async (e: FormEvent) => {
    e.preventDefault();
    if (!newFeedback.clientName.trim() || !newFeedback.feedbackEn.trim()) return;
    const item: ClientFeedback = {
      id: `fb-${Date.now()}`,
      clientName: newFeedback.clientName.trim(),
      clientRole: {
        en: newFeedback.roleEn.trim() || 'Client',
        bn: newFeedback.roleBn.trim() || newFeedback.roleEn.trim() || 'ক্লায়েন্ট',
      },
      country: newFeedback.country.trim() || 'Global',
      countryFlag: newFeedback.countryFlag.trim() || '🌍',
      avatar: newFeedback.avatar.trim() || '/images/clients/client-us.svg',
      rating: Math.max(1, Math.min(5, Number(newFeedback.rating) || 5)),
      projectTag: newFeedback.projectTag.trim() || 'Creative Work',
      feedback: {
        en: newFeedback.feedbackEn.trim(),
        bn: newFeedback.feedbackBn.trim() || newFeedback.feedbackEn.trim(),
      },
    };
    const next = { ...draft, testimonials: [item, ...(draft.testimonials || [])] };
    setDraft(next);
    setNewFeedback({
      ...newFeedback,
      clientName: '',
      avatar: '',
      feedbackEn: '',
      feedbackBn: '',
    });
    await handlePublish(next);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'abrar-site-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = async () => {
    const res = await resetSiteData();
    setEditedDraft(null);
    if (res.ok) {
      showToast('ok', lang === 'en' ? 'Reset to default content.' : 'ডিফল্ট ডেটায় রিসেট হয়েছে।');
    } else {
      showToast('err', res.error || 'Reset failed.');
    }
  };

  const tabs: { id: AdminTab; label: string; icon: typeof User }[] = [
    { id: 'profile', label: lang === 'en' ? 'Profile & Hero' : 'প্রোফাইল ও হিরো', icon: User },
    { id: 'portfolio', label: lang === 'en' ? 'Portfolio & Media' : 'পোর্টফোলিও ও ছবি', icon: Layers },
    { id: 'feedback', label: lang === 'en' ? 'Client Feedback' : 'ক্লায়েন্ট ফিডব্যাক', icon: Globe },
    { id: 'youtube', label: lang === 'en' ? 'YouTube Slate' : 'ইউটিউব', icon: Video },
    { id: 'earning', label: lang === 'en' ? 'Earning & Sites' : 'আর্নিং ও সাইট', icon: Coins },
    { id: 'blog', label: lang === 'en' ? 'Guides / Blog' : 'ব্লগ গাইড', icon: BookOpen },
    { id: 'inbox', label: lang === 'en' ? 'Inbox & Cloud' : 'ইনবক্স ও ক্লাউড', icon: Inbox },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Admin Header */}
      <div className="liquid-glass flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-400/20 dark:text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {adminSession.email}
            </span>
            <span className="liquid-pill inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
              <Cloud className="h-3 w-3 text-sky-500" />
              {backendHealth.reachable
                ? cloudLastSynced
                  ? `D1 Synced (${new Date(cloudLastSynced).toLocaleDateString()})`
                  : 'Cloudflare D1 Connected'
                : 'Cloudflare Offline'}
            </span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
            {lang === 'en' ? 'Master Admin Control Panel' : 'মাস্টার অ্যাডমিন কন্ট্রোল প্যানেল'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handlePublish(draft)}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving
              ? lang === 'en'
                ? 'Publishing...'
                : 'পাবলিশ হচ্ছে...'
              : lang === 'en'
              ? 'Save & Publish All'
              : 'সব পরিবর্তন পাবলিশ করুন'}
          </button>

          <button
            type="button"
            onClick={logoutAdmin}
            className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-[#4a5d7a] hover:text-red-500 dark:text-[#98aecb]"
          >
            <LogOut className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Logout' : 'লগআউট'}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${
            statusMsg.type === 'ok'
              ? 'border-[#0d9488]/30 bg-[#0d9488]/10 text-[#0d9488]'
              : 'border-[#ef4444]/30 bg-[#ef4444]/10 text-[#dc2626]'
          }`}
        >
          {statusMsg.type === 'ok' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                if (item.id === 'inbox') {
                  void loadInbox();
                }
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
                  : 'liquid-pill text-[#4a5d7a] dark:text-[#98aecb]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile & Hero */}
      {tab === 'profile' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-[#111318] dark:text-[#f5f3ee]">
              Identity & Hero Copy
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                  Display Name
                </label>
                <input
                  type="text"
                  value={draft.profile.name}
                  onChange={(e) =>
                    setDraft({ ...draft, profile: { ...draft.profile, name: e.target.value } })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                  Logo Short
                </label>
                <input
                  type="text"
                  value={draft.profile.brandShort}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: { ...draft.profile, brandShort: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={draft.profile.email}
                  onChange={(e) =>
                    setDraft({ ...draft, profile: { ...draft.profile, email: e.target.value } })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  value={draft.profile.whatsapp || ''}
                  onChange={(e) =>
                    setDraft({ ...draft, profile: { ...draft.profile, whatsapp: e.target.value } })
                  }
                  placeholder="+8801867885092"
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                  Hero Status Badge (EN)
                </label>
                <input
                  type="text"
                  value={draft.profile.heroPill.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroPill: { ...draft.profile.heroPill, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                Hero Headline (EN / বাংলা)
              </label>
              <div className="grid gap-2.5">
                <input
                  type="text"
                  value={draft.profile.heroTitle.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroTitle: { ...draft.profile.heroTitle, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
                <input
                  type="text"
                  value={draft.profile.heroTitle.bn}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroTitle: { ...draft.profile.heroTitle, bn: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                Hero Subtitle (EN / বাংলা)
              </label>
              <div className="grid gap-2.5">
                <textarea
                  rows={2}
                  value={draft.profile.heroSubtitle.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroSubtitle: { ...draft.profile.heroSubtitle, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
                <textarea
                  rows={2}
                  value={draft.profile.heroSubtitle.bn}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroSubtitle: { ...draft.profile.heroSubtitle, bn: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                About Bio (EN / বাংলা)
              </label>
              <div className="grid gap-2.5">
                <textarea
                  rows={2}
                  value={draft.profile.aboutStory.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        aboutStory: { ...draft.profile.aboutStory, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
                <textarea
                  rows={2}
                  value={draft.profile.aboutStory.bn}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        aboutStory: { ...draft.profile.aboutStory, bn: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              Profile Photo & Studio Media (Cloudinary)
            </h2>

            <CloudinaryImageField
              label="My Profile Photo (Auto-Saves & Keeps Natural Size)"
              value={draft.profile.avatarImage || draft.profile.heroImage || '/images/hero-studio.jpg'}
              maxDimension={900}
              unsignedConfig={unsignedConfig}
              onChange={(url) =>
                setDraft({ ...draft, profile: { ...draft.profile, avatarImage: url } })
              }
              onAutoSave={async (url) => {
                const next = { ...draft, profile: { ...draft.profile, avatarImage: url } };
                setDraft(next);
                await handlePublish(next);
              }}
            />

            <CloudinaryImageField
              label="Studio Banner Visual (Auto-Saves)"
              value={draft.profile.heroImage || '/images/hero-studio.jpg'}
              maxDimension={1400}
              unsignedConfig={unsignedConfig}
              onChange={(url) =>
                setDraft({ ...draft, profile: { ...draft.profile, heroImage: url } })
              }
              onAutoSave={async (url) => {
                const next = { ...draft, profile: { ...draft.profile, heroImage: url } };
                setDraft(next);
                await handlePublish(next);
              }}
            />

            <div className="space-y-2.5 border-t border-black/8 pt-4 dark:border-white/10">
              {(
                [
                  ['youtube', 'YouTube Channel URL'],
                  ['adobeStock', 'Adobe Stock Contributor URL'],
                  ['shutterstock', 'Shutterstock Contributor URL'],
                  ['freepik', 'Freepik Contributor URL'],
                  ['vecteezy', 'Vecteezy Contributor URL'],
                  ['facebook', 'Facebook Page URL'],
                  ['instagram', 'Instagram URL'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4c5261] dark:text-[#a1a8b8]">
                    {label}
                  </label>
                  <input
                    type="url"
                    value={draft.profile.socialLinks[key]}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          socialLinks: {
                            ...draft.profile.socialLinks,
                            [key]: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="https://..."
                    className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Portfolio & Cloudinary Media */}
      {tab === 'portfolio' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddPortfolio}
            className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-[#111318] dark:text-[#f5f3ee]">
              Add Portfolio Asset
            </h2>

            <CloudinaryImageField
              label="Artwork Image"
              value={newAsset.image}
              unsignedConfig={unsignedConfig}
              onChange={(url) => setNewAsset({ ...newAsset, image: url })}
            />

            <input
              type="text"
              required
              value={newAsset.titleEn}
              onChange={(e) => setNewAsset({ ...newAsset, titleEn: e.target.value })}
              placeholder="Title (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <input
              type="text"
              value={newAsset.titleBn}
              onChange={(e) => setNewAsset({ ...newAsset, titleBn: e.target.value })}
              placeholder="Title (বাংলা)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />

            <select
              value={newAsset.category}
              onChange={(e) =>
                setNewAsset({ ...newAsset, category: e.target.value as PortfolioItem['category'] })
              }
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            >
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2">
              {ALL_PLATFORMS.map((plat) => {
                const checked = newAsset.platforms.includes(plat);
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() =>
                      setNewAsset({
                        ...newAsset,
                        platforms: checked
                          ? newAsset.platforms.filter((p) => p !== plat)
                          : [...newAsset.platforms, plat],
                      })
                    }
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      checked
                        ? 'bg-[#0d9488] text-white'
                        : 'bg-[#f3efe7] text-[#111318] dark:bg-[#1b202d] dark:text-[#f5f3ee]'
                    }`}
                  >
                    {plat}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={newAsset.keywords}
              onChange={(e) => setNewAsset({ ...newAsset, keywords: e.target.value })}
              placeholder="Comma-separated SEO keywords"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />

            <textarea
              rows={2}
              value={newAsset.descEn}
              onChange={(e) => setNewAsset({ ...newAsset, descEn: e.target.value })}
              placeholder="Short description (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e14d2a] py-2.5 text-sm font-semibold text-white hover:bg-[#c93e1e]"
            >
              <PlusCircle className="h-4 w-4" />
              Add & Publish Asset
            </button>
          </form>

          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-[#111318] dark:text-[#f5f3ee]">
              Existing Assets ({draft.portfolio.length})
            </h2>
            <div className="space-y-4">
              {draft.portfolio.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-black/8 bg-[#faf8f4] p-4 dark:border-white/10 dark:bg-[#0b0d12]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title.en}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#111318] dark:text-[#f5f3ee]">
                          {item.title.en}
                        </p>
                        <p className="text-xs text-[#4c5261] dark:text-[#a1a8b8]">
                          {item.category} • {item.platforms.join(', ')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          portfolio: draft.portfolio.filter((p) => p.id !== item.id),
                        })
                      }
                      className="rounded-lg border border-black/10 p-1.5 text-[#4c5261] hover:border-[#ef4444] hover:text-[#ef4444] dark:border-white/12"
                      aria-label={`Remove ${item.title.en}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={item.title.en}
                      onChange={(e) => {
                        const copy = [...draft.portfolio];
                        copy[idx] = { ...item, title: { ...item.title, en: e.target.value } };
                        setDraft({ ...draft, portfolio: copy });
                      }}
                      className="rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs dark:border-white/12 dark:bg-[#131720]"
                    />
                    <input
                      type="text"
                      value={item.title.bn}
                      onChange={(e) => {
                        const copy = [...draft.portfolio];
                        copy[idx] = { ...item, title: { ...item.title, bn: e.target.value } };
                        setDraft({ ...draft, portfolio: copy });
                      }}
                      className="rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs dark:border-white/12 dark:bg-[#131720]"
                    />
                  </div>
                  <div className="mt-3">
                    <CloudinaryImageField
                      label="Replace Asset Image (Auto-Saves)"
                      value={item.image}
                      maxDimension={1400}
                      unsignedConfig={unsignedConfig}
                      onChange={(url) => {
                        const copy = [...draft.portfolio];
                        copy[idx] = { ...item, image: url };
                        setDraft({ ...draft, portfolio: copy });
                      }}
                      onAutoSave={async (url) => {
                        const copy = [...draft.portfolio];
                        copy[idx] = { ...item, image: url };
                        const next = { ...draft, portfolio: copy };
                        setDraft(next);
                        await handlePublish(next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2B: Foreign Client Feedback */}
      {tab === 'feedback' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddFeedback}
            className="liquid-glass space-y-3 rounded-[26px] p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {lang === 'en' ? 'Add Client Feedback' : 'ক্লায়েন্ট ফিডব্যাক যোগ করুন'}
            </h2>

            <CloudinaryImageField
              label="Client Profile Photo"
              value={newFeedback.avatar}
              maxDimension={600}
              unsignedConfig={unsignedConfig}
              onChange={(url) => setNewFeedback({ ...newFeedback, avatar: url })}
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newFeedback.clientName}
                onChange={(e) => setNewFeedback({ ...newFeedback, clientName: e.target.value })}
                placeholder="Client Name (e.g., Alex Morgan)"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-sm dark:bg-[#071226]/80"
              />
              <input
                type="text"
                value={newFeedback.projectTag}
                onChange={(e) => setNewFeedback({ ...newFeedback, projectTag: e.target.value })}
                placeholder="Project Tag"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-sm dark:bg-[#071226]/80"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={newFeedback.country}
                onChange={(e) => setNewFeedback({ ...newFeedback, country: e.target.value })}
                placeholder="Country (USA)"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-sm dark:bg-[#071226]/80"
              />
              <input
                type="text"
                value={newFeedback.countryFlag}
                onChange={(e) => setNewFeedback({ ...newFeedback, countryFlag: e.target.value })}
                placeholder="Flag 🇺🇸"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-sm dark:bg-[#071226]/80"
              />
              <select
                value={newFeedback.rating}
                onChange={(e) =>
                  setNewFeedback({ ...newFeedback, rating: Number(e.target.value) })
                }
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-sm dark:bg-[#071226]/80"
              >
                <option value={5}>★★★★★ (5.0)</option>
                <option value={4}>★★★★☆ (4.0)</option>
                <option value={3}>★★★☆☆ (3.0)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={newFeedback.roleEn}
                onChange={(e) => setNewFeedback({ ...newFeedback, roleEn: e.target.value })}
                placeholder="Role (English)"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-xs dark:bg-[#071226]/80"
              />
              <input
                type="text"
                value={newFeedback.roleBn}
                onChange={(e) => setNewFeedback({ ...newFeedback, roleBn: e.target.value })}
                placeholder="পদবি (বাংলা)"
                className="rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-xs dark:bg-[#071226]/80"
              />
            </div>

            <textarea
              rows={2}
              required
              value={newFeedback.feedbackEn}
              onChange={(e) => setNewFeedback({ ...newFeedback, feedbackEn: e.target.value })}
              placeholder="Feedback Quote (English)"
              className="w-full rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-xs dark:bg-[#071226]/80"
            />
            <textarea
              rows={2}
              value={newFeedback.feedbackBn}
              onChange={(e) => setNewFeedback({ ...newFeedback, feedbackBn: e.target.value })}
              placeholder="মতামত (বাংলা — ঐচ্ছিক)"
              className="w-full rounded-xl border border-sky-500/20 bg-white/85 px-3 py-2 text-xs dark:bg-[#071226]/80"
            />

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/25 hover:-translate-y-0.5"
            >
              <PlusCircle className="h-4 w-4" />
              Add & Publish Feedback
            </button>
          </form>

          <div className="liquid-glass space-y-4 rounded-[26px] p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              Published Client Reviews ({(draft.testimonials || []).length})
            </h2>
            <div className="space-y-4">
              {(draft.testimonials || []).map((fb, idx) => (
                <div
                  key={fb.id}
                  className="rounded-2xl border border-sky-500/15 bg-white/70 p-4 dark:bg-[#071226]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={fb.avatar || '/images/clients/client-us.svg'}
                        alt={fb.clientName}
                        className="h-12 w-12 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                          {fb.clientName} • {fb.countryFlag} {fb.country}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-amber-500">
                          <Star className="h-3.5 w-3.5 fill-amber-400" />
                          {fb.rating.toFixed(1)} • {fb.projectTag}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          testimonials: (draft.testimonials || []).filter((t) => t.id !== fb.id),
                        })
                      }
                      className="rounded-lg border border-black/10 p-1.5 text-[#4a5d7a] hover:text-red-500"
                      aria-label={`Delete ${fb.clientName}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={fb.feedback.en}
                      onChange={(e) => {
                        const copy = [...(draft.testimonials || [])];
                        copy[idx] = { ...fb, feedback: { ...fb.feedback, en: e.target.value } };
                        setDraft({ ...draft, testimonials: copy });
                      }}
                      className="rounded-lg border border-sky-500/15 bg-white px-2.5 py-1.5 text-xs dark:bg-[#0b162c]"
                    />
                    <input
                      type="text"
                      value={fb.country}
                      onChange={(e) => {
                        const copy = [...(draft.testimonials || [])];
                        copy[idx] = { ...fb, country: e.target.value };
                        setDraft({ ...draft, testimonials: copy });
                      }}
                      className="rounded-lg border border-sky-500/15 bg-white px-2.5 py-1.5 text-xs dark:bg-[#0b162c]"
                    />
                  </div>

                  <div className="mt-3">
                    <CloudinaryImageField
                      label="Update Client Profile Photo (Auto-Saves)"
                      value={fb.avatar}
                      maxDimension={600}
                      unsignedConfig={unsignedConfig}
                      onChange={(url) => {
                        const copy = [...(draft.testimonials || [])];
                        copy[idx] = { ...fb, avatar: url };
                        setDraft({ ...draft, testimonials: copy });
                      }}
                      onAutoSave={async (url) => {
                        const copy = [...(draft.testimonials || [])];
                        copy[idx] = { ...fb, avatar: url };
                        const next = { ...draft, testimonials: copy };
                        setDraft(next);
                        await handlePublish(next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: YouTube Slate */}
      {tab === 'youtube' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddEpisode}
            className="space-y-3 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-[#111318] dark:text-[#f5f3ee]">
              Add YouTube Episode
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={newEp.episodeNumber}
                onChange={(e) => setNewEp({ ...newEp, episodeNumber: e.target.value })}
                placeholder="EP 05"
                className="rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
              />
              <select
                value={newEp.status}
                onChange={(e) =>
                  setNewEp({ ...newEp, status: e.target.value as YouTubeEpisode['status'] })
                }
                className="rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
              >
                <option value="scripting">Scripting</option>
                <option value="filming">Filming</option>
                <option value="planned">Planned</option>
                <option value="idea">Idea</option>
              </select>
            </div>
            <input
              type="text"
              required
              value={newEp.titleEn}
              onChange={(e) => setNewEp({ ...newEp, titleEn: e.target.value })}
              placeholder="Episode Title (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <input
              type="text"
              value={newEp.titleBn}
              onChange={(e) => setNewEp({ ...newEp, titleBn: e.target.value })}
              placeholder="Episode Title (বাংলা)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <textarea
              rows={2}
              value={newEp.summaryEn}
              onChange={(e) => setNewEp({ ...newEp, summaryEn: e.target.value })}
              placeholder="Summary (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ef4444] py-2.5 text-sm font-semibold text-white hover:bg-[#dc2626]"
            >
              <PlusCircle className="h-4 w-4" />
              Add & Publish Episode
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-[#111318] dark:text-[#f5f3ee]">
              Episode Lineup ({draft.episodes.length})
            </h2>
            {draft.episodes.map((ep, idx) => (
              <div
                key={ep.id}
                className="rounded-xl border border-black/8 bg-[#faf8f4] p-4 dark:border-white/10 dark:bg-[#0b0d12]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold text-[#e14d2a]">
                    {ep.episodeNumber}
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      value={ep.status}
                      onChange={(e) => {
                        const copy = [...draft.episodes];
                        copy[idx] = {
                          ...ep,
                          status: e.target.value as YouTubeEpisode['status'],
                        };
                        setDraft({ ...draft, episodes: copy });
                      }}
                      className="rounded-lg border border-black/12 bg-white px-2 py-1 text-xs dark:border-white/12 dark:bg-[#131720]"
                    >
                      <option value="scripting">Scripting</option>
                      <option value="filming">Filming</option>
                      <option value="planned">Planned</option>
                      <option value="idea">Idea</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          episodes: draft.episodes.filter((item) => item.id !== ep.id),
                        })
                      }
                      className="rounded-lg border border-black/10 p-1 text-[#4c5261] hover:text-[#ef4444]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={ep.title.en}
                  onChange={(e) => {
                    const copy = [...draft.episodes];
                    copy[idx] = { ...ep, title: { ...ep.title, en: e.target.value } };
                    setDraft({ ...draft, episodes: copy });
                  }}
                  className="mt-2 w-full rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-sm font-semibold dark:border-white/12 dark:bg-[#131720]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Earning Pillars & Platforms */}
      {tab === 'earning' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720]">
            <h2 className="font-display text-lg font-bold">Online Earning Pillars</h2>
            {draft.earningPillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="space-y-2 rounded-xl border border-black/8 bg-[#faf8f4] p-4 dark:border-white/10 dark:bg-[#0b0d12]"
              >
                <input
                  type="text"
                  value={pillar.title.en}
                  onChange={(e) => {
                    const copy = [...draft.earningPillars];
                    copy[idx] = { ...pillar, title: { ...pillar.title, en: e.target.value } };
                    setDraft({ ...draft, earningPillars: copy });
                  }}
                  className="w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm font-bold dark:border-white/12 dark:bg-[#131720]"
                />
                <textarea
                  rows={2}
                  value={pillar.description.en}
                  onChange={(e) => {
                    const copy = [...draft.earningPillars];
                    copy[idx] = {
                      ...pillar,
                      description: { ...pillar.description, en: e.target.value },
                    };
                    setDraft({ ...draft, earningPillars: copy });
                  }}
                  className="w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs dark:border-white/12 dark:bg-[#131720]"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720]">
            <h2 className="font-display text-lg font-bold">Contributor Marketplaces</h2>
            {draft.platforms.map((plat, idx) => (
              <div
                key={plat.id}
                className="space-y-2 rounded-xl border border-black/8 bg-[#faf8f4] p-4 dark:border-white/10 dark:bg-[#0b0d12]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold">{plat.name}</span>
                  <input
                    type="text"
                    value={plat.focus.en}
                    onChange={(e) => {
                      const copy = [...draft.platforms];
                      copy[idx] = { ...plat, focus: { ...plat.focus, en: e.target.value } };
                      setDraft({ ...draft, platforms: copy });
                    }}
                    className="rounded-lg border border-black/10 bg-white px-2.5 py-1 text-xs dark:border-white/12 dark:bg-[#131720]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={plat.tip.en}
                  onChange={(e) => {
                    const copy = [...draft.platforms];
                    copy[idx] = { ...plat, tip: { ...plat.tip, en: e.target.value } };
                    setDraft({ ...draft, platforms: copy });
                  }}
                  className="w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs dark:border-white/12 dark:bg-[#131720]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Guides / Blog */}
      {tab === 'blog' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddArticle}
            className="space-y-3 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold">Publish New Guide / Article</h2>
            <input
              type="text"
              required
              value={newPost.titleEn}
              onChange={(e) => setNewPost({ ...newPost, titleEn: e.target.value })}
              placeholder="Article Title (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <input
              type="text"
              value={newPost.titleBn}
              onChange={(e) => setNewPost({ ...newPost, titleBn: e.target.value })}
              placeholder="Article Title (বাংলা)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <textarea
              rows={2}
              value={newPost.excerptEn}
              onChange={(e) => setNewPost({ ...newPost, excerptEn: e.target.value })}
              placeholder="Excerpt (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <textarea
              rows={3}
              value={newPost.bodyEn}
              onChange={(e) => setNewPost({ ...newPost, bodyEn: e.target.value })}
              placeholder="Main content (English)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <textarea
              rows={3}
              value={newPost.bodyBn}
              onChange={(e) => setNewPost({ ...newPost, bodyBn: e.target.value })}
              placeholder="মূল লেখা (বাংলা)"
              className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0d9488] py-2.5 text-sm font-semibold text-white hover:bg-[#0b7a70]"
            >
              <PlusCircle className="h-4 w-4" />
              Publish Article
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-7">
            <h2 className="font-display text-lg font-bold">
              Published Guides ({draft.articles.length})
            </h2>
            {draft.articles.map((art) => (
              <div
                key={art.slug}
                className="flex items-start justify-between gap-3 rounded-xl border border-black/8 bg-[#faf8f4] p-4 dark:border-white/10 dark:bg-[#0b0d12]"
              >
                <div>
                  <p className="text-xs font-bold text-[#e14d2a]">{art.category.en}</p>
                  <p className="mt-1 font-display text-sm font-bold">{art.title.en}</p>
                  <p className="mt-1 text-xs text-[#4c5261] dark:text-[#a1a8b8]">
                    /{art.slug} • {art.publishedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      articles: draft.articles.filter((a) => a.slug !== art.slug),
                    })
                  }
                  className="rounded-lg border border-black/10 p-1.5 text-[#4c5261] hover:text-[#ef4444]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Inbox, Cloudinary & Cloudflare Settings */}
      {tab === 'inbox' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                Cloudflare D1 Visitor Inbox
              </h2>
              <button
                type="button"
                onClick={() => void loadInbox()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-semibold"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingInbox ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {!inbox ? (
              <p className="text-xs text-[#4c5261] dark:text-[#a1a8b8]">
                {loadingInbox ? 'Loading from Cloudflare D1...' : 'Connect Cloudflare Worker to view live inbox.'}
              </p>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#e14d2a]">
                    Contact Messages ({inbox.inquiries.length})
                  </h3>
                  <div className="mt-2 space-y-2">
                    {inbox.inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="flex items-start justify-between gap-2 rounded-xl bg-[#faf8f4] p-3 text-xs dark:bg-[#0b0d12]"
                      >
                        <div>
                          <p className="font-bold">
                            {inq.name} ({inq.email}) — {inq.topic}
                          </p>
                          <p className="mt-1 text-[#4c5261] dark:text-[#a1a8b8]">{inq.message}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteAdminInboxItem(adminSession.token, 'inquiry', inq.id);
                            void loadInbox();
                          }}
                          className="text-[#4c5261] hover:text-[#ef4444]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                    YouTube Launch Subscribers ({inbox.subscribers.length})
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {inbox.subscribers.map((sub) => (
                      <span
                        key={sub.email}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#faf8f4] px-2.5 py-1 text-xs dark:bg-[#0b0d12]"
                      >
                        {sub.email}
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteAdminInboxItem(adminSession.token, 'subscriber', sub.email);
                            void loadInbox();
                          }}
                          className="text-[#4c5261] hover:text-[#ef4444]"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318] dark:text-[#f5f3ee]">
                    Topic Suggestions ({inbox.suggestions.length})
                  </h3>
                  <div className="mt-2 space-y-2">
                    {inbox.suggestions.map((sug) => (
                      <div
                        key={sug.id}
                        className="flex items-center justify-between rounded-xl bg-[#faf8f4] px-3 py-2 text-xs dark:bg-[#0b0d12]"
                      >
                        <span>{sug.topic}</span>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteAdminInboxItem(adminSession.token, 'suggestion', sug.id);
                            void loadInbox();
                          }}
                          className="text-[#4c5261] hover:text-[#ef4444]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#131720] lg:col-span-5">
            <h2 className="font-display text-lg font-bold">Cloudflare & Cloudinary Status</h2>

            <div className="space-y-2 rounded-xl bg-[#faf8f4] p-4 text-xs dark:bg-[#0b0d12]">
              <div className="flex justify-between">
                <span>Cloudflare D1 Database</span>
                <span className="font-bold text-[#0d9488]">{backendHealth.database}</span>
              </div>
              <div className="flex justify-between">
                <span>Cloudinary Signed API</span>
                <span
                  className={`font-bold ${
                    backendHealth.cloudinaryConfigured ? 'text-[#0d9488]' : 'text-[#e14d2a]'
                  }`}
                >
                  {backendHealth.cloudinaryConfigured
                    ? `Active (${backendHealth.cloudinaryCloudName})`
                    : 'Not configured on Worker'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void refreshBackendHealth()}
                className="mt-2 text-xs font-semibold text-[#e14d2a] hover:underline"
              >
                Re-check Cloud Health
              </button>
            </div>

            <div className="space-y-2 border-t border-black/8 pt-4 dark:border-white/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#4c5261] dark:text-[#a1a8b8]">
                Optional Unsigned Cloudinary Preset
              </h3>
              <input
                type="text"
                value={unsignedConfig.cloudName}
                onChange={(e) =>
                  setUnsignedConfig({ ...unsignedConfig, cloudName: e.target.value })
                }
                placeholder="Cloud Name (e.g., dxyz123)"
                className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
              />
              <input
                type="text"
                value={unsignedConfig.uploadPreset}
                onChange={(e) =>
                  setUnsignedConfig({ ...unsignedConfig, uploadPreset: e.target.value })
                }
                placeholder="Unsigned Upload Preset"
                className="w-full rounded-xl border border-black/12 bg-[#faf8f4] px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0b0d12]"
              />
              <button
                type="button"
                onClick={handleSaveUnsignedConfig}
                className="w-full rounded-xl bg-[#111318] py-2 text-xs font-semibold text-white dark:bg-[#f5f3ee] dark:text-[#111318]"
              >
                Save Cloudinary Preset
              </button>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-black/8 pt-4 dark:border-white/10">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-black/12 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" />
                Backup JSON
              </button>
              <button
                type="button"
                onClick={() => void handleReset()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#ef4444]/30 py-2 text-xs font-semibold text-[#ef4444]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
