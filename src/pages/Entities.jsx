import { useEffect } from 'react'
import usePokemonStore from '../store/store'
import CardList from '../components/CardList'

const Entities = () => {
  const { 
    allPokemon, 
    allLoading, 
    fetchAllPokemon, 
    currentPage, 
    totalPages, 
    prevPage, 
    nextPage 
  } = usePokemonStore()

  useEffect(() => {
    if (allPokemon.length === 0) {
      fetchAllPokemon(1)
    }
  }, [allPokemon.length, fetchAllPokemon])

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        Listado de Pokémon
      </h1>

      <CardList pokemon={allPokemon} loading={allLoading} />

      {/* Paginación */}
      {!allLoading && allPokemon.length > 0 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded ${
              currentPage === 1
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-700'
            } text-white`}
          >
            ← Anterior
          </button>

          <span className="text-white">
            Página {currentPage} de {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded ${
              currentPage === totalPages
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-700'
            } text-white`}
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  )
}

export default Entities
