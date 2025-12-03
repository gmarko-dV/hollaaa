import Card from './Card'

const CardList = ({ pokemon, loading }) => {
  if (loading) {
    return (
      <div className="text-center py-10">
        <p className="text-white text-xl">Cargando...</p>
      </div>
    )
  }

  if (!pokemon || pokemon.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-white">No se encontraron Pokémon</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {pokemon.map((poke) => (
        <Card key={poke.id} pokemon={poke} />
      ))}
    </div>
  )
}

export default CardList
