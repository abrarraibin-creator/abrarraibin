export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type PortfolioCategory =
  | 'All'
  | '3D & Abstract'
  | 'Vectors & Tech'
  | 'Backgrounds'
  | 'Editorial & Print'
  | 'Icons & Mockups';

export type ContributorPlatform =
  | 'Adobe Stock'
  | 'Shutterstock'
  | 'Freepik'
  | 'Vecteezy';

export interface PortfolioItem {
  id: string;
  title: LocalizedText;
  category: Exclude<PortfolioCategory, 'All'>;
  platforms: ContributorPlatform[];
  image: string;
  specs: string;
  license: string;
  keywords: string[];
  description: LocalizedText;
  featured: boolean;
}

export interface YouTubeEpisode {
  id: string;
  episodeNumber: string;
  title: LocalizedText;
  pillar: LocalizedText;
  status: 'scripting' | 'filming' | 'planned' | 'idea';
  durationEst: string;
  summary: LocalizedText;
  takeaways: LocalizedText[];
}

export interface EarningPillar {
  id: string;
  title: LocalizedText;
  stage: 'active' | 'launching' | 'open' | 'building';
  stageLabel: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
}

export interface PlatformGuide {
  id: string;
  name: ContributorPlatform;
  focus: LocalizedText;
  strengths: LocalizedText;
  assetTypes: string[];
  tip: LocalizedText;
}

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  readTime: LocalizedText;
  publishedDate: string;
  excerpt: LocalizedText;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  tags: string[];
}

export interface ClientFeedback {
  id: string;
  clientName: string;
  clientRole: LocalizedText;
  country: string;
  countryFlag: string;
  avatar: string;
  rating: number;
  feedback: LocalizedText;
  projectTag: string;
}

export interface SiteProfile {
  name: string;
  brandShort: string;
  tagline: LocalizedText;
  heroPill: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage?: string;
  avatarImage?: string;
  aboutStory: LocalizedText;
  location: LocalizedText;
  email: string;
  whatsapp?: string;
  availability: LocalizedText;
  socialLinks: {
    youtube: string;
    adobeStock: string;
    shutterstock: string;
    freepik: string;
    vecteezy: string;
    facebook: string;
    instagram: string;
  };
}

export interface SiteConfigData {
  profile: SiteProfile;
  portfolio: PortfolioItem[];
  episodes: YouTubeEpisode[];
  earningPillars: EarningPillar[];
  platforms: PlatformGuide[];
  articles: BlogArticle[];
  testimonials: ClientFeedback[];
}
