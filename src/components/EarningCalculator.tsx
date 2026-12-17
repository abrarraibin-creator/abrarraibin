import { Calculator, Info, TrendingUp, Upload, Video } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/useApp';

export function EarningCalculator() {
  const { lang } = useApp();
  const [monthlyUploads, setMonthlyUploads] = useState(40);
  const [monthsActive, setMonthsActive] = useState(12);
  const [downloadsPer100, setDownloadsPer100] = useState(18);
  const [avgRoyalty, setAvgRoyalty] = useState(0.55);
  const [youtubePerMonth, setYoutubePerMonth] = useState(4);

  const totalAssets = monthlyUploads * monthsActive;
  const estMonthlyDownloads = Math.round((totalAssets / 100) * downloadsPer100);
  const estMonthlyStockIncome = Math.round(estMonthlyDownloads * avgRoyalty);
  const totalVideosYear = youtubePerMonth * 12;

  return (
    <div className="liquid-glass rounded-[28px] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sky-500/15 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
            <Calculator className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Interactive Creator Planner' : 'ইন্টারঅ্যাক্টিভ ক্রিয়েটর প্ল্যানার'}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
            {lang === 'en'
              ? 'Microstock & Consistency Milestone Estimator'
              : 'মাইক্রোস্টক ও ধারাবাহিকতা গোল ক্যালকুলেটর'}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4a5d7a] dark:text-[#98aecb]">
            {lang === 'en'
              ? 'Explore how steady monthly uploads on contributor sites and regular YouTube publishing compound over time.'
              : 'প্রতি মাসে নিয়মিত স্টক ফাইল আপলোড এবং ইউটিউব ভিডিও পাবলিশ করলে সময়ের সাথে লাইব্রেরি কীভাবে বড় হয় তা দেখুন।'}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="calc-uploads" className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Approved Assets Uploaded / Month' : 'প্রতি মাসে অ্যাপ্রুভড অ্যাসেট'}
              </label>
              <span className="rounded-full bg-sky-500/12 px-3 py-0.5 font-display font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                {monthlyUploads}
              </span>
            </div>
            <input
              id="calc-uploads"
              type="range"
              min={10}
              max={200}
              step={5}
              value={monthlyUploads}
              onChange={(e) => setMonthlyUploads(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-sky-500"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="calc-months" className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Consistency Horizon (Months)' : 'কাজের সময়কাল (মাস)'}
              </label>
              <span className="rounded-full bg-sky-500/12 px-3 py-0.5 font-display font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                {monthsActive} {lang === 'en' ? 'mo' : 'মাস'}
              </span>
            </div>
            <input
              id="calc-months"
              type="range"
              min={1}
              max={36}
              step={1}
              value={monthsActive}
              onChange={(e) => setMonthsActive(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-sky-500"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="calc-dl" className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                  {lang === 'en' ? 'Downloads / 100 Assets' : '১০০ ফাইলে ডাউনলোড'}
                </label>
                <span className="rounded-full bg-cyan-500/12 px-2.5 py-0.5 font-display text-xs font-bold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  {downloadsPer100}/mo
                </span>
              </div>
              <input
                id="calc-dl"
                type="range"
                min={5}
                max={80}
                step={1}
                value={downloadsPer100}
                onChange={(e) => setDownloadsPer100(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-cyan-500"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="calc-royalty" className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                  {lang === 'en' ? 'Avg. Royalty / Download' : 'গড় রয়্যালটি / ডাউনলোড'}
                </label>
                <span className="rounded-full bg-cyan-500/12 px-2.5 py-0.5 font-display text-xs font-bold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  ${avgRoyalty.toFixed(2)}
                </span>
              </div>
              <input
                id="calc-royalty"
                type="range"
                min={0.25}
                max={1.5}
                step={0.05}
                value={avgRoyalty}
                onChange={(e) => setAvgRoyalty(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-cyan-500"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="calc-yt" className="font-semibold text-[#0b162c] dark:text-[#f0f7ff]">
                {lang === 'en' ? 'Planned YouTube Videos / Month' : 'প্রতি মাসে ইউটিউব ভিডিও'}
              </label>
              <span className="rounded-full bg-blue-500/12 px-3 py-0.5 font-display font-bold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
                {youtubePerMonth}
              </span>
            </div>
            <input
              id="calc-yt"
              type="range"
              min={1}
              max={16}
              step={1}
              value={youtubePerMonth}
              onChange={(e) => setYoutubePerMonth(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-sky-500/15 bg-white/55 p-5 dark:bg-[#071226]/70 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xs dark:border-sky-400/15 dark:bg-[#0c1a36]/80">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                <Upload className="h-3.5 w-3.5 text-sky-500" />
                {lang === 'en' ? 'Portfolio Library' : 'মোট অ্যাসেট'}
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {totalAssets.toLocaleString()}
              </p>
              <p className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'licensable files' : 'লাইসেন্সযোগ্য ফাইল'}
              </p>
            </div>

            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xs dark:border-sky-400/15 dark:bg-[#0c1a36]/80">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                <TrendingUp className="h-3.5 w-3.5 text-cyan-500" />
                {lang === 'en' ? 'Est. Downloads' : 'সম্ভাব্য ডাউনলোড'}
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {estMonthlyDownloads.toLocaleString()}
              </p>
              <p className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'per month' : 'প্রতি মাসে'}
              </p>
            </div>

            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xs dark:border-sky-400/15 dark:bg-[#0c1a36]/80">
              <div className="text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'Stock Projection' : 'স্টক আনুমানিক আয়'}
              </div>
              <p className="mt-2 bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text font-display text-2xl font-bold text-transparent dark:from-sky-300 dark:to-cyan-300">
                ${estMonthlyStockIncome.toLocaleString()}
              </p>
              <p className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'indicative / mo' : 'সম্ভাব্য মাসিক'}
              </p>
            </div>

            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xs dark:border-sky-400/15 dark:bg-[#0c1a36]/80">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#4a5d7a] dark:text-[#98aecb]">
                <Video className="h-3.5 w-3.5 text-[#ef4444]" />
                {lang === 'en' ? 'YouTube Output' : 'ইউটিউব ভিডিও'}
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
                {totalVideosYear}
              </p>
              <p className="text-[11px] text-[#4a5d7a] dark:text-[#98aecb]">
                {lang === 'en' ? 'videos / 12 months' : 'ভিডিও / ১ বছরে'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-2xl border border-sky-500/12 bg-white/80 p-3 text-[11px] leading-relaxed text-[#4a5d7a] dark:bg-[#0c1a36]/80 dark:text-[#98aecb]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
            <span>
              {lang === 'en'
                ? 'Scenario simulator only — microstock downloads & YouTube growth vary widely based on asset quality, niche demand, SEO keywords, and buyer trends.'
                : 'এটি শুধুমাত্র একটি পরিকল্পনা ক্যালকুলেটর — বাস্তব ডাউনলোড ও আয় নির্ভর করে কাজের মান, সঠিক কীওয়ার্ড, নিশ চাহিদা ও ধারাবাহিকতার ওপর।'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
