<script setup>
import FilmCard from './FilmCard.vue'

defineProps({
  films: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <ul class="film-list">
    <li v-for="film in films" :key="film.id">
      <FilmCard :film="film" />
    </li>
  </ul>
</template>
