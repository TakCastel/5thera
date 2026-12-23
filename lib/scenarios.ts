/** Source unique pour la campagne : ordre, titres et adresses. Sert au menu, aux en-têtes et à la pagination. */
export interface Scenario {
  id: string
  num: number
  act: ActId
  title: string
  /** Une phrase, sans révéler la fin. */
  pitch: string
  duree: string
}

export type ActId = 'act-i' | 'act-ii' | 'act-iii' | 'act-iv'

export const ACTS: readonly { id: ActId; roman: string; title: string; pitch: string }[] = [
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Des prisonniers que personne ne devait revoir vivants.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'Une enquête à travers Tamriel, sur la piste du Thalmor.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: "Le conflit éclate au grand jour, et le ciel s'ouvre." },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Au-delà de Nirn, là où les cartes s’arrêtent.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit sans témoins', pitch: 'Le fort s’écroule autour de vos cellules, et quelqu’un tient à ce que personne n’en sorte.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Les Collines qui chassent', pitch: 'Quatre heures de nuit, trois routes possibles, et des sifflets qui se rapprochent.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Le Maigre Refuge', pitch: 'Un village méfiant, trois heures de répit, et vos têtes mises à prix sur le panneau.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'La Ville de papier et de couteaux', pitch: 'Une grande ville, un contact à convaincre, et des gens très polis qui posent les mêmes questions que vous.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Travail discret, dents longues', pitch: 'Trois services à rendre sans bruit, et peu de jours avant que d’autres ne prennent la route.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: "L'Airain creux", pitch: 'Sous la montagne, une machine joue trois notes depuis des siècles. Elle attend une réponse.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: "La Politesse de l'acier", pitch: 'Un capitaine courtois vous attend à la sortie. Il a un marché, et un ordre qu’il tait.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Le Poids des trônes', pitch: 'Cinq puissants veulent la même découverte. Il reste deux jours pour choisir à qui la devoir.', duree: '4 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'La flotte aldmeri attaque Anvil, et ses meilleurs soldats tournent le dos à la bataille.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Rumeur de Marche-Airain', pitch: 'Une même nuit, deux souvenirs, et la preuve des deux au matin.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: "L'Espoir de Cyrodiil", pitch: 'Trois pièces à rapporter avant la nouvelle lune, et quelqu’un du chantier abîme le vaisseau dans votre dos.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Un navire volant rapiécé quitte Nirn en pleine tempête. Dans le Vide, quelque chose a remarqué l’équipage.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Cendres sous un monde bleu', pitch: 'Premiers pas sur Masser : l’air est compté, et la seule qui connaisse les lieux est morte depuis des siècles.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: "Le Pylône d'Aetherius", pitch: 'Une machine à éveiller, un ennemi qui la veut aussi, et trop peu de mains pour tout faire à la fois.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Dernier Choix', pitch: 'L’aube approche. Il reste une décision à prendre, et chacun en connaît le prix.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
