import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'

export const metadata = {
  title: 'Create a character',
  description: 'Choose your character’s people, what they are good at, and what landed them in prison. In fifteen minutes your character is ready and you can print the sheet.',
}

export default function CreationKitPage() {
  return <CharacterCreationWizard />
}
