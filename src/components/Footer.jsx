const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-auto">
      <div className="container mx-auto text-center">
        <p>
          Datos de <a href="https://pokeapi.co/" className="text-yellow-400 underline">PokeAPI</a> | 
          © {new Date().getFullYear()} Examen Final React
        </p>
      </div>
    </footer>
  )
}

export default Footer
