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
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Des prisonniers échappent au massacre d’un fort et découvrent pourquoi on veut les faire taire.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'Une carte volée les mène jusqu’à une ruine que le Thalmor cherche aussi.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: 'La guerre éclate, un colosse se met en marche, et il faut construire un navire pour la lune.' },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Sur Masser, une machine très ancienne peut encore sauver le monde.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit où Brisegrès brûla', pitch: 'Vous êtes enfermés dans les cachots d’un fort impérial la nuit où le Thalmor vient y tuer tous les témoins.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Chasse dans les collines', pitch: 'Les soldats qui ont brûlé le fort vous poursuivent dans la montagne, et la frontière est encore loin.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge au Seau percé', pitch: 'Un village de caravaniers accepte de vous nourrir quelques heures pendant que l’ennemi approche, déguisé en marchand.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Murmures dans la grande ville', pitch: 'Une seule personne en ville sait lire la carte que vous transportez, et les espions du Thalmor la surveillent déjà.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Les Ombres de la Lanterne sourde', pitch: 'Trois affaires louches peuvent vous mener à la ruine que tout le monde cherche, mais vous n’aurez pas le temps de les régler toutes.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Au cœur de l’Airain creux', pitch: 'Une ruine dwemer dort sous la montagne depuis des siècles, et ses machines écoutent chacun de vos pas.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Embuscade sous la falaise', pitch: 'Un capitaine mercenaire vous attend à la sortie de la ruine pour vous acheter ce que vous y avez trouvé.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigues à la Tour d’Or Blanc', pitch: 'Cinq puissants de l’Empire veulent vous aider à construire un navire capable d’atteindre la lune, et chacun a son prix.', duree: '4 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'La flotte des Hauts-Elfes attaque le port d’Anvil, où se cache la pierre qui fera voler votre navire.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Marche du colosse d’airain', pitch: 'Un géant de métal traverse la campagne, et ceux qui l’ont croisé se souviennent de deux nuits à la fois.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'L’Espoir de Cyrodiil', pitch: 'Vous avez trois semaines pour finir un navire volant, alors qu’un traître travaille sur votre chantier.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Votre navire quitte le monde une nuit de tempête et s’enfonce dans un vide où quelque chose vous a entendus.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Premiers pas sur la lune rouge', pitch: 'Vous marchez sur Masser avec une lanterne d’air pour toute réserve, à la recherche d’une machine oubliée.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'La Lumière du Pylône', pitch: 'Vous avez trouvé la machine qui peut arrêter le colosse, mais l’archimage Vaelion Sul est venu vous la reprendre.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Prix de l’aube', pitch: 'Il vous reste une nuit sur la lune pour sauver le monde d’en bas et décider qui en paiera le prix.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
