import { ref } from 'vue'
import { fetchPokemonList, fetchPokemonDetail } from '~/service/pokemonService'
import type { Pokemon } from '~/core/pokemon'


export function usePokemon() {
  const pokemons = ref<Pokemon[]>([])
  const selectedPokemon = ref<Pokemon | null>(null)
  const showModal = ref(false)
  const isLoading = ref(false)

  async function loadPokemons() {
    isLoading.value = true
    pokemons.value = await fetchPokemonList()
    isLoading.value = false
  }

  async function openDetail(id: number) {
    selectedPokemon.value = await fetchPokemonDetail(id)
    showModal.value = true
  }

  function closeModal() {
    showModal.value = false
  }

  return {
    pokemons,
    selectedPokemon,
    showModal,
    isLoading,
    loadPokemons,
    openDetail,
    closeModal,
  }
}
