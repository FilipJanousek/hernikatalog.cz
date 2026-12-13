# Herní katalog

Katalog online her do prohlížeče. Hry tu neběží: každá má stránku s popisem a odkazy na hru, autora a zdrojový kód.

## Spuštění

Potřebuješ Node 24 nebo novější.

```bash
npm install
npm run dev      # vývojový server na http://localhost:4321
npm run check    # kontrola typů
npm run build    # kontrola her a sestavení webu do dist/
```

## Struktura

| Cesta | Obsah |
|---|---|
| `content/games/<hra>/` | údaje o hře (`game.json`) a náhled |
| `src/content.config.ts` | povinná pole a jejich formát, seznam žánrů |
| `src/pages/` | katalog a stránka hry |
| `.github/workflows/check-games.yml` | kontrola při otevření PR |

Chceš přidat hru? Postup je v [CONTRIBUTING.md](CONTRIBUTING.md).
