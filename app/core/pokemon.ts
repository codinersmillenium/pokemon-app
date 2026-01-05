export interface Pokemon {
  id: number
  name: string
  weight: number
  base_experience: number
  image_path: string
  abilities?: string[]
}