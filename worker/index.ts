type WorkerEnv = Env & {
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  JWT_SECRET?: string;
  CLOUDINARY_CLOUD_NAME?: string;
  CLOUDINARY_API_KEY?: string;
  CLOUDINARY_API_SECRET?: string;
};

const encoder = new TextEncoder();

function corsHeaders(env: WorkerEnv, request: Request): Record<string, string> {
  const reqOrigin = request.headers.get('Origin') || '*';
  const configuredOrigin: string = env.ALLOWED_ORIGIN || '*';
  const allowed = configuredOrigin !== '*' ? configuredOrigin : reqOrigin;
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  env: WorkerEnv,
  request: Request
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(env, request),
    },
  });
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Hex(input: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', encoder.encode(input));
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha1Hex(input: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-1', encoder.encode(input));
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function timingSafeCompare(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([sha256Hex(a), sha256Hex(b)]);
  let diff = 0;
  for (let i = 0; i < hashA.length; i += 1) {
    diff |= hashA.charCodeAt(i) ^ hashB.charCodeAt(i);
  }
  return diff === 0;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function signAdminToken(email: string, secret: string): Promise<{ token: string; expiresAt: number }> {
  const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000;
  const header = toBase64Url(encoder.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const payload = toBase64Url(encoder.encode(JSON.stringify({ email, role: 'admin', exp: expiresAt })));
  const data = `${header}.${payload}`;
  const key = await getHmacKey(secret);
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  const signature = toBase64Url(new Uint8Array(sigBuffer));
  return { token: `${data}.${signature}`, expiresAt };
}

async function verifyAdminToken(
  request: Request,
  env: WorkerEnv
): Promise<{ valid: boolean; email?: string }> {
  const secret = env.JWT_SECRET;
  if (!secret) return { valid: false };

  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return { valid: false };

  const parts = match[1].split('.');
  if (parts.length !== 3) return { valid: false };

  const [header, payload, signature] = parts;
  const key = await getHmacKey(secret);
  const isValidSig = await crypto.subtle.verify(
    'HMAC',
    key,
    fromBase64Url(signature),
    encoder.encode(`${header}.${payload}`)
  );

  if (!isValidSig) return { valid: false };

  try {
    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as {
      email?: string;
      exp?: number;
      role?: string;
    };
    if (!decoded.exp || Date.now() > decoded.exp || decoded.role !== 'admin') {
      return { valid: false };
    }
    return { valid: true, email: decoded.email };
  } catch {
    return { valid: false };
  }
}

async function ensureTables(db: D1Database): Promise<void> {
  await db.batch([
    db.prepare(
      'CREATE TABLE IF NOT EXISTS site_config (id INTEGER PRIMARY KEY CHECK (id = 1), data_json TEXT NOT NULL, updated_at TEXT NOT NULL)'
    ),
    db.prepare(
      'CREATE TABLE IF NOT EXISTS contact_inquiries (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, topic TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL)'
    ),
    db.prepare(
      'CREATE TABLE IF NOT EXISTS launch_subscribers (email TEXT PRIMARY KEY, created_at TEXT NOT NULL)'
    ),
    db.prepare(
      'CREATE TABLE IF NOT EXISTS topic_suggestions (id TEXT PRIMARY KEY, topic TEXT NOT NULL, created_at TEXT NOT NULL)'
    ),
    db.prepare(
      'CREATE TABLE IF NOT EXISTS episode_votes (episode_id TEXT PRIMARY KEY, votes INTEGER NOT NULL DEFAULT 0)'
    ),
  ]);
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: corsHeaders(env, request) });
    }

    if (!url.pathname.startsWith('/api/')) {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return new Response('Not found', { status: 404 });
    }

    try {
      if (url.pathname === '/api/health' && request.method === 'GET') {
        return jsonResponse(
          {
            ok: true,
            database: env.DB ? 'd1-bound' : 'missing',
            adminConfigured: Boolean(env.ADMIN_EMAIL && env.ADMIN_PASSWORD && env.JWT_SECRET),
            cloudinaryConfigured: Boolean(
              env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET
            ),
            cloudinaryCloudName: env.CLOUDINARY_CLOUD_NAME || '',
          },
          200,
          env,
          request
        );
      }

      if (!env.DB) {
        return jsonResponse({ error: 'Cloudflare D1 binding (DB) is not configured.' }, 500, env, request);
      }

      await ensureTables(env.DB);

      // Public: Get site configuration
      if (url.pathname === '/api/site' && request.method === 'GET') {
        const row = await env.DB.prepare('SELECT data_json, updated_at FROM site_config WHERE id = 1').first<{
          data_json: string;
          updated_at: string;
        }>();
        if (!row) {
          return jsonResponse({ data: null, updatedAt: null }, 200, env, request);
        }
        return jsonResponse(
          { data: JSON.parse(row.data_json), updatedAt: row.updated_at },
          200,
          env,
          request
        );
      }

      // Admin Auth: Login with Gmail + Password
      if (url.pathname === '/api/auth/login' && request.method === 'POST') {
        if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.JWT_SECRET) {
          return jsonResponse(
            {
              error:
                'Admin secrets (ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET) are not configured on Cloudflare Worker yet.',
            },
            503,
            env,
            request
          );
        }

        const body = (await request.json()) as { email?: string; password?: string };
        const inputEmail = (body.email || '').trim().toLowerCase();
        const inputPass = body.password || '';
        const expectedEmail = env.ADMIN_EMAIL.trim().toLowerCase();

        const [emailMatch, passMatch] = await Promise.all([
          timingSafeCompare(inputEmail, expectedEmail),
          timingSafeCompare(inputPass, env.ADMIN_PASSWORD),
        ]);

        if (!emailMatch || !passMatch) {
          return jsonResponse({ error: 'Invalid Gmail or password.' }, 401, env, request);
        }

        const { token, expiresAt } = await signAdminToken(expectedEmail, env.JWT_SECRET);
        return jsonResponse({ token, email: expectedEmail, expiresAt }, 200, env, request);
      }

      // Admin Auth: Verify active session
      if (url.pathname === '/api/auth/me' && request.method === 'GET') {
        const auth = await verifyAdminToken(request, env);
        if (!auth.valid) {
          return jsonResponse({ authenticated: false }, 401, env, request);
        }
        return jsonResponse({ authenticated: true, email: auth.email }, 200, env, request);
      }

      // Admin: Update full site config in Cloudflare D1
      if (url.pathname === '/api/site' && request.method === 'PUT') {
        const auth = await verifyAdminToken(request, env);
        if (!auth.valid) {
          return jsonResponse({ error: 'Unauthorized' }, 401, env, request);
        }

        const body = (await request.json()) as { data?: unknown };
        if (!body || typeof body.data !== 'object' || body.data === null) {
          return jsonResponse({ error: 'Invalid site payload.' }, 400, env, request);
        }

        const now = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO site_config (id, data_json, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at'
        )
          .bind(JSON.stringify(body.data), now)
          .run();

        return jsonResponse({ ok: true, updatedAt: now }, 200, env, request);
      }

      // Admin: Generate Signed Cloudinary Upload Signature (keeps API Secret on Cloudflare!)
      if (url.pathname === '/api/cloudinary/signature' && request.method === 'POST') {
        const auth = await verifyAdminToken(request, env);
        if (!auth.valid) {
          return jsonResponse({ error: 'Unauthorized' }, 401, env, request);
        }

        if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
          return jsonResponse(
            {
              error:
                'Cloudinary secrets (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured on Cloudflare Worker.',
            },
            503,
            env,
            request
          );
        }

        const body = (await request.json().catch(() => ({}))) as { folder?: string };
        const folder = (body.folder || 'abrar-raibin-site').replace(/[^a-zA-Z0-9/_-]/g, '');
        const timestamp = Math.floor(Date.now() / 1000);
        const toSign = `folder=${folder}&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`;
        const signature = await sha1Hex(toSign);

        return jsonResponse(
          {
            cloudName: env.CLOUDINARY_CLOUD_NAME,
            apiKey: env.CLOUDINARY_API_KEY,
            timestamp,
            folder,
            signature,
          },
          200,
          env,
          request
        );
      }

      // Public: Contact inquiry submission -> D1
      if (url.pathname === '/api/contact' && request.method === 'POST') {
        const body = (await request.json()) as {
          name?: string;
          email?: string;
          topic?: string;
          message?: string;
        };
        const name = (body.name || '').trim();
        const email = (body.email || '').trim();
        const topic = (body.topic || 'General Inquiry').trim();
        const message = (body.message || '').trim();

        if (!name || !email || !message) {
          return jsonResponse({ error: 'Name, email, and message are required.' }, 400, env, request);
        }

        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO contact_inquiries (id, name, email, topic, message, created_at) VALUES (?, ?, ?, ?, ?, ?)'
        )
          .bind(id, name, email, topic, message, createdAt)
          .run();

        return jsonResponse({ ok: true, id, createdAt }, 201, env, request);
      }

      // Public: YouTube launch subscriber -> D1
      if (url.pathname === '/api/youtube/subscribe' && request.method === 'POST') {
        const body = (await request.json()) as { email?: string };
        const email = (body.email || '').trim().toLowerCase();
        if (!email || !email.includes('@')) {
          return jsonResponse({ error: 'Valid email required.' }, 400, env, request);
        }
        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT OR IGNORE INTO launch_subscribers (email, created_at) VALUES (?, ?)'
        )
          .bind(email, createdAt)
          .run();
        return jsonResponse({ ok: true, email }, 201, env, request);
      }

      // Public: YouTube topic suggestion -> D1
      if (url.pathname === '/api/youtube/suggest' && request.method === 'POST') {
        const body = (await request.json()) as { topic?: string };
        const topic = (body.topic || '').trim();
        if (!topic) {
          return jsonResponse({ error: 'Topic text required.' }, 400, env, request);
        }
        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO topic_suggestions (id, topic, created_at) VALUES (?, ?, ?)'
        )
          .bind(id, topic, createdAt)
          .run();
        return jsonResponse({ ok: true, id, topic, createdAt }, 201, env, request);
      }

      // Public: Get & increment YouTube episode votes -> D1
      if (url.pathname === '/api/youtube/votes' && request.method === 'GET') {
        const res = await env.DB.prepare('SELECT episode_id, votes FROM episode_votes').all<{
          episode_id: string;
          votes: number;
        }>();
        const counts: Record<string, number> = {};
        for (const row of res.results || []) {
          counts[row.episode_id] = row.votes;
        }
        return jsonResponse({ counts }, 200, env, request);
      }

      if (url.pathname === '/api/youtube/vote' && request.method === 'POST') {
        const body = (await request.json()) as { episodeId?: string; delta?: number };
        const episodeId = (body.episodeId || '').trim();
        const delta = body.delta === -1 ? -1 : 1;
        if (!episodeId) {
          return jsonResponse({ error: 'episodeId required.' }, 400, env, request);
        }
        await env.DB.prepare(
          'INSERT INTO episode_votes (episode_id, votes) VALUES (?, MAX(0, ?)) ON CONFLICT(episode_id) DO UPDATE SET votes = MAX(0, votes + ?)'
        )
          .bind(episodeId, delta, delta)
          .run();
        const row = await env.DB.prepare('SELECT votes FROM episode_votes WHERE episode_id = ?')
          .bind(episodeId)
          .first<{ votes: number }>();
        return jsonResponse({ episodeId, votes: row?.votes || 0 }, 200, env, request);
      }

      // Admin: Read all visitor inbox data (inquiries, subscribers, topic suggestions, vote counts)
      if (url.pathname === '/api/admin/inbox' && request.method === 'GET') {
        const auth = await verifyAdminToken(request, env);
        if (!auth.valid) {
          return jsonResponse({ error: 'Unauthorized' }, 401, env, request);
        }

        const [inquiries, subscribers, suggestions, votes] = await Promise.all([
          env.DB.prepare('SELECT * FROM contact_inquiries ORDER BY created_at DESC').all(),
          env.DB.prepare('SELECT * FROM launch_subscribers ORDER BY created_at DESC').all(),
          env.DB.prepare('SELECT * FROM topic_suggestions ORDER BY created_at DESC').all(),
          env.DB.prepare('SELECT * FROM episode_votes').all(),
        ]);

        return jsonResponse(
          {
            inquiries: inquiries.results || [],
            subscribers: subscribers.results || [],
            suggestions: suggestions.results || [],
            votes: votes.results || [],
          },
          200,
          env,
          request
        );
      }

      // Admin: Delete inbox entry
      if (url.pathname.startsWith('/api/admin/inbox/') && request.method === 'DELETE') {
        const auth = await verifyAdminToken(request, env);
        if (!auth.valid) {
          return jsonResponse({ error: 'Unauthorized' }, 401, env, request);
        }
        const segments = url.pathname.replace('/api/admin/inbox/', '').split('/');
        const kind = segments[0];
        const itemId = decodeURIComponent(segments.slice(1).join('/'));

        if (kind === 'inquiry') {
          await env.DB.prepare('DELETE FROM contact_inquiries WHERE id = ?').bind(itemId).run();
        } else if (kind === 'subscriber') {
          await env.DB.prepare('DELETE FROM launch_subscribers WHERE email = ?').bind(itemId).run();
        } else if (kind === 'suggestion') {
          await env.DB.prepare('DELETE FROM topic_suggestions WHERE id = ?').bind(itemId).run();
        } else {
          return jsonResponse({ error: 'Unknown inbox item type.' }, 400, env, request);
        }

        return jsonResponse({ ok: true }, 200, env, request);
      }

      return jsonResponse({ error: 'API route not found.' }, 404, env, request);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Internal server error';
      console.error(JSON.stringify({ message: 'worker api error', path: url.pathname, error: msg }));
      return jsonResponse({ error: msg }, 500, env, request);
    }
  },
} satisfies ExportedHandler<WorkerEnv>;
