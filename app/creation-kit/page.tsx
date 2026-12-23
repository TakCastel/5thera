import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Créer un personnage',
  description: 'Choisissez son peuple, ce qu’il sait faire et la raison qui l’a mené en prison. En un quart d’heure, votre personnage est prêt et vous pouvez imprimer sa fiche.',
}

export default function CreationKitPage() {
  return <CharacterCreationWizard />
}
