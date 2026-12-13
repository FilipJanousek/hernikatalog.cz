import { existsSync, readdirSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const GAMES_DIR = './content/games';

// The glob loader silently skips folders it cannot match, so a misnamed file
// would make a game disappear without an error. Fail the build instead.
for (const entry of readdirSync(GAMES_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.name)) {
    throw new Error(`${GAMES_DIR}/${entry.name}: název složky smí obsahovat jen a-z, 0-9 a pomlčky`);
  }
  if (!existsSync(`${GAMES_DIR}/${entry.name}/game.json`)) {
    throw new Error(`${GAMES_DIR}/${entry.name}: chybí soubor game.json`);
  }
}

// Contributors supply these links, so only https is allowed (no javascript: etc.).
const httpsUrl = z.url({ protocol: /^https$/, error: 'Musí to být platná adresa začínající https://' });

export const TAGS = [
  'akční', 'arkáda', 'klikačka', 'logická', 'plošinovka', 'relaxační',
  'simulátor', 'sportovní', 'strategie', 'závodní', 'multiplayer',
] as const;

const games = defineCollection({
  loader: glob({
    base: GAMES_DIR,
    pattern: '*/game.json',
    generateId: ({ entry }) => entry.split('/')[0]!, // folder name = slug in the URL
  }),
  schema: ({ image }) =>
    // strictObject: a typo in an optional field name is an error, not a lost value
    z.strictObject({
      title: z.string().min(1).max(60),
      description: z.string().min(20).max(300),
      cover: image(),
      playUrl: httpsUrl,
      author: z.strictObject({
        name: z.string().min(1).max(60),
        url: httpsUrl.optional(),
      }),
      repoUrl: httpsUrl.optional(),
      tags: z.array(z.enum(TAGS)).min(1).max(4),
      languages: z.array(z.enum(['cs', 'sk', 'en'])).min(1),
      mobile: z.boolean(),
      addedAt: z.iso.date(),
    }),
});

export const collections = { games };
