/** Source unique pour la campagne : ordre, titres et adresses. Sert au menu, aux en-têtes et à la pagination. */
export interface Scenario {
  id: string
  num: number
  act: ActId
  title: string
  /** Trois ou quatre phrases courtes, compréhensibles seules, sans révéler la fin. */
  pitch: string
  duree: string
}

export type ActId = 'act-i' | 'act-ii' | 'act-iii' | 'act-iv'

export const ACTS: readonly { id: ActId; roman: string; title: string; pitch: string }[] = [
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Un fort brûle sous la pluie, et vous en sortez vivants. Ce n’était pas prévu, et des soldats redescendent la montagne pour finir le travail.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'Vous avez une carte que personne ne sait lire. Elle mène sous une montagne, où une ruine fredonne toute seule depuis des milliers d’années.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: 'Un géant de métal traverse l’Empire, et les armées se cassent les dents dessus. Vous, vous construisez un bateau pour aller sur la lune.' },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Le ciel est noir et le sol est rouge. Votre monde tout entier tient derrière votre pouce, et vous êtes venus le sauver.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit où Brisegrès brûla', pitch: 'Il pleut, il fait noir, et le sol vient de trembler. En haut, on se bat dans une langue que vous ne parlez pas. La grille d’en face vient de tomber.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Chasse dans les collines', pitch: 'Derrière vous, une longue ligne de torches descend la montagne. Devant, il y a une frontière. Il reste quatre heures de nuit.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge au Seau percé', pitch: 'Du pain chaud, un puits, des yeux bleus peints au-dessus des portes. Vous pourriez presque rester. Mais trois marchands sans marchandises arrivent sur la route.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Murmures dans la grande ville', pitch: 'Quelqu’un dans cette ville sait lire votre carte. Il a tellement peur qu’il se cache, et ceux qui le font trembler vous cherchent aussi.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Les Ombres de la Lanterne sourde', pitch: 'Un hameau pillé la nuit, une auberge où l’on vole derrière les portes fermées, des bergers assis en travers de la route. Les trois histoires mènent à la même vieille pierre.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Au cœur de l’Airain creux', pitch: 'Sous la montagne, les murs chantent et les lampes s’allument quand on entre. La maison est vide depuis des milliers d’années. Elle vous écoute quand même.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Embuscade sous la falaise', pitch: 'Vous ressortez enfin à l’air libre. Un homme vous attend au milieu du sentier, les mains vides, et il commence par vous demander si tout le monde va bien.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigues à la Tour d’Or Blanc', pitch: 'Cinq personnes très puissantes veulent bien vous offrir un navire pour la lune. Il suffit de leur faire cinq promesses qui ne vont pas ensemble.', duree: '4 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'Un matin tranquille sur le port d’Anvil. À côté de vous, un petit garçon compte les bateaux à l’horizon. Il y en a beaucoup trop.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Marche du colosse d’airain', pitch: 'Un géant est passé cette nuit. La moitié d’entre vous a vu mourir une femme. L’autre moitié a joué aux cartes avec elle jusqu’à l’aube.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'L’Espoir de Cyrodiil', pitch: 'Dans votre cave, un navire apprend à flotter. Il manque trois pièces, il reste deux semaines, et quelqu’un parmi les ouvriers voudrait le voir tomber.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Les nuages sont sous vos pieds et la lune grossit à vue d’œil. Vous avez toute la nuit devant vous. Quelque chose, dehors, a entendu chanter votre navire.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Premiers pas sur la lune rouge', pitch: 'Vous sautez, et vous retombez trois mètres plus loin, tout doucement. Quelqu’un éclate de rire. Puis vous voyez les traces de pas dans la cendre.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'La Lumière du Pylône', pitch: 'La machine dort au fond d’un puits et vous avez la clé. L’homme qui vous fait chasser depuis le premier jour vient d’arriver derrière vous. Il voudrait discuter.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Prix de l’aube', pitch: 'Le géant s’est arrêté, un pied en l’air au-dessus d’un village. Il repartira au lever du jour. Vous avez une nuit pour décider.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
