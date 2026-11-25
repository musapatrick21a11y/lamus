import { getCollection } from 'astro:content';
import { SECTIONS } from '../data/site.js';
const low = (s) => s.toLowerCase();

// All published (non-draft) articles, newest first, with their menu location attached.
export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  const seen = new Set();
  const list = all.map((e) => {
    if (seen.has(e.data.slug)) throw new Error(`Duplicate slug "${e.data.slug}" (file ${e.id}). Each article needs a unique slug.`);
    seen.add(e.data.slug);
    const section = SECTIONS.find((s) => low(s.title) === low(e.data.category));
    const item = section.items.find((i) => low(i.title) === low(e.data.subcategory));
    return { ...e, section, item, url: `/articles/${e.data.slug}/`, minutes: Math.max(1, Math.round((e.body || '').split(/\s+/).length / 220)) };
  });
  return list.sort((a, b) => +b.data.published - +a.data.published);
}
export function related(a, all, n = 3) {
  const tags = new Set(a.data.tags.map(low));
  return all.filter((x) => x.id !== a.id)
    .map((x) => ({ x, score: (x.item.href === a.item.href ? 3 : 0) + (x.section.key === a.section.key ? 1 : 0) + x.data.tags.filter((t) => tags.has(low(t))).length * 2 }))
    .filter((r) => r.score > 0).sort((p, q) => q.score - p.score).slice(0, n).map((r) => r.x);
}
export const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const sevClass = (s) => ({ Critical: 'crit', High: 'high', Medium: 'med', Low: 'low' }[s] || 'info');
