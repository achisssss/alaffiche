<script setup>
import { films } from '@/assets/arena-lapraille.js'
import FilmList from '@/components/FilmList.vue'
</script>

<template>
  <main class="container page">
    <h1>Films à l'affiche</h1>
    <FilmList :films="films" />
  </main>
</template>

<style scoped>
h1 {
  margin-bottom: 1.5rem;
}
</style>
