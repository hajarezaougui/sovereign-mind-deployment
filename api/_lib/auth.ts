/** Verifies a Supabase access token by asking Supabase Auth who it belongs to. */
export interface AuthedUser { id: string; email?: string }

export async function requireUser(req: Request): Promise<AuthedUser | null> {
  // Local testing only: never honoured on Vercel production or when NODE_ENV=production.
  if (
    process.env.DEV_AUTH_BYPASS === 'true' &&
    process.env.VERCEL_ENV !== 'production' &&
    process.env.NODE_ENV !== 'production'
  ) {
    return { id: 'dev-user' };
  }
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!url || !anon || !token) return null;
  const res = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const u = await res.json();
  return u?.id ? { id: u.id, email: u.email } : null;
}
