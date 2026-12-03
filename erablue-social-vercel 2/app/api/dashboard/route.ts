import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export const revalidate = 0;
type PlatformResult = { platform: string; connected: boolean; username?: string; metrics?: Record<string, string | number>; error?: string; note?: string };
async function getJson(url: string, token: string, method: 'GET' | 'POST' = 'GET') {
  const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, cache: 'no-store' });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) throw new Error(data.error?.message || data.error_description || `API request failed (${res.status})`);
  return data;
}
async function instagram(): Promise<PlatformResult> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN; const id = process.env.INSTAGRAM_USER_ID; const version = process.env.META_GRAPH_VERSION;
  if (!token || !id || !version || version.includes('XX')) return { platform: 'Instagram', connected: false, note: 'Set INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID and META_GRAPH_VERSION in Vercel.' };
  try {
    const d = await getJson(`https://graph.facebook.com/${version}/${encodeURIComponent(id)}?fields=username,followers_count,media_count&access_token=${encodeURIComponent(token)}`, token);
    return { platform: 'Instagram', connected: true, username: d.username, metrics: { followers: d.followers_count ?? 0, posts: d.media_count ?? 0 } };
  } catch (e) { return { platform: 'Instagram', connected: false, error: e instanceof Error ? e.message : 'Instagram API error' }; }
}
async function threads(): Promise<PlatformResult> {
  const token = process.env.THREADS_ACCESS_TOKEN; const id = process.env.THREADS_USER_ID || 'me'; const version = process.env.THREADS_GRAPH_VERSION || 'v1.0';
  if (!token) return { platform: 'Threads', connected: false, note: 'Set THREADS_ACCESS_TOKEN in Vercel.' };
  try {
    const d = await getJson(`https://graph.threads.net/${version}/${encodeURIComponent(id)}?fields=id,username,threads_profile_picture_url,followers_count`, token);
    return { platform: 'Threads', connected: true, username: d.username, metrics: { followers: d.followers_count ?? 'Not provided' } };
  } catch (e) { return { platform: 'Threads', connected: false, error: e instanceof Error ? e.message : 'Threads API error' }; }
}
async function tiktok(): Promise<PlatformResult> {
  const token = process.env.TIKTOK_ACCESS_TOKEN;
  if (!token) return { platform: 'TikTok', connected: false, note: 'Set TIKTOK_ACCESS_TOKEN in Vercel after completing TikTok OAuth.' };
  try {
    const d = await getJson('https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name,follower_count,likes_count,video_count', token);
    const u = d.data?.user;
    if (!u) throw new Error('TikTok returned no user data. Check approved scopes and token.');
    return { platform: 'TikTok', connected: true, username: u.display_name, metrics: { followers: u.follower_count ?? 0, likes: u.likes_count ?? 0, videos: u.video_count ?? 0 } };
  } catch (e) { return { platform: 'TikTok', connected: false, error: e instanceof Error ? e.message : 'TikTok API error' }; }
}
export async function GET() {
  const results = await Promise.all([instagram(), tiktok(), threads()]);
  return NextResponse.json({ generatedAt: new Date().toISOString(), platforms: results }, { headers: { 'Cache-Control': 'no-store' } });
}
