import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const garmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  shortDescription: z.string(),
  fabricOptions: z.array(z.string()),
  colourOptions: z.array(z.string()),
  imageKey: z.string(),
  altText: z.string(),
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categories' }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    name: z.string(),
    shortLabel: z.string(),
    iconKey: z.enum([
      'school',
      'corporate',
      'hypermarket',
      'hospital',
      'industrial',
      'hospitality',
      'dress-codes',
    ]),
    seoTitle: z.string(),
    seoDescription: z.string(),
    mainKeyword: z.string(),
    h1: z.string(),
    homeSummary: z.string(),
    copyAngle: z.string(),
    heroImageKey: z.string(),
    heroImageAlt: z.string(),
    introduction: z.array(z.string()),
    garments: z.array(garmentSchema),
    climateGuidance: z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()),
      recommendedWeaves: z.array(
        z.object({
          name: z.string(),
          detail: z.string(),
        })
      ),
    }),
    customisation: z.object({
      heading: z.string(),
      summary: z.string(),
      options: z.array(
        z.object({
          title: z.string(),
          detail: z.string(),
        })
      ),
    }),
    orderingNotes: z.array(z.string()),
    faqs: z.array(faqSchema),
    relatedSlugs: z.array(z.string()),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    publishDate: z.string(),
    updatedDate: z.string().optional(),
    categoryTag: z.string(),
    readTime: z.string(),
    excerpt: z.string(),
    heroImageKey: z.string(),
    heroImageAlt: z.string(),
  }),
});

export const collections = { categories, blog };
