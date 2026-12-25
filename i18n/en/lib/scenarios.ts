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
  { id: 'act-i', roman: 'I', title: 'Escape at Dusk', pitch: 'The characters are locked up in an Imperial prison deep in the mountains. One night, High Elf soldiers attack it to seize a prisoner and the three documents he stole from them. The characters use the assault to escape. They must then cross the border into neighboring Hammerfell and find someone who can read the map included among the documents.' },
  { id: 'act-ii', roman: 'II', title: 'The Dawn Conspiracy', pitch: 'The map leads to the Hollow Brass, a ruin of the Dwemer, a people of engineers who vanished thousands of years ago. The Thalmor are preparing to excavate it. The characters must have the map deciphered, reach the ruin first, and bring back the plans for a ship that can fly to the moon.' },
  { id: 'act-iii', roman: 'III', title: 'The Shadow of the Numidium', pitch: 'Archmage Vaelion Sul sends the Numidium, a metal giant that only a machine on the moon can stop, against the capital. The characters must win the support of powerful figures who agree on nothing and finish building a flying ship in three weeks.' },
  { id: 'act-iv', roman: 'IV', title: 'The Star Bastion', pitch: 'The characters land on Masser, the great red moon, with Vaelion close behind them. They must awaken the machine that can stop the Numidium, then decide who will pay the price of using it.' }
]

export const SCENARIOS: readonly Scenario[] = [
  { id: 'act-i/prison-escape', num: 1, act: 'act-i', title: 'The Night Breakstone Burned', pitch: 'High Elf soldiers storm the fortress where the characters are imprisoned. The characters must escape before it collapses and choose what they have time to save.', duree: '3 to 4 hours' },
  { id: 'act-i/the-pursuit', num: 2, act: 'act-i', title: 'Hunted Through the Hills', pitch: 'Justiciar Larethil and her soldiers pursue the escapees through the mountains, but they will have to turn back at daybreak. The characters must reach the Hammerfell border before they are caught, and decide whether to take along a wounded young soldier they find on the way.', duree: '3 hours' },
  { id: 'act-i/the-refuge', num: 3, act: 'act-i', title: 'Refuge at the Leaky Bucket', pitch: 'The fugitives find shelter in Leanwell, a village on the edge of the desert where three enemies disguised as merchants will arrive in a few hours. The characters must tend their wounds, study the map, and choose the city where they will have it deciphered.', duree: '3 hours' },
  { id: 'act-ii/city-of-paper-and-quiet-knives', num: 4, act: 'act-ii', title: 'Whispers in the Great City', pitch: 'The only person in the city who can read the map is in hiding, and Vaelor, a Thalmor spy, is searching the inns one by one for strangers. The characters must find their contact and earn that person’s trust without drawing attention to themselves.', duree: '4 hours' },
  { id: 'act-ii/quiet-work-and-sharp-teeth', num: 5, act: 'act-ii', title: 'Shadows over the Dark Lantern', pitch: 'Raiders are attacking a hamlet, a thief is at work in an inn, and shepherds are blocking a mountain pass after three of their number disappeared. The characters must resolve at least one of these troubles to pick up the trail to the ruin, without giving the Thalmor time to prepare.', duree: '3 to 4 hours' },
  { id: 'act-ii/the-hollow-brass', num: 6, act: 'act-ii', title: 'Into the Hollow Brass', pitch: 'The Hollow Brass holds the plans for a lunar ship, protected by mechanisms and metal guardians that still function. The characters must make their way through its halls, find a shepherd the Thalmor sent inside, and reach the Dwemer workshop.', duree: '4 hours' },
  { id: 'act-ii/courtesy-of-steel', num: 7, act: 'act-ii', title: 'Ambush Below the Cliff', pitch: 'Captain Cassian Vel and his mercenaries are waiting for the party outside the ruin, with orders to seize whatever it has found and kill the witnesses. The characters must hold on to the plans and the blue crystal by fighting, bargaining, or trickery.', duree: '3 hours' },
  { id: 'act-iii/the-weight-of-thrones', num: 8, act: 'act-iii', title: 'Intrigue in the White-Gold Tower', pitch: 'In three days, the Elder Council will vote on whether to seize the plans for the ship, and five powerful figures in the Imperial City offer their protection in exchange for promises that cannot all be kept. The characters must choose their allies and secure a shipyard.', duree: '4 to 5 hours' },
  { id: 'act-iii/storm-over-cyrodiil', num: 9, act: 'act-iii', title: 'Storm over Cyrodiil', pitch: 'The crystal the ship needs in order to fly is being held in a warehouse in Anvil, a port that the High Elf fleet is about to attack. The characters must seize it in the middle of the battle, while forty townspeople are trapped by a fire.', duree: '4 hours' },
  { id: 'act-iii/the-rumor-of-walk-brass', num: 10, act: 'act-iii', title: 'The Brass Colossus Walks', pitch: 'When the Numidium passes near an inn, the party lives through two nights at once, and a messenger named Livia survives only one of them. The characters must decide which night will remain true, then learn how to stop the giant.', duree: '4 hours' },
  { id: 'act-iii/dawn-of-cyrodiil', num: 11, act: 'act-iii', title: 'The Hope of Cyrodiil', pitch: 'The ship is missing three parts, a saboteur is secretly damaging it, and a Thalmor army is searching for the shipyard. The characters must gather the parts and unmask the culprit before the enemy arrives.', duree: '4 hours' },
  { id: 'act-iii/course-to-the-stars', num: 12, act: 'act-iii', title: 'Course for the Stars', pitch: 'The ship takes off in the middle of a storm and spends a night crossing the Void, the dark expanse between Nirn and its moons. The characters must fight off the demons that attack it and keep the hull and crew intact until they reach Masser.', duree: '4 hours' },
  { id: 'act-iv/ash-under-a-blue-world', num: 13, act: 'act-iv', title: 'First Steps on the Red Moon', pitch: 'An observatory buried under the ash of Masser is home to the ghost of Jazhira, the last keeper of the lunar machine. The characters must learn from her how to operate it and open the shaft that leads to it before they run out of air.', duree: '4 hours' },
  { id: 'act-iv/the-aetherius-pylon', num: 14, act: 'act-iv', title: 'The Light of the Pylon', pitch: 'Vaelion catches up with the characters at the foot of the Pylon and demands its key, intending to erase the Empire from the history of the world. The characters must awaken the machine before he takes control of it.', duree: '4 to 5 hours' },
  { id: 'act-iv/resolution-activation-or-failure', num: 15, act: 'act-iv', title: 'The Price of Dawn', pitch: 'The Numidium has been brought to a halt and will resume its march at sunrise. The characters must choose between destroying the Pylon, which would bring disaster to Nirn, and leaving behind a keeper who will remain there for life.', duree: '4 hours' }
]

export const scenarioHref = (id: string) => `/campagne/scenarios/${id}`
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
export const getAct = (id: string) => ACTS.find((a) => a.id === id)
