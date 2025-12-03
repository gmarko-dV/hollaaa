# 🔴 PokéDex SPA - Examen Final React + Vite

Una Single Page Application moderna que consume la PokeAPI, construida con React, Vite, Zustand y Tailwind CSS.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?style=for-the-badge&logo=vite)
![Zustand](https://img.shields.io/badge/Zustand-4.4.7-brown?style=for-the-badge)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.3.5-38B2AC?style=for-the-badge&logo=tailwind-css)

## 📋 Descripción

Este proyecto es una aplicación de una sola página (SPA) que permite explorar información de Pokémon utilizando la [PokeAPI](https://pokeapi.co/). Incluye navegación entre páginas, estado global con Zustand, y un diseño moderno con Tailwind CSS.

## 🌐 API Utilizada

- **PokeAPI**: [https://pokeapi.co/](https://pokeapi.co/)
  - Endpoint principal: `https://pokeapi.co/api/v2/pokemon`

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone <URL_DEL_REPOSITORIO>
cd pokedex-spa
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

### Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Vista previa de la build |

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Card.jsx        # Tarjeta individual de Pokémon
│   ├── CardList.jsx    # Lista de tarjetas con loading
│   ├── Header.jsx      # Barra de navegación
│   └── Footer.jsx      # Pie de página
├── layouts/
│   └── RootLayout.jsx  # Layout principal con Outlet
├── pages/
│   ├── Home.jsx        # Página principal con hero y destacados
│   ├── Entities.jsx    # Listado con paginación
│   └── Contact.jsx     # Formulario de contacto
├── store/
│   └── store.js        # Estado global con Zustand
├── App.jsx             # Configuración de rutas
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales con Tailwind
```

## 🧩 Páginas

### 🏠 Home (`/`)
- Hero section con título e imagen
- 6 Pokémon destacados cargados desde Zustand
- Botones de navegación

### 📋 Entities (`/entities`)
- Listado completo de Pokémon
- Paginación con botones prev/next y números
- Datos obtenidos de la API y guardados en Zustand

### 📧 Contact (`/contact`)
- Formulario con campos: Nombre, Email, Mensaje
- Validación de campos requeridos
- Mensaje de éxito al enviar

## 🛠️ Tecnologías

- **React 18** - Biblioteca UI
- **Vite 5** - Build tool
- **React Router DOM 6** - Enrutamiento
- **Zustand** - Estado global
- **Tailwind CSS** - Estilos

## ✅ Características

- ✅ Proyecto funcional con Vite + React
- ✅ Zustand usado en 2+ páginas (Home y Entities)
- ✅ Estructura de carpetas organizada
- ✅ React Router con layouts
- ✅ Consumo de API con renderizado
- ✅ Formulario validado
- ✅ Diseño responsive
- ✅ Paginación funcional

## 🔗 Enlaces

- **Deploy**: [URL del deploy]
- **Repositorio**: [URL del repositorio]
- **Video Demo**: [URL de YouTube]

## 👤 Autor

Desarrollado para el Examen Final de React

---

⭐ Si te gustó el proyecto, ¡dale una estrella!

