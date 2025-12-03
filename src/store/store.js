import { create } from 'zustand'

const usePokemonStore = create((set, get) => ({
  // Estado para los pokemon de la página Home (6 pokemon destacados)
  featuredPokemon: [],
  featuredLoading: false,
  
  // Estado para todos los pokemon (página Entities)
  allPokemon: [],
  allLoading: false,
  
  // Paginación
  currentPage: 1,
  totalPages: 1,
  pokemonPerPage: 12,
  
  // Fetch de pokemon destacados para Home
  fetchFeaturedPokemon: async () => {
    set({ featuredLoading: true })
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=6')
      const data = await response.json()
      
      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url)
          return res.json()
        })
      )
      
      set({ featuredPokemon: pokemonDetails, featuredLoading: false })
    } catch (error) {
      console.error('Error fetching featured pokemon:', error)
      set({ featuredLoading: false })
    }
  },
  
  // Fetch de todos los pokemon para Entities
  fetchAllPokemon: async (page = 1) => {
    const { pokemonPerPage } = get()
    set({ allLoading: true, currentPage: page })
    
    try {
      const offset = (page - 1) * pokemonPerPage
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${pokemonPerPage}&offset=${offset}`)
      const data = await response.json()
      
      const totalPages = Math.ceil(data.count / pokemonPerPage)
      
      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url)
          return res.json()
        })
      )
      
      set({ 
        allPokemon: pokemonDetails, 
        allLoading: false,
        totalPages: totalPages
      })
    } catch (error) {
      console.error('Error fetching all pokemon:', error)
      set({ allLoading: false })
    }
  },
  
  // Cambiar página
  setPage: (page) => {
    const { fetchAllPokemon } = get()
    fetchAllPokemon(page)
  },
  
  // Ir a página anterior
  prevPage: () => {
    const { currentPage, setPage } = get()
    if (currentPage > 1) {
      setPage(currentPage - 1)
    }
  },
  
  // Ir a página siguiente
  nextPage: () => {
    const { currentPage, totalPages, setPage } = get()
    if (currentPage < totalPages) {
      setPage(currentPage + 1)
    }
  }
}))

export default usePokemonStore

