import { describe, expect, it } from 'vitest';
import worker from './index';

// Lightweight in-memory D1 mock for verifying Worker SQL routes & auth logic
function createMockD1(): D1Database {
  let siteConfig: { data_json: string; updated_at: string } | null = null;
  let inquiries: Array<{
    id: string;
    name: string;
    email: string;
    topic: string;
    message: string;
    created_at: string;
  }> = [];
  const subscribers: Array<{ email: string; created_at: string }> = [];
  const suggestions: Array<{ id: string; topic: string; created_at: string }> = [];
  const votes = new Map<string, number>();

  const db = {
    prepare(sql: string) {
      let params: unknown[] = [];
      const stmt = {
        bind(...args: unknown[]) {
          params = args;
          return stmt;
        },
        async first<T>() {
          if (sql.includes('FROM site_config')) {
            return (siteConfig as T) || null;
          }
          if (sql.includes('SELECT votes FROM episode_votes')) {
            const ep = String(params[0]);
            return { votes: votes.get(ep) || 0 } as T;
          }
          return null;
        },
        async all<T>() {
          if (sql.includes('FROM contact_inquiries')) {
            return { results: inquiries as T[] };
          }
          if (sql.includes('FROM launch_subscribers')) {
            return { results: subscribers as T[] };
          }
          if (sql.includes('FROM topic_suggestions')) {
            return { results: suggestions as T[] };
          }
          if (sql.includes('FROM episode_votes')) {
            return {
              results: Array.from(votes.entries()).map(([episode_id, count]) => ({
                episode_id,
                votes: count,
              })) as T[],
            };
          }
          return { results: [] as T[] };
        },
        async run() {
          if (sql.startsWith('INSERT INTO site_config')) {
            siteConfig = {
              data_json: String(params[0]),
              updated_at: String(params[1]),
            };
          } else if (sql.startsWith('INSERT INTO contact_inquiries')) {
            inquiries.push({
              id: String(params[0]),
              name: String(params[1]),
              email: String(params[2]),
              topic: String(params[3]),
              message: String(params[4]),
              created_at: String(params[5]),
            });
          } else if (sql.startsWith('INSERT OR IGNORE INTO launch_subscribers')) {
            const email = String(params[0]);
            if (!subscribers.some((s) => s.email === email)) {
              subscribers.push({ email, created_at: String(params[1]) });
            }
          } else if (sql.startsWith('INSERT INTO topic_suggestions')) {
            suggestions.push({
              id: String(params[0]),
              topic: String(params[1]),
              created_at: String(params[2]),
            });
          } else if (sql.startsWith('INSERT INTO episode_votes')) {
            const ep = String(params[0]);
            const delta = Number(params[2] ?? params[1]);
            const current = votes.get(ep) || 0;
            votes.set(ep, Math.max(0, current + delta));
          } else if (sql.startsWith('DELETE FROM contact_inquiries')) {
            inquiries = inquiries.filter((i) => i.id !== String(params[0]));
          }
          return { success: true };
        },
      };
      return stmt;
    },
    async batch(statements: unknown[]) {
      return statements.map(() => ({ success: true }));
    },
  };
  return db as unknown as D1Database;
}

function createEnv(): Env {
  return {
    DB: createMockD1(),
    ASSETS: { fetch: async () => new Response('Not found', { status: 404 }) } as unknown as Fetcher,
    ALLOWED_ORIGIN: '*',
    ADMIN_EMAIL: 'abrar@gmail.com',
    ADMIN_PASSWORD: 'super-secret-password',
    JWT_SECRET: 'test-jwt-secret-key-at-least-32-chars',
    CLOUDINARY_CLOUD_NAME: 'demo-cloud',
    CLOUDINARY_API_KEY: '123456789',
    CLOUDINARY_API_SECRET: 'my-cloudinary-secret',
  };
}

describe('Cloudflare Worker API & Auth', () => {
  it('reports health status accurately', async () => {
    const env = createEnv();
    const res = await worker.fetch(new Request('https://example.com/api/health'), env);
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      ok: boolean;
      adminConfigured: boolean;
      cloudinaryConfigured: boolean;
    };
    expect(body.ok).toBe(true);
    expect(body.adminConfigured).toBe(true);
    expect(body.cloudinaryConfigured).toBe(true);
  });

  it('rejects invalid credentials and authenticates valid Gmail + Password', async () => {
    const env = createEnv();

    const badRes = await worker.fetch(
      new Request('https://example.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'abrar@gmail.com', password: 'wrong-password' }),
      }),
      env
    );
    expect(badRes.status).toBe(401);

    const goodRes = await worker.fetch(
      new Request('https://example.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'ABRAR@gmail.com', password: 'super-secret-password' }),
      }),
      env
    );
    expect(goodRes.status).toBe(200);
    const authBody = (await goodRes.json()) as { token: string; email: string };
    expect(authBody.email).toBe('abrar@gmail.com');
    expect(authBody.token.split('.')).toHaveLength(3);

    // Unauthenticated PUT /api/site must fail
    const unauthPut = await worker.fetch(
      new Request('https://example.com/api/site', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { profile: { name: 'Hacked' } } }),
      }),
      env
    );
    expect(unauthPut.status).toBe(401);

    // Authenticated PUT /api/site persists to D1 and GET /api/site reads it back
    const authPut = await worker.fetch(
      new Request('https://example.com/api/site', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authBody.token}`,
        },
        body: JSON.stringify({ data: { profile: { name: 'Md Abrar Raibin Pro' } } }),
      }),
      env
    );
    expect(authPut.status).toBe(200);

    const getRes = await worker.fetch(new Request('https://example.com/api/site'), env);
    const getBody = (await getRes.json()) as { data: { profile: { name: string } } };
    expect(getBody.data.profile.name).toBe('Md Abrar Raibin Pro');

    // Authenticated Cloudinary signature endpoint returns valid signature payload
    const sigRes = await worker.fetch(
      new Request('https://example.com/api/cloudinary/signature', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authBody.token}`,
        },
        body: JSON.stringify({ folder: 'abrar-raibin-site' }),
      }),
      env
    );
    expect(sigRes.status).toBe(200);
    const sigBody = (await sigRes.json()) as {
      cloudName: string;
      apiKey: string;
      signature: string;
      folder: string;
    };
    expect(sigBody.cloudName).toBe('demo-cloud');
    expect(sigBody.apiKey).toBe('123456789');
    expect(sigBody.folder).toBe('abrar-raibin-site');
    expect(sigBody.signature).toHaveLength(40);
  });

  it('stores contact inquiries in D1 and exposes them only to authenticated admin', async () => {
    const env = createEnv();

    const postContact = await worker.fetch(
      new Request('https://example.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Sarah',
          email: 'sarah@example.com',
          topic: 'Thumbnail Design',
          message: 'Looking to hire for 10 thumbnails.',
        }),
      }),
      env
    );
    expect(postContact.status).toBe(201);

    const unauthInbox = await worker.fetch(new Request('https://example.com/api/admin/inbox'), env);
    expect(unauthInbox.status).toBe(401);

    const loginRes = await worker.fetch(
      new Request('https://example.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'abrar@gmail.com', password: 'super-secret-password' }),
      }),
      env
    );
    const { token } = (await loginRes.json()) as { token: string };

    const authInbox = await worker.fetch(
      new Request('https://example.com/api/admin/inbox', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      env
    );
    expect(authInbox.status).toBe(200);
    const inboxBody = (await authInbox.json()) as {
      inquiries: Array<{ name: string; message: string }>;
    };
    expect(inboxBody.inquiries).toHaveLength(1);
    expect(inboxBody.inquiries[0].name).toBe('Sarah');
  });
});
