import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const key = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use letras minúsculas, números e hífens.');
const common = z.object({
  id: key,
  slug: key,
  title: text,
  description: text,
  authors: z.array(text).min(1).optional(),
  location: text.optional(),
  people: text.optional(),
  format: z.enum(['texto', 'video', 'audio']),
  cover: text.optional(),
  coverAlt: text.optional(),
  coverPosition: z.enum(['top', 'center', 'bottom']).optional(),
  media: text.optional(),
  duration: z.number().int().positive().optional(),
  captions: text.optional(),
  transcript: z.union([text, z.object({ href: text })]).optional(),
  credits: text.optional(),
  waveform: z.array(z.number().min(0).max(100)).min(1).optional(),
  ratio: text.regex(/^\d*[1-9]\d*\s*\/\s*\d*[1-9]\d*$/).optional(),
});
const schema = z.discriminatedUnion('published', [
  common.extend({ published: z.literal(true) }),
  common.partial().extend({ id: key, slug: key, published: z.literal(false).optional() }),
]);
export const collections = {
  trabalhos: defineCollection({
    loader: glob({
      base:
        process.env.COIAB_ACERVO === 'publicacao' ? './src/content/trabalhos' : './exemplos/trabalhos',
      pattern: '**/*.md',
      generateId: ({ entry }) => entry,
    }),
    schema,
  }),
};
