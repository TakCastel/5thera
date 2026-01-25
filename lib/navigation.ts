export interface NavigationItem {
  path: string
  title: string
  children?: NavigationItem[]
}

export const navigation: NavigationItem[] = [
  { path: '/', title: 'Introduction' },
  {
    path: '/regles',
    title: 'Basic Rules',
    children: [
      { path: '/regles/creation-personnage', title: 'Character Creation' },
      { path: '/regles/mecaniques', title: 'Game Mechanics' },
      { path: '/regles/magie', title: 'Magic System' }
    ]
  },
  {
    path: '/univers',
    title: 'The Universe',
    children: [
      { path: '/univers/geographie', title: 'Geography' },
      { path: '/univers/histoire', title: 'History' },
      { path: '/univers/cultures', title: 'Cultures and Peoples' }
    ]
  },
  {
    path: '/campagne',
    title: 'The Campaign',
    children: [
      {
        path: '/campagne/scenarios',
        title: 'Scenarios',
        children: [
          { path: '/campagne/scenarios/act-i', title: 'Act I – The Twilight Escape' },
          { path: '/campagne/scenarios/act-ii', title: 'Act II – The Dawn Conspiracy' },
          { path: '/campagne/scenarios/act-iii', title: 'Act III – The Shadow of Numidium' },
          { path: '/campagne/scenarios/act-iv', title: 'Act IV – The Star Bastion' }
        ]
      },
      { path: '/campagne/personnages', title: 'Non-Player Characters' },
      { path: '/campagne/objets', title: 'Items and Artifacts' }
    ]
  }
]

