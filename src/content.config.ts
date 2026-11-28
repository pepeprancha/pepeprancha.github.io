import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project per language: src/content/projects/<lang>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      year: z.number(),
      role: z.string(),
      status: z.string(),
      field: z.string(),
      stack: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      // A demo video in public/, e.g. /video/demo.mp4, shown at the top of the page.
      video: z.object({ src: z.string(), poster: z.string().optional() }).optional(),
      // Lower numbers show first. The first project gets the big card.
      order: z.number().default(100),
      draft: z.boolean().default(false),
      // Each project can carry its own identity. Leave it out to use the site's look.
      brand: z
        .object({
          bg: z.string().default('#111111'),
          fg: z.string().default('#ffffff'),
          muted: z.string().default('#a3a3a3'),
          accent: z.string().default('#2626ff'),
          // Fonts loaded in src/layouts/Base.astro: archivo, outfit, jakarta
          font: z.enum(['archivo', 'outfit', 'jakarta']).default('archivo'),
          wordmark: z.string().optional(),
          logo: image().optional(),
          // Decoration on the home card
          art: z.enum(['none', 'bubbles', 'screenshot', 'stars']).default('none'),
          screenshot: image().optional(),
        })
        .default({}),
    }),
});

// The About text: src/content/about/<lang>.md
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.object({
    now: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, about };
