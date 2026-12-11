import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each menu item is one Markdown file in src/content/menu/.
// The file name becomes the page URL: chocolate-chip-cookies.md -> /menu/chocolate-chip-cookies
const menu = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/menu' }),
  schema: z.object({
    name: z.string(),
    // One price: `price: 2`. Several sizes: a `prices` list (see chocolate-sheet-cake.md).
    // Leave both out to show "Price coming soon".
    price: z.number().optional(),
    prices: z.array(z.object({ size: z.string(), price: z.number() })).optional(),
    summary: z.string(),
    category: z.enum(['Cakes', 'Cupcakes', 'Cookies', 'Brownies', 'Pastries']),
    color: z.enum(['sage', 'pink', 'tan']).default('tan'),
    image: z.string().optional(), // e.g. /images/cookies.jpg (put file in public/images/)
    order: z.number().default(100),
  }),
});

export const collections = { menu };
