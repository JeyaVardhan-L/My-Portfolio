import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each project is a folder: src/content/projects/<slug>/index.md, with its
// cover, gallery images and (optionally) diagram.svg next to it.
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      side: z.enum(['software', 'hardware', 'both']),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      status: z.enum(['shipped', 'in progress', 'archived']).default('shipped'),
      // people other than me use it: it shows under "real users" on the projects page
      realUsers: z.boolean().default(false),
      // how many use it, shown as a big number. unit: what is counted; paid: they pay for it
      users: z
        // count: a number, or a range in quotes such as '50–70'
        .object({
          count: z.union([z.number().int().positive(), z.string()]),
          unit: z.string().default('people'),
          paid: z.boolean().default(false),
        })
        .optional(),
      tags: z.array(z.string()).default([]),
      repo: z.url().optional(),
      demo: z.url().optional(),
      cover: image().optional(),
      // a picture of the thing itself, set straight onto the paper at the top of
      // its page. onWhite: it was rendered on white, so blend the white away
      model: z.object({ src: image(), alt: z.string(), onWhite: z.boolean().default(false) }).optional(),
      gallery: z.array(z.object({ src: image(), caption: z.string().default('') })).default([]),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // How the project looks as one of the two large ones on the home page.
      home: z
        .object({
          /** a drawing from src/components/figures/ */
          figure: z.enum(['jam-map']).optional(),
          /** a picture to use instead of the cover */
          picture: image().optional(),
          /** first frame of clip.mp4, which sits in the same folder */
          clip: image().optional(),
          caption: z.string().optional(),
          stat: z.object({ value: z.string(), label: z.string() }).optional(),
        })
        .default({}),
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    /** short line set large on the post's cover and on the blog home page */
    hook: z.string().optional(),
    /** what the post's picture shows, for people who cannot see it */
    pictureAlt: z.string().optional(),
    /** a drawing from src/components/figures/ (BlogPlates.astro, not in use) */
    figure: z.enum(['detect', 'tilt', 'scan', 'pipe']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
