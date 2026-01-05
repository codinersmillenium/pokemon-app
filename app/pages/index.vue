<template>
  <div class="min-h-screen p-6">
    <div class="grid items-center justify-end text-white mb-2">
      <p class="filtering-title">Filter</p>
      <select class="border border-1 p-2 rounded" v-on:change="filtering">
        <option value="1">All</option>
        <option value="2">Light</option>
        <option value="3">Medium</option>
        <option value="4">Heavy</option>
      </select>
    </div>
    <div v-if="isLoading" class="text-center text-gray-600 text-lg mt-10">
      Loading Pokemon...
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      <PokemonCard
        v-for="p in pokemons"
        :key="p.id"
        :pokemon="p"
        @select="openDetail"
      />
    </div>

    <PokemonModal
      v-if="selectedPokemon"
      :show="showModal"
      :pokemon="selectedPokemon"
      @close="closeModal"
    />
  </div>
</template>

<script setup lang="ts">
    import { usePokemon } from '~/composable/usePokemon'
    import PokemonCard from '~/component/ui/Card.vue'
    import PokemonModal from '~/component/ui/Popup.vue'

    const {
        pokemons,
        selectedPokemon,
        showModal,
        isLoading,
        loadPokemons,
        openDetail,
        closeModal,
    }: any = usePokemon()

    const filtering = (event: any) => {
      const id = event.target.value;
      if (id == 1) {
        loadPokemons();
        return;
      }
      var newPokemon = [];
      for (const obj in pokemons.value) {
          const weight = pokemons.value[obj].weight;
          if ((id == 2 && weight > 99 && weight < 151) || 
              (id == 3 && weight > 150 && weight < 200) || 
              (id == 4 && weight > 199)) {
              
              newPokemon.push(pokemons.value[obj]);
          }
      }
      pokemons.value = newPokemon;
    }

    onMounted(loadPokemons)
</script>
