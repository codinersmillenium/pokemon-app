import type { Pokemon } from '~/core/pokemon'

const API_BASE = 'http://localhost:3000/api/v1'
const cache = new Map<number, Pokemon>()

export async function fetchPokemonList(): Promise<Pokemon[]> {
  const res = await fetch(`${API_BASE}/pokemon`)
  const data = await res.json()
  const results = await Promise.all(
    data.map(async (p: any) => {
      const pokemon: Pokemon = {
        id: p.id,
        name: p.name,
        weight: p.weight,
        base_experience: p.base_experience,
        image_path: p.image_path,
      }
      cache.set(p.id, pokemon)
      return pokemon
    })
  )

  return results
}

export async function fetchPokemonDetail(id: number): Promise<Pokemon> {
  if (cache.has(id)) {
    const cached = cache.get(id)!
    if (cached.abilities) return cached
  }

  const res = await fetch(`${API_BASE}/pokemon/${id}`)
  const data = await res.json()
  const pokemon: Pokemon = {
    id: data.id,
    name: data.name,
    weight: data.weight,
    base_experience: data.base_experience,
    image_path: data.image_path,
    abilities: data.PokemonsAbilites.map((a: any) => a.abilities.name)
  }

  cache.set(id, pokemon)
  return pokemon
}