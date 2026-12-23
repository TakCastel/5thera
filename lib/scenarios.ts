/** Source unique pour la campagne : ordre, titres et adresses. Sert au menu, aux en-têtes et à la pagination. */
export interface Scenario {
  id: string
  num: number
  act: ActId
  title: string
  /** Deux phrases au plus, compréhensibles seules, sans révéler la fin. */
  pitch: string
  duree: string
}

export type ActId = 'act-i' | 'act-ii' | 'act-iii' | 'act-iv'

export const ACTS: readonly { id: ActId; roman: string; title: string; pitch: string }[] = [
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Des prisonniers s’évadent d’un fort en feu. Ils ont vu ce qu’ils n’auraient pas dû voir, alors des soldats les poursuivent.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'Les évadés ont une carte qui mène à une très vieille ruine, sous la montagne. Leurs ennemis veulent y aller aussi, et il faut arriver avant eux.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: 'Un géant de métal marche sur l’Empire et aucune arme ne peut l’arrêter. La solution est sur la lune, alors il faut construire un navire volant.' },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Les personnages se posent sur Masser, la plus grande des deux lunes. Une très vieille machine y dort, et elle peut encore sauver le monde.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit où Brisegrès brûla', pitch: 'Vous êtes en prison dans un vieux fort de montagne. Une nuit, des soldats l’attaquent et y mettent le feu, et c’est le moment de vous évader.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Chasse dans les collines', pitch: 'Vous êtes sortis du fort, mais des soldats vous courent après sous la pluie. Il faut passer la frontière avant le lever du jour.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge au Seau percé', pitch: 'Un petit village vous offre de la soupe et un coin près du feu. Reposez-vous vite, car trois faux marchands arrivent pour vous retrouver.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Murmures dans la grande ville', pitch: 'Vous avez une carte que vous ne savez pas lire. Quelqu’un en ville saurait le faire, mais il se cache, et des espions vous cherchent.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Les Ombres de la Lanterne sourde', pitch: 'Le chemin de la ruine part d’une vieille borne que personne ne sait retrouver. Trois affaires louches peuvent vous y mener, et vous n’aurez pas le temps de toutes les régler.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Au cœur de l’Airain creux', pitch: 'Vous descendez dans une ruine pleine de vieilles machines. Elles marchent encore toutes seules, et le bruit les réveille.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Embuscade sous la falaise', pitch: 'Vous ressortez de la ruine avec vos trouvailles. Dehors, un capitaine de mercenaires vous attend, et on le paie pour vous les prendre.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigues à la Tour d’Or Blanc', pitch: 'Vous voulez aller sur la lune, et il vous faut de l’aide. À la capitale, cinq personnes puissantes vous en proposent, et chacune veut quelque chose en échange.', duree: '4 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'Votre navire a besoin d’une pierre magique pour voler. Vous allez la chercher dans un port, et la flotte des Hauts-Elfes l’attaque pendant que vous y êtes.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Marche du colosse d’airain', pitch: 'Un géant de métal traverse le pays. Après son passage, les gens ne se souviennent plus tous de la même nuit, et vous non plus.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'L’Espoir de Cyrodiil', pitch: 'Il vous reste un peu plus de deux semaines pour finir votre navire volant. Il manque trois pièces, et un traître se cache parmi les ouvriers.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Votre navire décolle en pleine tempête. Vous avez une nuit pour atteindre la lune, et des démons montent à bord en chemin.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Premiers pas sur la lune rouge', pitch: 'Vous marchez sur la lune avec une lanterne magique qui vous donne de l’air. Quelque part sous la cendre, il y a une porte à trouver.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'La Lumière du Pylône', pitch: 'Vous avez trouvé la machine qui peut arrêter le géant. Il faut la mettre en marche, et votre pire ennemi vient d’arriver pour vous la prendre.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Prix de l’aube', pitch: 'Le géant est arrêté jusqu’au lever du jour. Vous avez une nuit pour décider comment sauver le monde, et qui en paiera le prix.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
