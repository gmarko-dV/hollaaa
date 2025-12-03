import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-red-600 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold">
          🔴 PokéDex
        </NavLink>
        
        <ul className="flex gap-4">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/entities" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              Pokémon
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
