import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Create a Character',
  description: 'Choose a people, a set of skills, and the reason your character was imprisoned. A character takes about fifteen minutes to create, and the sheet can be printed.',
}

export default function CreationKitPage() {
  return <CharacterCreationWizard />
}
