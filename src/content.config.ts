// Article rules. If a Markdown file breaks one, the build stops and names the file and field.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SECTIONS } from './data/site.js';

const REGIONS = ['Global', 'Kenya', 'East Africa', 'Africa', 'Europe', 'North America', 'Asia', 'Middle East', 'South America', 'Oceania'] as const;
const TYPES = ['News and Updates', 'Threat Intelligence Report', 'Vulnerability Investigation', 'Data Breach Investigation',
  'Ransomware Incident Report', 'Malware Technical Analysis', 'Cyberattack Investigation', 'Research Paper', 'Research and Analysis',
  'Technical Tutorial', 'Security Advisory', 'Threat Landscape Report', 'Annual or Quarterly Report'] as const;
const low = (s: string) => s.toLowerCase();

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content' }), // files starting with _ are ignored
  schema: z.object({
    title: z.string().min(10, 'title is required (at least 10 characters)'),
    seo_title: z.string().max(60, 'seo_title must be 60 characters or fewer').optional(),
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug must be lowercase words joined by hyphens'),
    category: z.string(),
    subcategory: z.string(),
    region: z.enum(REGIONS),
    article_type: z.enum(TYPES),
    severity: z.enum(['Critical', 'High', 'Medium', 'Low', 'Informational']).optional(),
    author: z.string().default('Research Team'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
    description: z.string().min(70, 'description is required (70 to 160 characters)').max(160, 'description must be 160 characters or fewer so search engines do not cut it off'),
    tags: z.array(z.string()).default([]),
  }).superRefine((d, ctx) => {
    const s = SECTIONS.find((x) => x.key !== 'home' && low(x.title) === low(d.category));
    if (!s) return ctx.addIssue({ code: 'custom', path: ['category'], message: `"${d.category}" is not a menu name. Use one of: ${SECTIONS.filter((x) => x.key !== 'home').map((x) => x.title).join(', ')}` });
    if (!s.items.some((i) => low(i.title) === low(d.subcategory)))
      ctx.addIssue({ code: 'custom', path: ['subcategory'], message: `"${d.subcategory}" is not a submenu of ${s.title}. Use one of: ${s.items.map((i) => i.title).join(', ')}` });
  }),
});
export const collections = { articles };
