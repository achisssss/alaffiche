<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const nomSalle = ref('Cinéma')
const prenom = ref('Achraf')

const nomComplet = computed(() => `${nomSalle.value} ${prenom.value}`)
</script>

<template>
  <header class="cinema-header">
    <div class="container cinema-header__inner">
      <p class="cinema-header__title">{{ nomComplet }}</p>
      <nav class="nav">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/acces">Accès au cinéma</RouterLink>
        <RouterLink to="/selection">Ma sélection</RouterLink>
      </nav>
    </div>
  </header>
</template>
