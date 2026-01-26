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
    path: '/campagne/scenarios',
    title: 'Scénarios',
    children: [
      {
        path: '/campagne/scenarios/act-i',
        title: 'Acte I – The Twilight Escape',
        children: [
          { path: '/campagne/scenarios/act-i/prison-escape', title: '01 — Prison Escape' },
          { path: '/campagne/scenarios/act-i/the-pursuit', title: '02 — The Pursuit' },
          { path: '/campagne/scenarios/act-i/the-refuge', title: '03 — The Refuge' }
        ]
      },
      {
        path: '/campagne/scenarios/act-ii',
        title: 'Acte II – The Dawn Conspiracy',
        children: [
          { path: '/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives', title: '04 — City of Paper and Quiet Knives' },
          { path: '/campagne/scenarios/act-ii/quiet-work-and-sharp-teeth', title: '05 — Quiet Work and Sharp Teeth' },
          { path: '/campagne/scenarios/act-ii/the-hollow-brass', title: '06 — The Hollow Brass' },
          { path: '/campagne/scenarios/act-ii/courtesy-of-steel', title: '07 — Courtesy of Steel' }
        ]
      },
      {
        path: '/campagne/scenarios/act-iii',
        title: 'Acte III – The Shadow of Numidium',
        children: [
          { path: '/campagne/scenarios/act-iii/the-weight-of-thrones', title: '08 — The Weight of Thrones' },
          { path: '/campagne/scenarios/act-iii/storm-over-cyrodiil', title: '09 — Storm Over Cyrodiil' },
          { path: '/campagne/scenarios/act-iii/the-rumor-of-walk-brass', title: '10 — The Rumor of Walk-Brass' },
          { path: '/campagne/scenarios/act-iii/dawn-of-cyrodiil', title: '11 — Hope of Cyrodiil' },
          { path: '/campagne/scenarios/act-iii/course-to-the-stars', title: '12 — Course to the Stars' }
        ]
      },
      {
        path: '/campagne/scenarios/act-iv',
        title: 'Acte IV – The Star Bastion (Finale)',
        children: [
          { path: '/campagne/scenarios/act-iv/ash-under-a-blue-world', title: '13 — Ash Under a Blue World' },
          { path: '/campagne/scenarios/act-iv/the-aetherius-pylon', title: '14 — The Aetherius Pylon' },
          { path: '/campagne/scenarios/act-iv/resolution-activation-or-failure', title: '15 — Resolution: Activation or Failure' }
        ]
      }
    ]
  },
  {
    path: '/campagne',
    title: 'The Campaign',
    children: [
      { path: '/campagne/personnages', title: 'Non-Player Characters' },
      { path: '/campagne/objets', title: 'Items and Artifacts' }
    ]
  }
]

