<script setup>
import { RouterLink } from 'vue-router'
import { useSelectionStore } from '@/stores/selection'

const selection = useSelectionStore()
</script>

<template>
  <main class="container page">
    <h1>Ma sélection</h1>
    <ul v-if="selection.films.length > 0" class="selection">
      <li v-for="film in selection.films" :key="film.id" class="selection__item">
        <img :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />
        <RouterLink :to="`/film/${film.id}`" class="selection__item-title">
          {{ film.titre }}
        </RouterLink>
        <button type="button" class="btn btn-outline" @click="selection.retirer(film.id)">
          Retirer
        </button>
      </li>
    </ul>
    <p v-else class="empty-state">Votre sélection est vide.</p>
  </main>
</template>

<style scoped>
h1 {
  margin-bottom: 1.5rem;
}

/* Le bouton passe à la ligne sur petit écran */
.selection__item {
  flex-wrap: wrap;
}
</style>
