import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSelectionStore = defineStore('selection', () => {
  const films = ref([])

  function estSelectionne(id) {
    return films.value.some((film) => film.id === id)
  }

  function ajouter(film) {
    // Un film ne peut être ajouté qu'une seule fois
    if (!estSelectionne(film.id)) {
      films.value.push(film)
    }
  }

  function retirer(id) {
    films.value = films.value.filter((film) => film.id !== id)
  }

  return { films, estSelectionne, ajouter, retirer }
})
