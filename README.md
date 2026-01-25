# Au-Delà de Nirn — Site React (Next.js)

Site web **React** basé sur **Next.js** (App Router) pour présenter le guide de campagne "Au-Delà de Nirn".
Le build est configuré en **export statique** (équivalent à `nuxt generate`).

## Prérequis

- Node.js + npm

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

## Build (export statique)

```bash
npm run build
```

Le résultat est généré dans `out/` (HTML statique).

Pour prévisualiser localement :

```bash
npx serve out
```

## Structure (source)

- `app/` : routes (Next.js App Router)
- `components/` : composants UI React
- `lib/` : navigation + chargement des données (NPC)
- `data/` : données JSON (NPC)
 