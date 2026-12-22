import { ACTS, SCENARIOS, scenarioHref } from './scenarios'

export interface NavigationItem {
  path: string
  title: string
  children?: NavigationItem[]
}

export interface NavigationGroup {
  title: string
  /** Vrai si la partie dévoile l'intrigue. */
  spoilers?: boolean
  items: NavigationItem[]
}

/** Le menu sépare ce que les joueurs peuvent lire de ce qui est réservé au MJ. */
export const navigation: NavigationGroup[] = [
  {
    title: 'Pour tout le monde',
    items: [
      { path: '/', title: 'Accueil' },
      { path: '/creation-kit', title: 'Créer un personnage' },
      {
        path: '/regles',
        title: 'Les règles',
        children: [
          { path: '/regles/creation-personnage', title: 'Création de personnage' },
          { path: '/regles/mecaniques', title: 'Compétences' },
          { path: '/regles/combat', title: 'Combat et blessures' },
          { path: '/regles/magie', title: 'Magie' }
        ]
      },
      {
        path: '/univers',
        title: "L'univers",
        children: [
          { path: '/univers/geographie', title: 'Géographie' },
          { path: '/univers/histoire', title: 'Histoire' },
          { path: '/univers/cultures', title: 'Peuples et cultures' }
        ]
      },
      { path: '/credits', title: 'Crédits des images' }
    ]
  },
  {
    title: 'Maître du jeu',
    spoilers: true,
    items: [
      { path: '/campagne', title: 'La campagne' },
      ...ACTS.map((act) => ({
        path: scenarioHref(act.id),
        title: `Acte ${act.roman}. ${act.title}`,
        children: SCENARIOS.filter((s) => s.act === act.id).map((s) => ({
          path: scenarioHref(s.id),
          title: `${s.num}. ${s.title}`
        }))
      })),
      { path: '/regles/adversaires', title: 'Bestiaire et adversaires' },
      { path: '/campagne/personnages', title: 'Les PNJ' },
      { path: '/campagne/objets', title: 'Objets et artefacts' }
    ]
  }
]
