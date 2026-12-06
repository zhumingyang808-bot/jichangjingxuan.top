import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['入门基础', '协议与线路', '客户端与分流', 'AI与流媒体', '排障与安全']),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    keywords: z.array(z.string()),
    relatedBrands: z.array(z.string()).optional()
  })
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    brandSlug: z.string(),
    title: z.string(),
    description: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number()
  })
});

export const collections = { wiki, reviews };
