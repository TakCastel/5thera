import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Creation Kit : Beyond Nirn',
  description: 'Créez votre personnage pour la campagne Beyond Nirn',
}

export default function CreationKitPage() {
  return (
    <div className="h-full flex flex-col min-h-0 w-full overflow-hidden px-4 sm:px-6 lg:px-8">
      <CharacterCreationWizard standalone />
    </div>
  )
}
