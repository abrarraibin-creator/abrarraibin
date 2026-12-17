import { CheckCircle2, Mail, MapPin, MessageCircle, MessageSquare, Send, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useApp } from '../context/useApp';
import { submitContactInquiry } from '../lib/api';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

const INQUIRY_STORAGE_KEY = 'abrar_contact_inquiries_v1';

export function ContactPage() {
  const { lang, siteData, t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Custom Design & Visuals');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [inquiries, setInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(INQUIRY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const entry: SavedInquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    };
    const next = [entry, ...inquiries];
    setInquiries(next);
    localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
    void submitContactInquiry({
      name: entry.name,
      email: entry.email,
      topic: entry.topic,
      message: entry.message,
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const faqs = [
    {
      q: {
        en: 'What type of contributor assets do you specialize in?',
        bn: 'আপনি মূলত কোন ধরনের কন্ট্রিবিউটর অ্যাসেট নিয়ে কাজ করেন?',
      },
      a: {
        en: 'Abstract 3D renders, clean vector illustrations, gradient backgrounds, editorial prints, and UI/creator icon packs built for Adobe Stock and other microstock marketplaces.',
        bn: 'অ্যাডোবি স্টকসহ বিভিন্ন মাইক্রোস্টক সাইটের জন্য থ্রি-ডি অ্যাবস্ট্র্যাক্ট, ভেক্টর ইলাস্ট্রেশন, গ্রেডিয়েন্ট ব্যাকগ্রাউন্ড এবং ক্রিয়েটর আইকন প্যাক নিয়ে কাজ করি।',
      },
    },
    {
      q: {
        en: 'When is your YouTube channel launching?',
        bn: 'আপনার ইউটিউব চ্যানেল কবে শুরু হচ্ছে?',
      },
      a: {
        en: 'Currently scripting Episode 01 covering beginner Adobe Stock onboarding and practical creator workflows. Join the launch list on the YouTube page to be notified first!',
        bn: 'এখন প্রথম পর্বের স্ক্রিপ্ট ও প্রোডাকশনের কাজ চলছে। খুব শীঘ্রই অ্যাডোবি স্টক ও অনলাইন আর্নিং গাইড নিয়ে প্রথম ভিডিও আসছে।',
      },
    },
    {
      q: {
        en: 'Can we collaborate on thumbnails, visuals, or content?',
        bn: 'থাম্বনেইল, ডিজাইন বা ইউটিউব কোলাবরেশনের জন্য কি যোগাযোগ করা যাবে?',
      },
      a: {
        en: 'Yes! Use this form or reach out by email with your project goals, timeline, and reference style.',
        bn: 'অবশ্যই! প্রজেক্টের বিবরণ ও সময়সীমা জানিয়ে এই ফর্ম বা ইমেইলে বার্তা পাঠাতে পারেন।',
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t(siteData.profile.availability)}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#0b162c] dark:text-[#f0f7ff] sm:text-5xl">
            {lang === 'en' ? "Let's Build & Collaborate" : 'একসাথে কাজ বা যোগাযোগ করুন'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
            {lang === 'en'
              ? 'Reach out for custom graphic assets, YouTube thumbnail work, microstock workflow discussions, or creator partnerships.'
              : 'কাস্টম ডিজাইন অ্যাসেট, ইউটিউব থাম্বনেইল, কন্ট্রিবিউটর গাইডলাইন কিংবা ক্রিয়েটিভ কোলাবরেশনের জন্য সরাসরি মেসেজ পাঠান।'}
          </p>

          <div className="mt-8 space-y-4">
            <div className="liquid-glass flex items-center gap-3.5 rounded-[22px] p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-300">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
                  {lang === 'en' ? 'Direct Email' : 'সরাসরি ইমেইল'}
                </p>
                <a
                  href={`mailto:${siteData.profile.email}`}
                  className="font-display text-sm font-bold text-[#0b162c] hover:text-sky-600 dark:text-[#f0f7ff]"
                >
                  {siteData.profile.email}
                </a>
              </div>
            </div>

            {siteData.profile.whatsapp && (
              <div className="liquid-glass flex items-center gap-3.5 rounded-[22px] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
                    {lang === 'en' ? 'WhatsApp Direct' : 'হোয়াটসঅ্যাপ'}
                  </p>
                  <a
                    href={`https://wa.me/${siteData.profile.whatsapp.replace(/[^\d]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-300"
                  >
                    {siteData.profile.whatsapp}
                  </a>
                </div>
              </div>
            )}

            <div className="liquid-glass flex items-center gap-3.5 rounded-[22px] p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#4a5d7a] dark:text-[#98aecb]">
                  {lang === 'en' ? 'Location' : 'অবস্থান'}
                </p>
                <p className="font-display text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                  {t(siteData.profile.location)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {lang === 'en' ? 'Quick Answers' : 'সাধারণ প্রশ্নোত্তর'}
            </h2>
            {faqs.map((faq) => (
              <div key={faq.q.en} className="liquid-glass rounded-[20px] p-4">
                <h3 className="font-display text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                  {t(faq.q)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4a5d7a] dark:text-[#98aecb]">
                  {t(faq.a)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="liquid-glass rounded-[28px] p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-sky-500" />
              <h2 className="font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Send a Message' : 'বার্তা পাঠান'}
              </h2>
            </div>

            {submitted && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold">
                    {lang === 'en' ? 'Message saved successfully!' : 'আপনার বার্তা সফলভাবে সংরক্ষিত হয়েছে!'}
                  </p>
                  <p className="mt-1 text-xs opacity-90">
                    {lang === 'en'
                      ? `For instant email delivery, you can also send directly to ${siteData.profile.email}.`
                      : `সরাসরি ইমেইলে পাঠাতে চাইলে ${siteData.profile.email} ঠিকানায় ইমেইল করুন।`}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
                >
                  {lang === 'en' ? 'Your Name' : 'আপনার নাম'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Full name' : 'পূর্ণ নাম লিখুন'}
                  className="w-full rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
                >
                  {lang === 'en' ? 'Email Address' : 'ইমেইল ঠিকানা'}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-topic"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
              >
                {lang === 'en' ? 'Topic' : 'বিষয়'}
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
              >
                <option value="Custom Design & Visuals">
                  {lang === 'en' ? 'Custom Design & Stock Visuals' : 'কাস্টম ডিজাইন ও গ্রাফিক্স'}
                </option>
                <option value="YouTube Collab & Sponsorship">
                  {lang === 'en' ? 'YouTube Collab & Sponsorship' : 'ইউটিউব কোলাবরেশন ও স্পনসরশিপ'}
                </option>
                <option value="Contributor Mentoring / Question">
                  {lang === 'en' ? 'Contributor Question / Networking' : 'কন্ট্রিবিউটর পরামর্শ ও নেটওয়ার্কিং'}
                </option>
                <option value="General Inquiry">
                  {lang === 'en' ? 'General Inquiry' : 'সাধারণ যোগাযোগ'}
                </option>
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-msg"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
              >
                {lang === 'en' ? 'Message' : 'বিস্তারিত বার্তা'}
              </label>
              <textarea
                id="contact-msg"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Tell me about your idea, project, or collaboration...'
                    : 'আপনার প্রজেক্ট বা আইডিয়া সম্পর্কে বিস্তারিত লিখুন...'
                }
                className="w-full rounded-2xl border border-sky-500/20 bg-white/85 px-4 py-3 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/80 dark:text-[#f0f7ff]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                {lang === 'en' ? 'Send Message' : 'বার্তা পাঠান'}
              </button>

              <a
                href={`mailto:${siteData.profile.email}?subject=${encodeURIComponent(topic)}`}
                className="liquid-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#0b162c] dark:text-[#f0f7ff]"
              >
                <Mail className="h-4 w-4 text-sky-500" />
                {lang === 'en' ? 'Open Email App' : 'ইমেইল অ্যাপ খুলুন'}
              </a>
            </div>
          </form>

          {inquiries.length > 0 && (
            <div className="liquid-glass mt-6 rounded-[24px] p-5">
              <h3 className="font-display text-sm font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Recent Sent Messages (Saved Locally)' : 'সাম্প্রতিক পাঠানো বার্তা'}
              </h3>
              <div className="mt-3 space-y-2.5">
                {inquiries.slice(0, 3).map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-white/70 bg-white/75 p-3 text-xs dark:border-sky-400/15 dark:bg-[#071226]/75"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                      <span>{inq.topic}</span>
                      <span className="text-[11px] font-normal text-[#4a5d7a] dark:text-[#98aecb]">
                        {inq.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 text-[#4a5d7a] dark:text-[#98aecb]">{inq.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
