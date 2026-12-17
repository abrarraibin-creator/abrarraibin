import { CheckCircle2, ImagePlus, Loader2, UploadCloud } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import { useApp } from '../context/useApp';
import { uploadImageToCloudinary } from '../lib/api';
import { compressImageFile, formatBytes } from '../lib/imageCompression';

interface CloudinaryImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onAutoSave?: (url: string) => Promise<void> | void;
  maxDimension?: number;
  unsignedConfig?: { cloudName: string; uploadPreset: string };
}

export function CloudinaryImageField({
  label,
  value,
  onChange,
  onAutoSave,
  maxDimension = 1400,
  unsignedConfig,
}: CloudinaryImageFieldProps) {
  const { lang, adminSession } = useApp();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadNote, setUploadNote] = useState('');

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setUploadNote('');
    setUploading(true);
    try {
      const compressed = await compressImageFile(file, { maxDimension, quality: 0.82 });
      const res = await uploadImageToCloudinary(
        compressed.file,
        adminSession?.token || null,
        unsignedConfig
      );
      onChange(res.secureUrl);
      if (onAutoSave) {
        await onAutoSave(res.secureUrl);
      }

      const sizeInfo = compressed.wasCompressed
        ? ` (${formatBytes(compressed.originalBytes)} → ${formatBytes(compressed.compressedBytes)})`
        : '';
      setUploadNote(
        lang === 'en'
          ? `Uploaded${onAutoSave ? ' & Auto-Saved' : ''} to Cloudinary!${sizeInfo}`
          : `কম্প্রেস করে Cloudinary-তে আপলোড${onAutoSave ? ' ও অটো-সেভ' : ''} হয়েছে!${sizeInfo}`
      );
      setTimeout(() => setUploadNote(''), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cloudinary upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2 rounded-2xl border border-sky-500/18 bg-white/60 p-3.5 dark:bg-[#071226]/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]">
          {label}
        </label>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-sky-500/25 transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <UploadCloud className="h-3.5 w-3.5" />
          )}
          {uploading
            ? lang === 'en'
              ? 'Compressing & Uploading...'
              : 'কম্প্রেস ও আপলোড হচ্ছে...'
            : lang === 'en'
            ? 'Upload (Auto-Compress)'
            : 'ছবি আপলোড (অটো-সেভ)'}
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-sky-500/15 bg-white dark:bg-[#0b162c]">
          {value ? (
            <img src={value} alt={label} className="h-full w-full object-contain" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#4a5d7a]">
              <ImagePlus className="h-5 w-5 opacity-40" />
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://res.cloudinary.com/... or /images/..."
          className="w-full rounded-xl border border-sky-500/18 bg-white px-3 py-2 text-xs text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#0b162c] dark:text-[#f0f7ff]"
        />
      </div>

      {uploadNote && (
        <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{uploadNote}</span>
        </p>
      )}
      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
    </div>
  );
}
