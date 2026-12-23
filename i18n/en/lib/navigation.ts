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
    title: 'For Everyone',
    items: [
      { path: '/', title: 'Home' },
      { path: '/creation-kit', title: 'Create a Character' },
      {
        path: '/regles',
        title: 'The Rules',
        children: [
          { path: '/regles/creation-personnage', title: 'Character Creation' },
          { path: '/regles/mecaniques', title: 'Skills' },
          { path: '/regles/combat', title: 'Combat and Wounds' },
          { path: '/regles/magie', title: 'Magic' }
        ]
      },
      {
        path: '/univers',
        title: 'The World',
        children: [
          { path: '/univers/geographie', title: 'Geography' },
          { path: '/univers/histoire', title: 'History' },
          { path: '/univers/cultures', title: 'Peoples and Cultures' }
        ]
      },
      { path: '/credits', title: 'Image Credits' }
    ]
  },
  {
    title: 'Game Master',
    spoilers: true,
    items: [
      { path: '/campagne', title: 'The Campaign' },
      ...ACTS.map((act) => ({
        path: scenarioHref(act.id),
        title: `Act ${act.roman}. ${act.title}`,
        children: SCENARIOS.filter((s) => s.act === act.id).map((s) => ({
          path: scenarioHref(s.id),
          title: `${s.num}. ${s.title}`
        }))
      })),
      { path: '/regles/adversaires', title: 'Bestiary and Adversaries' },
      { path: '/campagne/personnages', title: 'NPCs' },
      { path: '/campagne/objets', title: 'Items and Artifacts' }
    ]
  }
]
