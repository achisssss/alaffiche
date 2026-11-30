<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { films } from '@/assets/arena-lapraille.js'
import { useSelectionStore } from '@/stores/selection'

const route = useRoute()
const selection = useSelectionStore()

// L'id de l'URL est un texte, celui du film est un nombre
const film = computed(() => films.find((film) => film.id === Number(route.params.id)))
</script>

<template>
  <main class="container page">
    <div v-if="film" class="film-detail">
      <img
        class="film-detail__poster"
        :src="film.imageURL"
        :alt="`Affiche du film ${film.titre}`"
      />
      <div class="film-detail__content">
        <h1>{{ film.titre }}</h1>
        <p v-if="film.titreOriginal" class="film-card__original">{{ film.titreOriginal }}</p>
        <ul class="tags">
          <li class="tag tag--age">{{ film.ageLegal }}+</li>
          <li v-for="genre in film.genre" :key="genre" class="tag">{{ genre }}</li>
        </ul>
        <p>Durée : {{ film.duree }} min</p>
        <p>Langue : {{ film.langue }}</p>
        <p class="film-detail__description">{{ film.description }}</p>
        <h2>Séances</h2>
        <ul class="seances">
          <li
            v-for="seance in film.seances"
            :key="`${seance.salle}-${seance.heure}`"
            class="seance"
          >
            <span class="seance__heure">{{ seance.heure }}</span>
            <span class="seance__salle">Salle {{ seance.salle }}</span>
          </li>
        </ul>
        <div>
          <button
            v-if="selection.estSelectionne(film.id)"
            type="button"
            class="btn btn-outline"
            @click="selection.retirer(film.id)"
          >
            Retirer de ma sélection
          </button>
          <button v-else type="button" class="btn btn-primary" @click="selection.ajouter(film)">
            Ajouter à ma sélection
          </button>
        </div>
      </div>
    </div>
    <div v-else class="empty-state">
      <p>Ce film n'existe pas.</p>
      <RouterLink to="/">Retour à l'accueil</RouterLink>
    </div>
  </main>
</template>
