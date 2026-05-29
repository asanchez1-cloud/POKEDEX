import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPokemonsWithDetails } from "../api/api";
import "./pokemonList.css";

// Recibe exactamente "especiales" desde tu Home
export default function PokemonList({ filtro = "", regiones = [], tipos = [], especiales = [] }) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        // 1. Cargamos tus 1026 Pokémon base
        const normales = await getPokemonsWithDetails(1026); 

        // 2. Cargamos el bloque de formas alternativas de la API (IDs 10001+)
        const resFormas = await fetch("https://pokeapi.co/api/v2/pokemon?offset=10000&limit=160");
        const jsonFormas = await resFormas.json();
        
        // Resolvemos los datos de cada uno de ellos de forma paralela
        const promesas = jsonFormas.results.map(async (p) => {
          const r = await fetch(p.url);
          return await r.json();
        });
        const formasEspeciales = await Promise.all(promesas);

        // 3. Fusionamos ambas listas para que tu app tenga donde buscar
        setPokemons([...normales, ...formasEspeciales]);

      } catch (error) {
        console.error("Error al cargar la Pokédex:", error);
      } finally {
        setLoading(false);
      }
    };
    loadPokemons();
  }, []);

  const obtenerRegionPorId = (id) => {
    if (id >= 1 && id <= 151) return "Kanto";
    if (id >= 152 && id <= 251) return "Johto";
    if (id >= 252 && id <= 386) return "Hoenn";
    if (id >= 387 && id <= 493) return "Sinnoh";
    if (id >= 494 && id <= 649) return "Teselia";
    if (id >= 650 && id <= 721) return "Kalos";
    if (id >= 722 && id <= 809) return "Alola";
    if (id >= 810 && id <= 905) return "Galar";
    if (id >= 905 && id <= 1025) return "Paldea";
    return "Otra"; // Para las variantes ID > 10000
  };

  if (loading) return <p className="cargando-texto">Carregant...</p>;

  // PROCESO DE FILTRADO
  const pokemonsFiltrados = pokemons.filter((pokemon) => {
    // Filtro por entrada de texto
    const cumpleNombre = pokemon.name.toLowerCase().includes(filtro.toLowerCase());

    // Filtro por Región
    const regionDelPokemon = obtenerRegionPorId(pokemon.id);
    const cumpleRegion = regiones.length === 0 || regiones.includes(regionDelPokemon) || pokemon.id > 10000;

    // Filtro por Tipo elemental
    const tiposDelPokemon = pokemon.types.map(t => t.type.name.toLowerCase());
    const cumpleTipo = tipos.length === 0 || tipos.some(t => tiposDelPokemon.includes(t.toLowerCase()));

    // Determinamos si es una variante estética (ID especial o lleva guion)
    const esEspecial = pokemon.id > 10000 || pokemon.name.includes("-");
    
    if (especiales.includes("Diferentes")) {
      return cumpleNombre && cumpleRegion && cumpleTipo && esEspecial;
    } else {
      return cumpleNombre && cumpleRegion && cumpleTipo && !esEspecial;
    }
  });

  return (
    <section className="contenedor-lista">
      <div className="grid-pokemons">
        {pokemonsFiltrados.map((pokemon) => {
          
          const animacionNormal = pokemon.sprites?.other["showdown"]?.front_default;
          const animacionShiny = pokemon.sprites?.other["showdown"]?.front_shiny;
          const estaticoNormal = pokemon.sprites?.front_default;
          const estaticoShiny = pokemon.sprites?.front_shiny;

          const imagenFinal = especiales.includes("Shiny")
            ? (animacionShiny || estaticoShiny || estaticoNormal)
            : (animacionNormal || estaticoNormal);

          return (
            <Link
              key={pokemon.id}
              to={"/pokemon/" + pokemon.name.toLowerCase()}
              className="tarjeta-pokemon"
            >
              <img src={imagenFinal} alt={pokemon.name} />
              <p>{pokemon.name}</p>
            </Link>
          );
        })}

        {pokemonsFiltrados.length === 0 && (
          <p style={{ color: "white", gridColumn: "1/-1", textAlign: "center", padding: "20px" }}>
            Ningun Pokémon coincide con los filtros seleccionados.
          </p>
        )}
      </div>
    </section>
  );
}