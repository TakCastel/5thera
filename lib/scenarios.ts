/** Source unique pour la campagne : ordre, titres et adresses. Sert au menu, aux en-têtes et à la pagination. */
export interface Scenario {
  id: string
  num: number
  act: ActId
  title: string
  /** Pour le MJ, en deux phrases : la situation, puis l’objectif des personnages. Compréhensible sans avoir lu le reste. */
  pitch: string
  duree: string
}

export type ActId = 'act-i' | 'act-ii' | 'act-iii' | 'act-iv'

export const ACTS: readonly { id: ActId; roman: string; title: string; pitch: string }[] = [
  { id: 'act-i', roman: 'I', title: "L'Évasion du crépuscule", pitch: 'Les personnages sont enfermés dans une prison impériale, au milieu des montagnes. Une nuit, des soldats hauts-elfes l’attaquent pour s’emparer d’un prisonnier et des trois documents qu’il leur a volés. Les personnages profitent de l’assaut pour s’évader. Ils doivent ensuite passer la frontière de Lenclume, le pays voisin, et trouver quelqu’un capable de lire la carte qui figure parmi ces documents.' },
  { id: 'act-ii', roman: 'II', title: "La Conspiration de l'aube", pitch: 'La carte mène à l’Airain creux, une ruine des Dwemers, un peuple d’ingénieurs disparu depuis des millénaires, que le Thalmor s’apprête à fouiller. Les personnages doivent la faire déchiffrer, atteindre la ruine les premiers et en rapporter les plans d’un navire capable de voler jusqu’à la lune.' },
  { id: 'act-iii', roman: 'III', title: "L'Ombre du Numidium", pitch: 'L’archimage Vaelion Sul lance contre la capitale le Numidium, un géant de métal que seule une machine située sur la lune peut arrêter. Les personnages doivent s’allier à des puissants que tout oppose et achever un navire volant en trois semaines.' },
  { id: 'act-iv', roman: 'IV', title: 'Le Bastion des étoiles', pitch: 'Les personnages arrivent sur Masser, la grande lune rouge, et Vaelion les suit de près. Ils doivent réveiller la machine capable d’arrêter le Numidium, puis décider qui paiera le prix de son utilisation.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'La Nuit où Brisegrès brûla', pitch: 'Des soldats hauts-elfes prennent d’assaut la forteresse où les personnages sont emprisonnés. Les personnages doivent s’en échapper avant qu’elle ne s’effondre, et choisir ce qu’ils ont le temps de sauver.', duree: '3 à 4 h' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Chasse dans les collines', pitch: 'La justicière Larethil et ses soldats poursuivent les évadés dans la montagne, mais ils devront faire demi-tour au lever du jour. Les personnages doivent atteindre la frontière de Lenclume avant d’être rattrapés, et décider s’ils se chargent d’un jeune soldat blessé trouvé en chemin.', duree: '3 h' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge au Seau percé', pitch: 'Les fugitifs trouvent refuge à Puits-Maigre, un village au bord du désert où trois ennemis déguisés en marchands arriveront dans quelques heures. Ils doivent se soigner, examiner la carte et choisir la ville où la faire déchiffrer.', duree: '3 h' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Murmures dans la grande ville', pitch: 'La seule personne de la ville capable de lire la carte se cache, et Vaelor, un espion du Thalmor, recherche les étrangers d’auberge en auberge. Les personnages doivent retrouver leur contact et gagner sa confiance sans attirer l’attention.', duree: '4 h' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Les Ombres de la Lanterne sourde', pitch: 'Des pillards attaquent un hameau, un voleur sévit dans une auberge et des bergers bloquent un col après la disparition de trois des leurs. Les personnages doivent résoudre au moins l’une de ces affaires pour retrouver le chemin de la ruine, sans laisser au Thalmor le temps de se préparer.', duree: '3 à 4 h' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Au cœur de l’Airain creux', pitch: 'L’Airain creux abrite les plans d’un navire lunaire, protégés par des mécanismes et des gardiens de métal encore en état de marche. Les personnages doivent en franchir les salles, retrouver un berger que le Thalmor y a envoyé et atteindre l’atelier des Dwemers.', duree: '4 h' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Embuscade sous la falaise', pitch: 'Le capitaine Cassian Vel et ses mercenaires attendent le groupe à la sortie de la ruine, avec l’ordre de lui prendre ses trouvailles et de tuer les témoins. Les personnages doivent conserver les plans et le cristal bleu, par les armes, par la négociation ou par la ruse.', duree: '3 h' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigues à la Tour d’Or Blanc', pitch: 'Dans trois jours, le Conseil des Anciens votera la saisie des plans du navire, et cinq puissants de la Cité impériale offrent leur protection en échange de promesses incompatibles. Les personnages doivent choisir leurs alliés et obtenir un chantier.', duree: '4 à 5 h' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Tempête sur Cyrodiil', pitch: 'Le cristal indispensable au vol du navire est retenu dans un entrepôt d’Anvil, un port que la flotte des Hauts-Elfes s’apprête à attaquer. Les personnages doivent s’en emparer au milieu de la bataille, alors que quarante habitants sont pris au piège dans un incendie.', duree: '4 h' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'La Marche du colosse d’airain', pitch: 'Le passage du Numidium près d’une auberge fait vivre au groupe deux nuits à la fois, et une messagère nommée Livia ne survit qu’à l’une d’elles. Les personnages doivent décider laquelle restera vraie, puis découvrir comment arrêter le géant.', duree: '4 h' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'L’Espoir de Cyrodiil', pitch: 'Il manque trois pièces au navire, un saboteur l’endommage en secret et une armée du Thalmor cherche le chantier. Les personnages doivent réunir ces pièces et démasquer le coupable avant l’arrivée de l’ennemi.', duree: '4 h' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Cap sur les étoiles', pitch: 'Le navire décolle en pleine tempête et traverse pendant une nuit le Vide, l’espace obscur qui sépare Nirn de ses lunes. Les personnages doivent repousser les démons qui l’attaquent et préserver la coque et l’équipage jusqu’à Masser.', duree: '4 h' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'Premiers pas sur la lune rouge', pitch: 'Un observatoire enseveli sous la cendre de Masser abrite le fantôme de Jazhira, la dernière gardienne de la machine lunaire. Les personnages doivent apprendre d’elle comment la faire fonctionner et ouvrir le puits qui y mène, avant que l’air ne leur manque.', duree: '4 h' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'La Lumière du Pylône', pitch: 'Vaelion rejoint les personnages au pied du Pylône et leur en demande la clé, afin d’effacer l’Empire de l’histoire du monde. Ils doivent réveiller la machine avant qu’il ne s’en empare.', duree: '4 à 5 h' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'Le Prix de l’aube', pitch: 'Le Numidium est immobilisé et reprendra sa marche au lever du jour. Les personnages doivent choisir entre détruire le Pylône, au prix d’un désastre sur Nirn, et y laisser un gardien pour le reste de sa vie.', duree: '4 h' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
