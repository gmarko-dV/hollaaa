const Card = ({ pokemon }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 text-center">
      <span className="text-gray-400 text-sm">#{pokemon.id}</span>
      
      <img 
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="w-24 h-24 mx-auto"
      />
      
      <h3 className="text-lg font-bold capitalize mt-2">
        {pokemon.name}
      </h3>
      
      <div className="flex justify-center gap-1 mt-2">
        {pokemon.types.map((typeInfo) => (
          <span 
            key={typeInfo.type.name}
            className="bg-gray-200 px-2 py-1 rounded text-xs capitalize"
          >
            {typeInfo.type.name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Card
