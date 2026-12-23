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
 
## Images

Les illustrations sont des œuvres du domaine public hébergées sur Wikimedia Commons, décrites dans `data/images.json`.
`npm run images` les télécharge dans `public/assets/art` (le déploiement le fait tout seul). Sans cette étape, les pages
les chargent directement depuis Wikimedia Commons.

## Langues

Le français est l'original. Chaque autre langue vit dans `i18n/<langue>/`, avec la copie traduite des fichiers au même
chemin (`i18n/en/app/page.tsx` traduit `app/page.tsx`), et devient un site complet sous `/<langue>/`.

```bash
npm run build && npm run langues construire   # tout construire
npm run langues verifier                      # ce qui manque, ou ce que le français a changé depuis
npm run langues valider en                    # marquer les traductions comme à jour
```

Pour ajouter une langue : créer `i18n/<langue>/` sur le modèle de `i18n/en/` (le lexique est dans `GLOSSAIRE.md`) et
l'ajouter à la liste de `components/ChoixLangue.tsx`.
