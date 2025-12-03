import { useEffect } from 'react'
import usePokemonStore from '../store/store'
import CardList from '../components/CardList'

const Home = () => {
  const { featuredPokemon, featuredLoading, fetchFeaturedPokemon } = usePokemonStore()

  useEffect(() => {
    if (featuredPokemon.length === 0) {
      fetchFeaturedPokemon()
    }
  }, [featuredPokemon.length, fetchFeaturedPokemon])

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-red-600 text-white rounded-lg p-8 mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">
          ¡Bienvenido a la PokéDex!
        </h1>
        <p className="text-lg mb-4">
          Explora el mundo Pokémon con datos de la PokeAPI.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="/entities" className="bg-white text-red-600 px-4 py-2 rounded font-bold">
            Ver Pokémon
          </a>
          <a href="/contact" className="border border-white px-4 py-2 rounded">
            Contacto
          </a>
        </div>
      </section>

      {/* Featured Pokemon */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4 text-center">
          Pokémon Destacados
        </h2>
        <CardList pokemon={featuredPokemon} loading={featuredLoading} />
      </section>
    </div>
  )
}

export default Home
