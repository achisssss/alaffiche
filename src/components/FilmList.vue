<script setup>
import { computed, ref } from 'vue'
import FilmCard from './FilmCard.vue'

const props = defineProps({
  films: {
    type: Array,
    required: true,
  },
})

const recherche = ref('')

const filmsFiltres = computed(() => {
  const texte = recherche.value.toLowerCase()

  return props.films.filter(
    (film) =>
      film.titre.toLowerCase().includes(texte) ||
      film.titreOriginal?.toLowerCase().includes(texte),
  )
})
</script>

<template>
  <div class="filter">
    <input
      v-model="recherche"
      type="text"
      placeholder="Rechercher un film"
      aria-label="Rechercher un film"
    />
  </div>
  <ul v-if="filmsFiltres.length > 0" class="film-list">
    <li v-for="film in filmsFiltres" :key="film.id">
      <FilmCard :film="film" />
    </li>
  </ul>
  <p v-else class="empty-state">Aucun film trouvé.</p>
</template>
