import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import "./pokemonDetail.css";
import imgShiny from "../imagenes/shiny.jpg"; 

export default function PokemonDetail() {
  const { name } = useParams(); 
  const navigate = useNavigate();
  
  const [pokemon, setPokemon] = useState(null);
  const [descripcion, setDescripcion] = useState("Cargando descripción oficial...");
  const [loading, setLoading] = useState(true);

  const [esShiny, setEsShiny] = useState(false);

  useEffect(() => {
    const fetchPokemonData = async () => {
      try {
        setLoading(true);
        
        // 1. Petición de los datos básicos (sprites, stats, tipos)
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await response.json();
        setPokemon(data);

        // 2. Petición paralela para sacar la descripción de la Pokédex en español
        const responseSpecies = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${name}`);
        const dataSpecies = await responseSpecies.json();
        
        // Buscamos el texto oficial en castellano
        const entradaEspañol = dataSpecies.flavor_text_entries.find(
          (entry) => entry.language.name === "es"
        );

        if (entradaEspañol) {
          const textoLimpio = entradaEspañol.flavor_text
            .replace(/[\n\f\r\t]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
          setDescripcion(textoLimpio);
        } else {
          setDescripcion("No hay descripción disponible en español para este Pokémon.");
        }

      } catch (error) {
        console.error("Error cargando los detalles de la PokeAPI:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonData();
  }, [name]); 

  if (loading) return <p className="cargando-detalle">Carregant dades del Pokémon...</p>;
  if (!pokemon) return <p className="cargando-detalle">No s'ha trobat el Pokémon.</p>;

  const spriteNormal = pokemon.sprites.other["showdown"].front_default;
  const spriteShiny = pokemon.sprites.other["showdown"].front_shiny;

  return (
    <div className="contenedor-home2">
      <div className="padre2">
          <div className="lista-pokemons-scroll">
              <div className="tarjeta-detalle">
                  
                  <h2 className="titulo-detalle">{pokemon.name}</h2>

                  {/* Renderiza dinámicamente el normal o el shiny animado */}
                  <img 
                    src={esShiny ? spriteShiny : spriteNormal}
                    alt={pokemon.name}
                    className="imagen-detalle"
                  />

                  {/* Tus características con la nueva descripción acoplada dentro */}
                  <div className="info-stats">
                      <p><strong>Height:</strong> {pokemon.height / 10} m</p>
                      <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
                      
                      {/* 💡 SECCIÓN NUEVA: Caja con la descripción de la API */}
                      <div className="descripcion-pokemon-caja">
                        <p>{descripcion}</p>
                      </div>
                  </div>

                  <div className="contenedor-tipos">
                      {/*BOTÓN SHINY*/}
                      <div 
                        className={`boton-toggle-shiny ${esShiny ? "activo-shiny" : ""}`} 
                        onClick={() => setEsShiny(!esShiny)}
                      >
                        <img src={imgShiny} alt="Cambiar Shiny" className="img-click-shiny" />
                      </div>

                      {pokemon.types.map((t) => (
                          <span key={t.type.name} className={`tipo ${t.type.name}`}>
                          {t.type.name}
                          </span>
                      ))}
                  </div>

                  <button onClick={() => navigate(-1)} className="boton-volver">Volver</button>
              </div>
          </div>
      </div>
    </div>
  );
}