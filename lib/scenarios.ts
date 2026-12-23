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
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Des prisonniers s’échappent d’un fort en feu, et on les poursuit pour ce qu’ils ont vu.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'Une carte volée mène à une ruine sous la montagne, et le Thalmor la cherche aussi.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: 'La guerre éclate, un colosse se met en marche et vous construisez un navire pour la lune.' },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Sur la lune Masser, une très vieille machine peut encore sauver le monde.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit où Brisegrès brûla', pitch: 'Vous dormez en prison quand des soldats attaquent le fort et y mettent le feu.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Chasse dans les collines', pitch: 'Il pleut, il fait nuit, la frontière est loin et des soldats vous courent après.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge au Seau percé', pitch: 'Un village vous offre la soupe et un coin près du feu, mais trois drôles de marchands sont déjà en route.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Murmures dans la grande ville', pitch: 'Quelqu’un en ville sait lire votre carte, et des espions surveillent sa porte.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Les Ombres de la Lanterne sourde', pitch: 'Trois affaires louches mènent à la ruine, et vous n’aurez pas le temps de toutes les régler.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Au cœur de l’Airain creux', pitch: 'Sous la montagne, des machines tournent toutes seules depuis des siècles et elles vous entendent marcher.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Embuscade sous la falaise', pitch: 'Vous ressortez enfin à l’air libre, et un capitaine mercenaire vous attend avec ses hommes.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigues à la Tour d’Or Blanc', pitch: 'Cinq puissants veulent vous aider à atteindre la lune, et chacun vous présente sa facture.', duree: '4 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'Vous venez chercher une pierre au port d’Anvil le jour où la flotte des Hauts-Elfes l’attaque.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Marche du colosse d’airain', pitch: 'Un géant de métal traverse la campagne, et les gens qui l’ont croisé se souviennent de deux nuits à la fois.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'L’Espoir de Cyrodiil', pitch: 'Il vous reste trois semaines pour finir un navire volant, et il y a un traître sur le chantier.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Votre navire décolle en plein orage, et là-haut, dans le noir, quelque chose vous a entendus.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Premiers pas sur la lune rouge', pitch: 'Vous marchez sur Masser avec une lanterne pleine d’air et vous cherchez une machine oubliée.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'La Lumière du Pylône', pitch: 'Vous avez trouvé la machine qui peut arrêter le colosse, et l’archimage Vaelion Sul vient d’arriver.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Prix de l’aube', pitch: 'Vous avez une nuit pour sauver le monde et décider qui en paiera le prix.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
