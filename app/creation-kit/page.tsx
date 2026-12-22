import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Créer un personnage',
  description: 'Créez votre personnage pour la campagne Au-delà de Nirn, puis imprimez sa fiche.',
}

export default function CreationKitPage() {
  return <CharacterCreationWizard />
}
