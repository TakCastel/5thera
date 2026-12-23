import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Créer un personnage',
  description: 'Créez votre personnage pas à pas pour la campagne Au-delà de Nirn et repartez avec sa fiche à imprimer.',
}

export default function CreationKitPage() {
  return <CharacterCreationWizard />
}
