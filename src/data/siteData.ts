import type { SiteConfigData } from '../types/site';

export const DEFAULT_SITE_DATA: SiteConfigData = {
  profile: {
    name: 'Md Abrar Raibin',
    brandShort: 'AR.',
    tagline: {
      en: 'Microstock Contributor • Future YouTuber • Digital Creator',
      bn: 'মাইক্রোস্টক কন্ট্রিবিউটর • আসন্ন ইউটিউবার • ডিজিটাল ক্রিয়েটর',
    },
    heroPill: {
      en: 'Active on Contributor Sites • Launching YouTube Soon',
      bn: 'কন্ট্রিবিউটর সাইটে সক্রিয় • খুব শীঘ্রই ইউটিউবে আসছি',
    },
    heroTitle: {
      en: 'Crafting Stock Assets, Building Online Income & Launching on YouTube.',
      bn: 'ডিজিটাল অ্যাসেট তৈরি, অনলাইন আর্নিং এবং ইউটিউব যাত্রার ক্রিয়েটিভ হাব।',
    },
    heroSubtitle: {
      en: "I'm Md Abrar Raibin — creating commercial visuals for Adobe Stock & contributor marketplaces while documenting my upcoming YouTube journey and sustainable online earning streams.",
      bn: 'আমি Md Abrar Raibin — বর্তমানে অ্যাডোবি স্টক ও কন্ট্রিবিউটর সাইটে ডিজিটাল অ্যাসেট নিয়ে কাজ করছি, পাশাপাশি সামনে ইউটিউবিং ও অনলাইন আর্নিংয়ের নতুন অধ্যায় শুরু করছি।',
    },
    heroImage: '/images/hero-studio.jpg',
    avatarImage: '/images/hero-studio.jpg',
    aboutStory: {
      en: "Right now I focus on microstock contributor platforms like Adobe Stock, turning creative concepts into licensable backgrounds, 3D visuals, and design graphics. Next up, I'm launching my YouTube channel to share practical workflows, honest beginner lessons, and scalable online earning strategies.",
      bn: 'বর্তমানে আমি অ্যাডোবি স্টকসহ বিভিন্ন কন্ট্রিবিউটর প্ল্যাটফর্মে টুকটাক ডিজিটাল অ্যাসেট, ভেক্টর ও ব্যাকগ্রাউন্ড নিয়ে কাজ করছি। সামনে আমার লক্ষ্য হচ্ছে নিয়মিত ইউটিউবিং শুরু করা এবং কন্টেন্ট ও ডিজিটাল স্কিলের মাধ্যমে টেকসই অনলাইন আর্নিং গড়ে তোলা।',
    },
    location: {
      en: 'Bangladesh • Working Worldwide',
      bn: 'বাংলাদেশ • বিশ্বব্যাপী রিমোট কাজ',
    },
    email: 'mdabrarraibin@gmail.com',
    whatsapp: '+8801867885092',
    availability: {
      en: 'Open for Creative Collabs & Design Work',
      bn: 'ক্রিয়েটিভ কোলাবরেশন ও কাজের জন্য উন্মুক্ত',
    },
    socialLinks: {
      youtube: '',
      adobeStock: '',
      shutterstock: '',
      freepik: '',
      vecteezy: '',
      facebook: '',
      instagram: '',
    },
  },
  portfolio: [
    {
      id: 'ast-01',
      title: {
        en: 'Frosted Glass Ribbons & Iridescent Spheres',
        bn: 'ফ্রস্টেড গ্লাস রিবন ও ইরিডিসেন্ট থ্রি-ডি স্ফিয়ার',
      },
      category: '3D & Abstract',
      platforms: ['Adobe Stock', 'Shutterstock'],
      image: '/images/portfolio-abstract-3d.jpg',
      specs: '4000 × 3000 px • High-Res JPG / PNG',
      license: 'Standard & Extended Commercial',
      keywords: [
        'abstract 3d',
        'glassmorphism',
        'frosted ribbon',
        'iridescent spheres',
        'modern backdrop',
        'tech wallpaper',
      ],
      description: {
        en: 'Commercial 3D glassmorphic composition designed for SaaS landing pages, pitch decks, and modern product packaging backdrops.',
        bn: 'SaaS ওয়েবসাইট, প্রেজেন্টেশন স্লাইড এবং মডার্ন ব্র্যান্ড প্যাকেজিংয়ের জন্য তৈরি কমার্শিয়াল থ্রি-ডি গ্লাসমর্ফিক ব্যাকড্রপ।',
      },
      featured: true,
    },
    {
      id: 'ast-02',
      title: {
        en: 'Isometric Modular Cloud Workspace',
        bn: 'আইসোমেট্রিক মডুলার ক্লাউড ওয়ার্কস্পেস',
      },
      category: 'Vectors & Tech',
      platforms: ['Adobe Stock', 'Freepik'],
      image: '/images/portfolio-minimal-tech.jpg',
      specs: 'Vector EPS + 4500 × 3375 px JPG',
      license: 'Commercial Royalty-Free',
      keywords: [
        'isometric workspace',
        'cloud upload',
        'saas workflow',
        'remote studio',
        'digital architecture',
        'minimalist vector',
      ],
      description: {
        en: 'Clean isometric illustration tailored for tech startups, cloud workflow explainers, and digital productivity articles.',
        bn: 'টেক স্টার্টআপ, ক্লাউড সার্ভিস এক্সপ্লেইনার এবং ডিজিটাল ওয়ার্কফ্লো ব্লগের জন্য উপযোগী ক্লিন আইসোমেট্রিক ইলাস্ট্রেশন।',
      },
      featured: true,
    },
    {
      id: 'ast-03',
      title: {
        en: 'Silk Aurora Satin Gradient Mesh',
        bn: 'সিল্ক অরোরা স্যাটিন গ্রেডিয়েন্ট মেশ',
      },
      category: 'Backgrounds',
      platforms: ['Adobe Stock', 'Vecteezy'],
      image: '/images/portfolio-gradient-mesh.jpg',
      specs: '5000 × 3750 px • 300 DPI Print Ready',
      license: 'Standard & Extended Commercial',
      keywords: [
        'aurora gradient',
        'silk wave',
        'ui background',
        'presentation cover',
        'vibrant mesh',
        'wallpaper',
      ],
      description: {
        en: 'Smooth satin gradient mesh backdrop crafted with subtle film grain for UI hero sections, YouTube thumbnails, and mobile banners.',
        bn: 'UI হিরো সেকশন, ইউটিউব থাম্বনেইল ও সোশ্যাল ব্যানারের জন্য সূক্ষ্ম টেক্সচারযুক্ত স্মুথ গ্রেডিয়েন্ট মেশ ব্যাকগ্রাউন্ড।',
      },
      featured: true,
    },
    {
      id: 'ast-04',
      title: {
        en: 'Terracotta Botanical Arches & Gold Rings',
        bn: 'টেরাকোটা বোটানিক্যাল আর্চ ও গোল্ড রিংস',
      },
      category: 'Editorial & Print',
      platforms: ['Freepik', 'Adobe Stock'],
      image: '/images/portfolio-botanical-editorial.jpg',
      specs: 'Print Poster • CMYK + RGB 4000 × 3000 px',
      license: 'Commercial Print & Digital',
      keywords: [
        'boho botanical',
        'terracotta arch',
        'minimalist poster',
        'gold line art',
        'editorial print',
        'wall art',
      ],
      description: {
        en: 'Warm organic print illustration blending watercolor arches, sage foliage, and brushed gold geometric accents for stationery and wall prints.',
        bn: 'ওয়াটারকালার আর্চ, বোটানিক্যাল পাতা ও গোল্ড জিওমেট্রিক লাইন দিয়ে তৈরি প্রিন্ট-রেডি মিনিমালিস্ট পোস্টার আর্ট।',
      },
      featured: true,
    },
    {
      id: 'ast-05',
      title: {
        en: 'Creator Economy 3D Clay Icon Set',
        bn: 'ক্রিয়েটর ইকোনমি থ্রি-ডি ক্লে আইকন সেট',
      },
      category: 'Icons & Mockups',
      platforms: ['Adobe Stock', 'Shutterstock'],
      image: '/images/portfolio-creator-icons.jpg',
      specs: 'Isolated PNG Pack + Layered PSD',
      license: 'Standard & Extended Commercial',
      keywords: [
        'creator economy',
        '3d clay icons',
        'youtube play button',
        'online earning',
        'camera lens',
        'analytics chart',
      ],
      description: {
        en: 'Tactile 3D clay & brushed-metal icon pack symbolizing video production, design tools, analytics growth, and creator monetization.',
        bn: 'ভিডিও ক্রিয়েশন, ডিজাইন টুলস, অ্যানালিটিক্স ও অনলাইন আয়ের প্রতীকী থ্রি-ডি আইকন সেট।',
      },
      featured: true,
    },
    {
      id: 'ast-06',
      title: {
        en: 'Sunlit Travertine Studio Colonnade',
        bn: 'সানলিট ট্র্যাভার্টিন আর্কিটেকচারাল জিওমেট্রি',
      },
      category: '3D & Abstract',
      platforms: ['Adobe Stock', 'Vecteezy'],
      image: '/images/portfolio-architectural.jpg',
      specs: '4500 × 3375 px • Architectural 3D Render',
      license: 'Commercial Royalty-Free',
      keywords: [
        'architectural geometry',
        'minimalist colonnade',
        'product stage',
        'sunlit travertine',
        'luxury backdrop',
        '3d podium',
      ],
      description: {
        en: 'Minimalist architectural light-and-shadow stage designed for luxury product showcases, brand hero visuals, and editorial banners.',
        bn: 'লাক্সারি প্রোডাক্ট শোকেস, ব্র্যান্ড হিরো ভিজ্যুয়াল এবং এডিটোরিয়াল ব্যানারের জন্য মিনিমালিস্ট আর্কিটেকচারাল স্টেজ ব্যাকড্রপ।',
      },
      featured: false,
    },
  ],
  episodes: [
    {
      id: 'ep-01',
      episodeNumber: 'EP 01',
      title: {
        en: 'How I Started Working on Adobe Stock & Contributor Sites',
        bn: 'অ্যাডোবি স্টক ও কন্ট্রিবিউটর সাইটে আমার শুরুর গল্প',
      },
      pillar: {
        en: 'Microstock Journey',
        bn: 'মাইক্রোস্টক যাত্রা',
      },
      status: 'scripting',
      durationEst: '10–12 min',
      summary: {
        en: 'A transparent breakdown of setting up contributor accounts, choosing profitable asset styles, and getting my first files approved without expensive gear.',
        bn: 'দামি গিয়ার ছাড়াই কীভাবে কন্ট্রিবিউটর অ্যাকাউন্ট খুললাম, সঠিক ক্যাটাগরি বাছাই করলাম এবং প্রথম ফাইল অ্যাপ্রুভ পেলাম তার পুরো গল্প।',
      },
      takeaways: [
        { en: 'Account setup & tax form basics', bn: 'অ্যাকাউন্ট সেটআপ ও বেসিক নিয়মকানুন' },
        { en: 'Avoiding common rejection reasons', bn: 'সাধারণ রিজেকশন এড়ানোর কৌশল' },
        { en: 'Realistic expectations for month one', bn: 'প্রথম মাসের বাস্তবসম্মত প্রত্যাশা' },
      ],
    },
    {
      id: 'ep-02',
      episodeNumber: 'EP 02',
      title: {
        en: 'Keyword & Title Formula for Faster Microstock Approval',
        bn: 'অ্যাডোবি স্টকে দ্রুত অ্যাপ্রুভাল ও সেল পাওয়ার কীওয়ার্ড কৌশল',
      },
      pillar: {
        en: 'SEO & Workflow',
        bn: 'এসইও ও ওয়ার্কফ্লো',
      },
      status: 'planned',
      durationEst: '8–10 min',
      summary: {
        en: 'Step-by-step workflow for researching buyer intent, writing clean descriptive titles, and organizing 25–49 relevant keywords.',
        bn: 'বায়াররা কী লিখে সার্চ করে তা বোঝা, সঠিক টাইটেল লেখা এবং ২৫–৪৯টি কার্যকর কীওয়ার্ড সাজানোর সহজ নিয়ম।',
      },
      takeaways: [
        { en: 'Title hierarchy that ranks in search', bn: 'সার্চে র‍্যাংক করার মতো টাইটেল স্ট্রাকচার' },
        { en: 'Free tools I use to speed up tagging', bn: 'ট্যাগিং সহজ করার ফ্রি টুলস' },
        { en: 'Batch-uploading habits for consistency', bn: 'নিয়মিত আপলোডের ব্যাচ ওয়ার্কফ্লো' },
      ],
    },
    {
      id: 'ep-03',
      episodeNumber: 'EP 03',
      title: {
        en: 'My Honest Online Earning Blueprint for 2026 (Zero Hype)',
        bn: '২০২৬ সালে অনলাইন আর্নিংয়ের বাস্তবসম্মত রোডম্যাপ (কোনো ফ্যাক গ্যারান্টি নয়)',
      },
      pillar: {
        en: 'Online Earning',
        bn: 'অনলাইন আর্নিং',
      },
      status: 'planned',
      durationEst: '14–16 min',
      summary: {
        en: 'How microstock royalties, beginner freelance skills, and YouTube content work together as a compounding creator income ecosystem.',
        bn: 'মাইক্রোস্টক রয়্যালটি, ডিজাইন ফ্রিল্যান্সিং এবং ইউটিউব কন্টেন্ট একসাথে মিলে কীভাবে দীর্ঘমেয়াদী অনলাইন আয় তৈরি করে।',
      },
      takeaways: [
        { en: 'Active income vs compounding digital assets', bn: 'অ্যাক্টিভ ইনকাম বনাম কম্পাউন্ডিং অ্যাসেট' },
        { en: 'Skills worth learning right now', bn: 'এখনই শেখার মতো কার্যকর ডিজিটাল স্কিল' },
        { en: 'Tracking weekly goals cleanly', bn: 'সাপ্তাহিক লক্ষ্য ট্র্যাক করার পদ্ধতি' },
      ],
    },
    {
      id: 'ep-04',
      episodeNumber: 'EP 04',
      title: {
        en: 'Free & Pro Tools I Use Daily as a Digital Creator',
        bn: 'ডিজিটাল ক্রিয়েটর ও কন্ট্রিবিউটর হিসেবে প্রতিদিন যেসব টুলস ব্যবহার করি',
      },
      pillar: {
        en: 'Tools & Tech',
        bn: 'টুলস ও টেক',
      },
      status: 'idea',
      durationEst: '9–11 min',
      summary: {
        en: 'A practical tour of design software, upscalers, screen recorders, and video editors that keep quality high without blowing your budget.',
        bn: 'বাজেটের মধ্যে থেকেও প্রফেশনাল মানের কাজ করার জন্য ডিজাইন, এডিটিং ও প্রোডাক্টিভিটি টুলসের তালিকা।',
      },
      takeaways: [
        { en: 'Design & vector tool stack', bn: 'ডিজাইন ও ভেক্টর টুল স্ট্যাক' },
        { en: 'Video editing & audio clarity tips', bn: 'ভিডিও এডিটিং ও পরিষ্কার অডিওর টিপস' },
        { en: 'Organizing asset folders like a studio', bn: 'প্রজেক্ট ফাইল গুছিয়ে রাখার নিয়ম' },
      ],
    },
  ],
  earningPillars: [
    {
      id: 'pillar-stock',
      title: {
        en: 'Microstock & Contributor Sites',
        bn: 'মাইক্রোস্টক ও কন্ট্রিবিউটর সাইট',
      },
      stage: 'active',
      stageLabel: { en: 'Active Now', bn: 'বর্তমানে সক্রিয়' },
      description: {
        en: 'Creating licensable backgrounds, 3D graphics, vectors, and commercial visuals across Adobe Stock and global contributor marketplaces.',
        bn: 'অ্যাডোবি স্টক ও অন্যান্য কন্ট্রিবিউটর সাইটে বাণিজ্যিক ব্যবহারযোগ্য ব্যাকগ্রাউন্ড, ভেক্টর এবং থ্রি-ডি গ্রাফিক্স নিয়মিত আপলোড করা।',
      },
      highlights: [
        { en: 'Multi-platform asset distribution', bn: 'একাধিক প্ল্যাটফর্মে একই অ্যাসেট ডিস্ট্রিবিউশন' },
        { en: 'Evergreen commercial themes & SEO tags', bn: 'চাহিদাসম্পন্ন কমার্শিয়াল থিম ও কীওয়ার্ড' },
      ],
    },
    {
      id: 'pillar-yt',
      title: {
        en: 'YouTube Content & Channel Growth',
        bn: 'ইউটিউব চ্যানেল ও কন্টেন্ট ক্রিয়েশন',
      },
      stage: 'launching',
      stageLabel: { en: 'Launching Next', bn: 'সামনেই শুরু হচ্ছে' },
      description: {
        en: 'Building an educational & creator-journey YouTube channel in Bangla & English covering microstock, creative workflows, and real online earning.',
        bn: 'মাইক্রোস্টক, ডিজিটাল ক্রিয়েটিভ ওয়ার্কফ্লো এবং অনলাইন আর্নিং নিয়ে বাংলা ও সহজ ভাষায় প্র্যাকটিক্যাল ইউটিউব ভিডিও তৈরি।',
      },
      highlights: [
        { en: 'Step-by-step tutorials & honest progress logs', bn: 'হাতে-কলমে টিউটোরিয়াল ও বাস্তব অভিজ্ঞতা' },
        { en: 'Long-term AdSense & brand partnerships', bn: 'দীর্ঘমেয়াদী অ্যাডসেন্স ও স্পনসরশিপ লক্ষ্য' },
      ],
    },
    {
      id: 'pillar-freelance',
      title: {
        en: 'Custom Visuals & Creator Design',
        bn: 'কাস্টম ডিজাইন ও ভিজ্যুয়াল সার্ভিস',
      },
      stage: 'open',
      stageLabel: { en: 'Open for Collabs', bn: 'কাজের জন্য উন্মুক্ত' },
      description: {
        en: 'Offering tailored YouTube thumbnails, brand graphics, abstract backdrops, and clean presentation visuals for creators and small businesses.',
        bn: 'অন্যান্য ইউটিউবার ও ছোট ব্যবসার জন্য থাম্বনেইল, ব্র্যান্ড গ্রাফিক্স এবং কাস্টম ভিজ্যুয়াল অ্যাসেট তৈরির সার্ভিস।',
      },
      highlights: [
        { en: 'High-CTR thumbnail & social kits', bn: 'হাই-সিটিআর থাম্বনেইল ও সোশ্যাল কিট' },
        { en: 'Fast delivery & clear communication', bn: 'সময়মতো ডেলিভারি ও স্বচ্ছ যোগাযোগ' },
      ],
    },
    {
      id: 'pillar-digital',
      title: {
        en: 'Digital Templates & Creator Packs',
        bn: 'ডিজিটাল টেমপ্লেট ও ক্রিয়েটর প্যাক',
      },
      stage: 'building',
      stageLabel: { en: 'In Development', bn: 'তৈরি হচ্ছে' },
      description: {
        en: 'Packaging reusable gradient packs, contributor keyword checklists, and creator planning templates to serve audiences directly.',
        bn: 'ক্রিয়েটরদের সময় বাঁচাতে গ্রেডিয়েন্ট প্যাক, কীওয়ার্ড চেকলিস্ট এবং প্ল্যানিং টেমপ্লেট তৈরি ও ডিস্ট্রিবিউশন।',
      },
      highlights: [
        { en: 'Build once, share globally', bn: 'একবার তৈরি করে সবার জন্য উন্মুক্ত করা' },
        { en: 'Free starter kits + premium bundles', bn: 'ফ্রি স্টার্টার কিট ও প্রিমিয়াম বান্ডেল' },
      ],
    },
  ],
  platforms: [
    {
      id: 'plat-adobe',
      name: 'Adobe Stock',
      focus: {
        en: 'Primary Contributor Focus',
        bn: 'প্রধান কন্ট্রিবিউটর প্ল্যাটফর্ম',
      },
      strengths: {
        en: 'Deep Creative Cloud buyer integration and strong royalty consistency (33% on visuals) for high-craft commercial assets.',
        bn: 'Adobe Creative Cloud ব্যবহারকারীদের সরাসরি অ্যাক্সেস এবং ভালো মানের কমার্শিয়াল অ্যাসেটে নিয়মিত রয়্যালটি (৩৩%) পাওয়ার সেরা প্ল্যাটফর্ম।',
      },
      assetTypes: ['Vectors', '3D Abstracts', 'Backgrounds', 'AI-Assisted Art'],
      tip: {
        en: 'Focus on clean composition, zero artifacts at 100% zoom, and accurate first-10 keywords.',
        bn: '১০০% জুমে যেন কোনো নয়েজ বা খুঁত না থাকে এবং প্রথম ১০টি কীওয়ার্ড যেন একদম প্রাসঙ্গিক হয়।',
      },
    },
    {
      id: 'plat-shutter',
      name: 'Shutterstock',
      focus: {
        en: 'High-Volume Global Marketplace',
        bn: 'বৃহৎ গ্লোবাল মার্কেটপ্লেস',
      },
      strengths: {
        en: 'Huge international buyer base across agencies, blogs, and publishers looking for conceptual business & tech visuals.',
        bn: 'বিভিন্ন এজেন্সি, ব্লগ এবং পাবলিশারদের বিশাল চাহিদার কারণে বিজনেস ও টেক ভিজ্যুয়াল এখানে ভালো চলে।',
      },
      assetTypes: ['Illustrations', 'Textures', 'Icons', 'Tech Concepts'],
      tip: {
        en: 'Upload consistently in cohesive sets of 5–10 variations with clean white or neutral framing.',
        bn: 'একই থিমের ৫–১০টি ভ্যারিয়েশন সেট আকারে নিয়মিত আপলোড করলে ডাউনলোড বাড়ে।',
      },
    },
    {
      id: 'plat-freepik',
      name: 'Freepik',
      focus: {
        en: 'Designer-Favorite Templates & Vectors',
        bn: 'ডিজাইনারদের প্রিয় ভেক্টর ও টেমপ্লেট হাব',
      },
      strengths: {
        en: 'Massive daily traffic from graphic designers seeking ready-to-edit posters, gradients, mockups, and social kits.',
        bn: 'পোস্টার, মকআপ, গ্রেডিয়েন্ট এবং এডিটেবল ভেক্টরের জন্য গ্রাফিক ডিজাইনারদের সবচেয়ে বেশি ট্রাফিক এখানে।',
      },
      assetTypes: ['Editable Vectors', 'Posters', 'Mockups', 'Gradients'],
      tip: {
        en: 'Organize EPS/AI layers cleanly so buyers can customize colors and layouts effortlessly.',
        bn: 'EPS বা AI লেয়ারগুলো সুন্দরভাবে গ্রুপ করে রাখুন যাতে ক্রেতারা সহজে এডিট করতে পারেন।',
      },
    },
    {
      id: 'plat-vecteezy',
      name: 'Vecteezy',
      focus: {
        en: 'Accessible Vector & Pattern Library',
        bn: 'ভেক্টর ও প্যাটার্ন কন্ট্রিবিউটর সাইট',
      },
      strengths: {
        en: 'Great secondary contributor channel to maximize reach for existing vector sets, icons, and seamless backgrounds.',
        bn: 'বিদ্যমান ভেক্টর, আইকন ও ব্যাকগ্রাউন্ডগুলো অতিরিক্ত প্ল্যাটফর্মে ছড়িয়ে দিয়ে আয় বাড়ানোর চমৎকার মাধ্যম।',
      },
      assetTypes: ['Vector Packs', 'Patterns', 'Wallpapers', 'Stickers'],
      tip: {
        en: 'Maintain neat vector paths with no stray anchor points before exporting SVG/EPS.',
        bn: 'এক্সপোর্ট করার আগে অপ্রয়োজনীয় অ্যাঙ্কর পয়েন্ট সরিয়ে ক্লিন ভেক্টর পাথ নিশ্চিত করুন।',
      },
    },
  ],
  articles: [
    {
      slug: 'getting-approved-adobe-stock-beginners',
      title: {
        en: 'How Beginners Can Consistently Get Approved on Adobe Stock',
        bn: 'নতুন হিসেবে অ্যাডোবি স্টকে নিয়মিত ফাইল অ্যাপ্রুভ পাওয়ার কার্যকর উপায়',
      },
      category: { en: 'Microstock Guide', bn: 'মাইক্রোস্টক গাইড' },
      readTime: { en: '5 min read', bn: '৫ মিনিট পাঠ' },
      publishedDate: '2026-11-18',
      excerpt: {
        en: 'Why early rejections happen on contributor sites and a simple pre-upload quality checklist to keep your approval rate high.',
        bn: 'শুরুতে কন্ট্রিবিউটর সাইটে ফাইল কেন রিজেক্ট হয় এবং আপলোডের আগে কোন বিষয়গুলো যাচাই করলে অ্যাপ্রুভাল রেট বাড়ে।',
      },
      tags: ['Adobe Stock', 'Contributor', 'Quality Checklist'],
      sections: [
        {
          heading: {
            en: '1. Inspect Everything at 100% Zoom First',
            bn: '১. আপলোডের আগে ১০০% জুম করে চেক করুন',
          },
          body: {
            en: 'Most technical rejections come from tiny banding, compression artifacts, jagged vector edges, or blurry textures that look invisible in a small thumbnail. Before exporting, inspect all four corners and gradients at 100% magnification.',
            bn: 'বেশিরভাগ টেকনিক্যাল রিজেকশন আসে ছোট থাম্বনেইলে অদৃশ্য থাকা ব্লার, কালার ব্যান্ডিং বা ভেক্টরের অমসৃণ এজের কারণে। এক্সপোর্টের আগে ১০০% জুমে ছবির চারপাশ ও গ্রেডিয়েন্ট যাচাই করার অভ্যাস করুন।',
          },
        },
        {
          heading: {
            en: '2. Think Like a Designer Buying the File',
            bn: '২. ক্রেতা বা ডিজাইনারের প্রয়োজন অনুযায়ী তৈরি করুন',
          },
          body: {
            en: 'Buyers rarely want cluttered scenes. Clean negative space on one side of a background makes it instantly usable for website hero headlines, ad banners, or YouTube thumbnails.',
            bn: 'বায়াররা অগোছালো ডিজাইনের বদলে পরিষ্কার ও ব্যবহারযোগ্য অ্যাসেট খোঁজেন। ব্যাকগ্রাউন্ডের এক পাশে পর্যাপ্ত খালি জায়গা রাখলে সেটি ওয়েব ব্যানার বা থাম্বনেইলে সহজে ব্যবহার করা যায়।',
          },
        },
        {
          heading: {
            en: '3. Accurate Titles Beat Keyword Stuffing',
            bn: '৩. অপ্রাসঙ্গিক ট্যাগের চেয়ে সঠিক টাইটেল বেশি জরুরি',
          },
          body: {
            en: 'Write a clear 5–10 word descriptive title first, then order your top 10 keywords from most specific to broad concept. Relevance builds long-term search trust.',
            bn: 'প্রথমে ৫–১০ শব্দের স্পষ্ট টাইটেল লিখুন এবং প্রথম ১০টি কীওয়ার্ডে মূল বিষয়বস্তু রাখুন। প্রাসঙ্গিক কীওয়ার্ড দীর্ঘমেয়াদে ডাউনলোড বাড়ায়।',
          },
        },
      ],
    },
    {
      slug: 'starting-youtube-journey-2026',
      title: {
        en: 'Why I Am Starting YouTube While Building My Portfolio',
        bn: 'পোর্টফোলিও গড়ার পাশাপাশি কেন এখনই ইউটিউবিং শুরু করছি',
      },
      category: { en: 'YouTube Journey', bn: 'ইউটিউব যাত্রা' },
      readTime: { en: '4 min read', bn: '৪ মিনিট পাঠ' },
      publishedDate: '2026-12-02',
      excerpt: {
        en: 'You do not need a million-dollar studio or 10 years of results to start YouTube — documenting real progress builds real trust.',
        bn: 'ইউটিউব শুরু করতে বিশাল স্টুডিও বা কোটি টাকার আয় দেখানোর দরকার নেই — আপনার বাস্তব শেখার পথচলাই দর্শকদের সাথে বিশ্বাস তৈরি করে।',
      },
      tags: ['YouTube', 'Creator Mindset', 'Storytelling'],
      sections: [
        {
          heading: {
            en: 'Documenting Beats Pretending',
            bn: 'বাস্তব যাত্রা শেয়ার করাই সবচেয়ে বড় শক্তি',
          },
          body: {
            en: 'Many beginners wait until they feel "expert enough" before hitting record. In reality, people connect most with creators one or two steps ahead who explain obstacles clearly and honestly.',
            bn: 'অনেকেই এক্সপার্ট হওয়ার অপেক্ষায় ভিডিও বানানো শুরুই করেন না। অথচ দর্শকরা তাদের সাথেই বেশি সংযুক্ত হন যারা নিজের বর্তমান শেখা ও কাজ সৎভাবে তুলে ধরেন।',
          },
        },
        {
          heading: {
            en: 'How Microstock & YouTube Feed Each Other',
            bn: 'মাইক্রোস্টক ও ইউটিউব যেভাবে একে অপরকে সাহায্য করে',
          },
          body: {
            en: 'Every graphic workflow, keyword lesson, and design experiment from my contributor work naturally becomes an authentic video topic — and YouTube builds an audience around those creative skills.',
            bn: 'কন্ট্রিবিউটর সাইটে কাজ করতে গিয়ে প্রতিদিন যা শিখছি, তা নিয়েই তৈরি হবে আমার ইউটিউব কন্টেন্ট। এতে কাজের পাশাপাশি একটি নিজস্ব কমিউনিটি তৈরি হয়।',
          },
        },
      ],
    },
    {
      slug: 'diversifying-online-earning-creator-economy',
      title: {
        en: 'Combining Contributor Royalties, Freelancing & Content for Online Income',
        bn: 'কন্ট্রিবিউটর রয়্যালটি, স্কিল ও কন্টেন্ট মিলিয়ে অনলাইন আর্নিংয়ের কৌশল',
      },
      category: { en: 'Online Earning', bn: 'অনলাইন আর্নিং' },
      readTime: { en: '6 min read', bn: '৬ মিনিট পাঠ' },
      publishedDate: '2026-12-10',
      excerpt: {
        en: 'Relying on a single platform is risky. Here is the balanced 3-layer digital income model I am building step by step.',
        bn: 'একটি মাত্র প্ল্যাটফর্মের ওপর নির্ভর না করে ধাপে ধাপে একাধিক আয়ের উৎস গড়ে তোলার সহজ ফ্রেমওয়ার্ক।',
      },
      tags: ['Online Earning', 'Passive Assets', 'Strategy'],
      sections: [
        {
          heading: {
            en: 'Layer 1: Evergreen Digital Libraries',
            bn: 'ধাপ ১: এভারগ্রিন ডিজিটাল অ্যাসেট লাইব্রেরি',
          },
          body: {
            en: 'Uploading high-demand stock visuals across Adobe Stock, Shutterstock, Freepik, and Vecteezy creates an inventory that continues generating royalties long after upload day.',
            bn: 'একাধিক কন্ট্রিবিউটর সাইটে মানসম্মত ফাইল আপলোড করলে তা দীর্ঘদিন ধরে প্যাসিভ রয়্যালটি আয়ের ভিত্তি তৈরি করে।',
          },
        },
        {
          heading: {
            en: 'Layer 2: Audience & Education on YouTube',
            bn: 'ধাপ ২: ইউটিউবের মাধ্যমে অডিয়েন্স ও ট্রাস্ট বিল্ডিং',
          },
          body: {
            en: 'Content turns isolated skills into visibility, opening doors to ad revenue, affiliate recommendations for tools you genuinely use, and brand collaborations.',
            bn: 'নিয়মিত মানসম্মত ভিডিও কন্টেন্ট আপনাকে পরিচিতি দেয়, যা ভবিষ্যতে অ্যাড রেভিনিউ, কোলাবরেশন এবং নতুন সুযোগ তৈরি করে।',
          },
        },
        {
          heading: {
            en: 'Layer 3: Direct Client & Digital Products',
            bn: 'ধাপ ৩: ডাইরেক্ট সার্ভিস ও ডিজিটাল প্রোডাক্ট',
          },
          body: {
            en: 'Having a clean personal website ties everything together — clients and sponsors can inspect your portfolio directly and reach out in seconds.',
            bn: 'নিজস্ব একটি ফুল-ফ্লেজড ওয়েবসাইট থাকলে ক্লায়েন্ট বা স্পনসররা সহজেই আপনার কাজ দেখে সরাসরি যোগাযোগ করতে পারেন।',
          },
        },
      ],
    },
  ],
  testimonials: [
    {
      id: 'fb-01',
      clientName: 'Daniel Mercer',
      clientRole: { en: 'SaaS Product Designer', bn: 'SaaS প্রোডাক্ট ডিজাইনার' },
      country: 'United States',
      countryFlag: '🇺🇸',
      avatar: '/images/clients/client-us.svg',
      rating: 5,
      projectTag: '3D Abstract Pack',
      feedback: {
        en: 'Super clean glassmorphic backgrounds and isometric tech scenes. Saved our team hours of rendering on our latest SaaS launch page!',
        bn: 'অসাধারণ ক্লিন গ্লাসমর্ফিক ব্যাকগ্রাউন্ড ও আইসোমেট্রিক টেক সিন। আমাদের নতুন SaaS লঞ্চ পেজে দারুণভাবে কাজে লেগেছে!',
      },
    },
    {
      id: 'fb-02',
      clientName: 'Sophia Bennett',
      clientRole: { en: 'Creative Agency Lead', bn: 'ক্রিয়েটিভ এজেন্সি লিড' },
      country: 'United Kingdom',
      countryFlag: '🇬🇧',
      avatar: '/images/clients/client-uk.svg',
      rating: 5,
      projectTag: 'Brand Visuals',
      feedback: {
        en: 'Abrar delivers crisp, high-resolution contributor assets with balanced negative space. Ready for commercial campaigns straight away.',
        bn: 'Abrar-এর তৈরি অ্যাসেটগুলো অত্যন্ত হাই-রেজোলিউশন ও পরিপাটি। সরাসরি কমার্শিয়াল ক্যাম্পেইনে ব্যবহারের উপযোগী।',
      },
    },
    {
      id: 'fb-03',
      clientName: 'Lukas Weber',
      clientRole: { en: 'Digital Publisher', bn: 'ডিজিটাল পাবলিশার' },
      country: 'Germany',
      countryFlag: '🇩🇪',
      avatar: '/images/clients/client-de.svg',
      rating: 5,
      projectTag: 'Editorial Vectors',
      feedback: {
        en: 'Fast communication, thoughtful color harmony, and reliable commercial quality. Excited to follow his upcoming YouTube tutorials too.',
        bn: 'দ্রুত যোগাযোগ, চমৎকার কালার সেন্স এবং নির্ভরযোগ্য কমার্শিয়াল মান। তাঁর ইউটিউব চ্যানেলের ভিডিও দেখার অপেক্ষায় আছি।',
      },
    },
    {
      id: 'fb-04',
      clientName: 'Claire Tremblay',
      clientRole: { en: 'Content Creator & Coach', bn: 'কন্টেন্ট ক্রিয়েটর ও কোচ' },
      country: 'Canada',
      countryFlag: '🇨🇦',
      avatar: '/images/clients/client-ca.svg',
      rating: 5,
      projectTag: 'Gradient & Icon Kit',
      feedback: {
        en: 'The creator icon pack and silk aurora gradients gave our presentation decks and thumbnails a modern startup look immediately.',
        bn: 'ক্রিয়েটর আইকন প্যাক এবং অরোরা গ্রেডিয়েন্টগুলো আমাদের প্রেজেন্টেশন ও থাম্বনেইলে একদম আধুনিক লুক এনে দিয়েছে।',
      },
    },
  ],
};
