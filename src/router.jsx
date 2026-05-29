import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./pages/PokemonDetail";
import Perfil from "./pages/Perfil"; 
import Mochila from "./pages/Mochila"; 


export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/pokemon/:name", 
        Component: PokemonDetail,
      },
      {
        path: "/pokemons",
        Component: PokemonList,
      },
      {
        path: "/perfil", 
        Component: Perfil,
      },
      {
        path: "/mochila", // 🎒 2. Añadimos la ruta para la mochila
        Component: Mochila,
      }
    ],
  },
]);