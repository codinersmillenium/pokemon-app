<template>
  <transition name="fade-zoom">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div
        class="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-700 transform transition-all duration-300 scale-100 hover:scale-[1.01] animate-fade-in overflow-y-auto max-h-[90vh]"
      >
        <!-- Close Button -->
        <button
          class="absolute top-3 right-3 bg-white/80 hover:bg-white text-gray-600 hover:text-gray-900 rounded-full w-8 h-8 flex items-center justify-center shadow-md transition"
          @click="$emit('close')"
        >
          x
        </button>

        <!-- Pokemon Image -->
        <div class="flex flex-col items-center text-center">
          <div
            class="relative w-36 h-36 mb-4 rounded-full shadow-lg flex items-center justify-center"
          >
            <img
              :src="pokemon.image_path"
              alt="Pokemon"
              class="w-28 h-28 object-contain drop-shadow-md transition-transform duration-300 hover:scale-110"
            />
          </div>

          <!-- Name & ID -->
          <h2 class="text-2xl font-bold capitalize text-gray-800 dark:text-white">
            {{ pokemon.name }}
          </h2>
          <span class="text-white text-xl px-3 py-1">
            #{{ pokemon.id.toString().padStart(3, '0') }}
          </span>        
        </div>

        <div class="flex justify-center items-center gap-10 mt-2">
            <div class="text-center">
                <p class="text-md uppercase text-gray-500 dark:text-gray-400">Weight</p>
                <p class="font-semibold text-gray-800 dark:text-white">{{ pokemon.weight }}</p>
            </div>
        </div>
        <div class="flex justify-center items-center gap-10 mt-2">
            <div class="text-center">
                <p class="text-md uppercase text-gray-500 dark:text-gray-400">Base Experience</p>
                <p class="font-semibold text-gray-800 dark:text-white">{{ pokemon.base_experience }}</p>
            </div>
        </div>

        <!-- Abilities -->
        <div class="mt-5">
          <p class="text-xs uppercase text-gray-500 dark:text-gray-400 mb-1">
            Abilities
          </p>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            {{ pokemon.abilities?.join(', ') || '-' }}
          </p>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
    import type { Pokemon } from "~/core/pokemon";

    const props = defineProps<{ show: boolean; pokemon: Pokemon }>();
    defineEmits(["close"]);
</script>

<style scoped>
    .fade-zoom-enter-active,
    .fade-zoom-leave-active {
        transition: all 0.35s ease;
    }
    .fade-zoom-enter-from {
        opacity: 0;
        transform: scale(0.9);
    }
    .fade-zoom-leave-to {
        opacity: 0;
        transform: scale(0.9);
    }
</style>
