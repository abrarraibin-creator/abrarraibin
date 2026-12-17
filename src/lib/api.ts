import type { SiteConfigData } from '../types/site';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export const DEFAULT_CLOUDINARY_CLOUD_NAME = 'hmojhfbu';
export const DEFAULT_CLOUDINARY_UPLOAD_PRESET = 'abrarraibin';

export function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

export interface BackendHealth {
  reachable: boolean;
  database: string;
  adminConfigured: boolean;
  cloudinaryConfigured: boolean;
  cloudinaryCloudName: string;
}

export interface AdminSession {
  token: string;
  email: string;
  expiresAt: number;
}

export interface CloudinaryUploadResult {
  secureUrl: string;
  publicId: string;
  width: number;
  height: number;
}

export interface AdminInboxData {
  inquiries: Array<{
    id: string;
    name: string;
    email: string;
    topic: string;
    message: string;
    created_at: string;
  }>;
  subscribers: Array<{
    email: string;
    created_at: string;
  }>;
  suggestions: Array<{
    id: string;
    topic: string;
    created_at: string;
  }>;
  votes: Array<{
    episode_id: string;
    votes: number;
  }>;
}

export async function checkBackendHealth(): Promise<BackendHealth> {
  try {
    const res = await fetch(apiUrl('/api/health'));
    if (!res.ok) {
      return {
        reachable: false,
        database: 'offline',
        adminConfigured: false,
        cloudinaryConfigured: false,
        cloudinaryCloudName: '',
      };
    }
    const data = (await res.json()) as {
      ok?: boolean;
      database?: string;
      adminConfigured?: boolean;
      cloudinaryConfigured?: boolean;
      cloudinaryCloudName?: string;
    };
    return {
      reachable: Boolean(data.ok),
      database: data.database || 'unknown',
      adminConfigured: Boolean(data.adminConfigured),
      cloudinaryConfigured: Boolean(data.cloudinaryConfigured),
      cloudinaryCloudName: data.cloudinaryCloudName || '',
    };
  } catch {
    return {
      reachable: false,
      database: 'offline',
      adminConfigured: false,
      cloudinaryConfigured: false,
      cloudinaryCloudName: '',
    };
  }
}

export async function fetchRemoteSiteData(): Promise<{
  data: SiteConfigData | null;
  updatedAt: string | null;
} | null> {
  try {
    const res = await fetch(apiUrl('/api/site'));
    if (!res.ok) return null;
    return (await res.json()) as { data: SiteConfigData | null; updatedAt: string | null };
  } catch {
    return null;
  }
}

export async function saveRemoteSiteData(
  data: SiteConfigData,
  token: string
): Promise<{ ok: boolean; updatedAt?: string; error?: string }> {
  try {
    const res = await fetch(apiUrl('/api/site'), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });
    const payload = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      updatedAt?: string;
      error?: string;
    };
    if (!res.ok) {
      return { ok: false, error: payload.error || `Request failed (${res.status})` };
    }
    return { ok: true, updatedAt: payload.updatedAt };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to reach Cloudflare API.',
    };
  }
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<{ ok: true; session: AdminSession } | { ok: false; error: string; status: number }> {
  try {
    const res = await fetch(apiUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const payload = (await res.json().catch(() => ({}))) as {
      token?: string;
      email?: string;
      expiresAt?: number;
      error?: string;
    };
    if (!res.ok || !payload.token || !payload.email) {
      return {
        ok: false,
        error: payload.error || 'Authentication failed.',
        status: res.status,
      };
    }
    return {
      ok: true,
      session: {
        token: payload.token,
        email: payload.email,
        expiresAt: payload.expiresAt || Date.now() + 7 * 24 * 60 * 60 * 1000,
      },
    };
  } catch {
    return {
      ok: false,
      error: 'Cloudflare API is unreachable. Start local Worker (`npm run cf:dev`) or deploy Worker.',
      status: 0,
    };
  }
}

export async function verifyAdminSession(
  token: string
): Promise<'valid' | 'invalid' | 'unknown'> {
  try {
    const res = await fetch(apiUrl('/api/auth/me'), {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) return 'valid';
    if (res.status === 401 || res.status === 403) return 'invalid';
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

export async function uploadImageToCloudinary(
  file: File,
  token: string | null,
  unsignedFallback?: { cloudName: string; uploadPreset: string }
): Promise<CloudinaryUploadResult> {
  const cloudName =
    unsignedFallback?.cloudName ||
    (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined) ||
    DEFAULT_CLOUDINARY_CLOUD_NAME;
  const uploadPreset =
    unsignedFallback?.uploadPreset ||
    (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined) ||
    DEFAULT_CLOUDINARY_UPLOAD_PRESET;

  // 1. Try Signed Upload via Cloudflare Worker first (most secure)
  if (token) {
    try {
      const sigRes = await fetch(apiUrl('/api/cloudinary/signature'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ folder: 'abrar-raibin-site' }),
      });

      if (sigRes.ok) {
        const sig = (await sigRes.json()) as {
          cloudName: string;
          apiKey: string;
          timestamp: number;
          folder: string;
          signature: string;
        };

        const form = new FormData();
        form.append('file', file);
        form.append('api_key', sig.apiKey);
        form.append('timestamp', String(sig.timestamp));
        form.append('folder', sig.folder);
        form.append('signature', sig.signature);

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`,
          { method: 'POST', body: form }
        );
        const uploaded = (await uploadRes.json()) as {
          secure_url?: string;
          public_id?: string;
          width?: number;
          height?: number;
          error?: { message?: string };
        };

        if (!uploadRes.ok || !uploaded.secure_url) {
          throw new Error(uploaded.error?.message || 'Cloudinary upload failed.');
        }

        return {
          secureUrl: uploaded.secure_url,
          publicId: uploaded.public_id || '',
          width: uploaded.width || 0,
          height: uploaded.height || 0,
        };
      }
    } catch (err) {
      if (!cloudName || !uploadPreset) {
        throw err instanceof Error ? err : new Error('Signed Cloudinary upload failed.');
      }
    }
  }

  // 2. Fallback: Unsigned Upload Preset if provided
  if (!cloudName || !uploadPreset) {
    throw new Error(
      'Cloudinary is not configured yet. Add CLOUDINARY_* secrets on Cloudflare Worker or enter Cloud Name + Unsigned Upload Preset below.'
    );
  }

  const form = new FormData();
  form.append('file', file);
  form.append('upload_preset', uploadPreset);
  form.append('folder', 'abrar-raibin-site');

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const data = (await res.json()) as {
    secure_url?: string;
    public_id?: string;
    width?: number;
    height?: number;
    error?: { message?: string };
  };
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || 'Cloudinary unsigned upload failed.');
  }

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id || '',
    width: data.width || 0,
    height: data.height || 0,
  };
}

export async function submitContactInquiry(payload: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<boolean> {
  try {
    const res = await fetch(apiUrl('/api/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitLaunchSubscriber(email: string): Promise<boolean> {
  try {
    const res = await fetch(apiUrl('/api/youtube/subscribe'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitTopicSuggestion(topic: string): Promise<boolean> {
  try {
    const res = await fetch(apiUrl('/api/youtube/suggest'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchEpisodeVotes(): Promise<Record<string, number> | null> {
  try {
    const res = await fetch(apiUrl('/api/youtube/votes'));
    if (!res.ok) return null;
    const data = (await res.json()) as { counts?: Record<string, number> };
    return data.counts || null;
  } catch {
    return null;
  }
}

export async function toggleRemoteEpisodeVote(
  episodeId: string,
  delta: 1 | -1
): Promise<number | null> {
  try {
    const res = await fetch(apiUrl('/api/youtube/vote'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ episodeId, delta }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { votes?: number };
    return typeof data.votes === 'number' ? data.votes : null;
  } catch {
    return null;
  }
}

export async function fetchAdminInbox(token: string): Promise<AdminInboxData | null> {
  try {
    const res = await fetch(apiUrl('/api/admin/inbox'), {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return (await res.json()) as AdminInboxData;
  } catch {
    return null;
  }
}

export async function deleteAdminInboxItem(
  token: string,
  kind: 'inquiry' | 'subscriber' | 'suggestion',
  id: string
): Promise<boolean> {
  try {
    const res = await fetch(apiUrl(`/api/admin/inbox/${kind}/${encodeURIComponent(id)}`), {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch {
    return false;
  }
}
