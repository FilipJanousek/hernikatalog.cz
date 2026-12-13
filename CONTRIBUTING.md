# Jak přidat hru

1. Vytvoř složku `content/games/moje-hra/`. Její název bude v adrese (`/hry/moje-hra/`), proto použij jen malá písmena bez diakritiky, číslice a pomlčky.
2. Vlož do ní náhled `cover.webp`, ideálně 1200 × 750 px (poměr 16 : 10).
3. Přidej soubor `game.json`:

```json
{
  "title": "Moje hra",
  "description": "Jedna až dvě věty o tom, co se ve hře dělá.",
  "cover": "./cover.webp",
  "playUrl": "https://example.com/moje-hra",
  "author": { "name": "Jméno autora", "url": "https://example.com" },
  "repoUrl": "https://github.com/autor/moje-hra",
  "tags": ["arkáda"],
  "languages": ["cs", "en"],
  "mobile": true,
  "addedAt": "2026-12-13"
}
```

4. Spusť `npm run build`. Když něco chybí nebo má špatný formát, vypíše, co opravit.
5. Otevři pull request. Stejná kontrola proběhne i tam.

## Pole

| Pole | Povinné | Popis |
|---|---|---|
| `title` | ano | název, nejvýše 60 znaků |
| `description` | ano | 20 až 300 znaků |
| `cover` | ano | cesta k náhledu |
| `playUrl` | ano | kde se hra hraje |
| `author.name` | ano | jméno nebo přezdívka autora |
| `author.url` | ne | web nebo profil autora |
| `repoUrl` | ne | zdrojový kód |
| `tags` | ano | 1 až 4 žánry ze seznamu `TAGS` v `src/content.config.ts` |
| `languages` | ano | `cs`, `sk`, `en` |
| `mobile` | ano | `true`, pokud se dá hrát na mobilu |
| `addedAt` | ano | datum přidání, `RRRR-MM-DD` |

Všechny odkazy musí začínat `https://`.
