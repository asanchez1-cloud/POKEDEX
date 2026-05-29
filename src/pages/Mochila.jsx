import { useEffect, useState } from "react";
import "./mochila.css";
import Objetos from "../imagenes/objetos.png"; 
import { Link } from "react-router"; 

export default function Mochila() {
  const [objetos, setObjetos] = useState([]);
  const [objetoSeleccionado, setObjetoSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lista de nombres de objetos clave que queremos pedir a la PokeAPI para rellenar
  const objetosAFiltrar = [
    "bicycle",
    "old-rod",
    "super-rod",
    "town-map",
    "poke-flute",
    "secret-key",
    "ss-ticket",
    "silph-scope",
    "oaks-parcel"
  ];

  useEffect(() => {
    const fetchObjetos = async () => {
        try {
        setLoading(true);
        
        const promesas = objetosAFiltrar.map(async (name) => {
            const res = await fetch(`https://pokeapi.co/api/v2/item/${name}`);
            const data = await res.json();
            
            const nombreEspañol = data.names.find((n) => n.language.name === "es")?.name || data.name;

            // 1. Buscamos todas las entradas en español
            const entradasEspañol = data.flavor_text_entries.filter(
            (entry) => entry.language.name === "es"
            );

            let textoFinal = "";

            // Recorremos las descripciones de atrás hacia adelante (de más nuevas a más viejas)
            // pero asegurándonos de que el texto no esté vacío ni sea solo espacios.
            for (let i = entradasEspañol.length - 1; i >= 0; i--) {
            if (entradasEspañol[i].text && entradasEspañol[i].text.trim() !== "") {
                textoFinal = entradasEspañol[i].text;
                break; // ¡Encontrada! Salimos del bucle
            }
            }

            // 3. Si por algún motivo rarísimo siguiera vacío, ponemos un texto de reserva
            if (!textoFinal) {
            textoFinal = "Un objeto clave muy útil para tu viaje Pokémon.";
            }

            // 4. Limpiamos los saltos de línea raros
            textoFinal = textoFinal
            .replace(/[\n\f\r\t]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

            return {
            id: data.id,
            name: nombreEspañol,
            sprite: data.sprites.default, 
            desc: textoFinal
            };
        });

        const resultados = await Promise.all(promesas);
        setObjetos(resultados);
        setObjetoSeleccionado(resultados[0]); 
        } catch (error) {
        console.error("Error cargando los objetos de la PokeAPI:", error);
        } finally {
        setLoading(false);
        }
    };

    fetchObjetos();
    }, []);

  if (loading) {
    return <div className="cargando-mochila">Abriendo mochila...</div>;
  }

  return (
    <div className="padre-mochila">
      <div className="contenedor-mochila">
        
        {/* COLUMNA IZQUIERDA: Mochila con tu asset verde */}
        <div className="columna-izquierda">
          <div className="categoria-titulo">Obj. Clave</div>
          
          <div className="seccion-mochila-imagen">
            <div className="circulo-mochila">
              <img src={Objetos} alt="Mochila" className="imagen-mochila-asset" />
            </div>
          </div>
          
            <div className="boton-ordenar-contenedor">
            <Link to="/" className="boton-ordenar" style={{ textDecoration: 'none', textAlign: 'center' }}>
                VOLVER
            </Link>
            </div>
        </div>

        {/* COLUMNA DERECHA: Lista con Scroll y Sprites de la PokeAPI */}
        <div className="columna-derecha">
          <div className="lista-objetos-scroll">
            {objetos.map((obj) => (
              <div 
                key={obj.id} 
                className={`item-objeto ${objetoSeleccionado?.id === obj.id ? "seleccionado" : ""}`}
                onClick={() => setObjetoSeleccionado(obj)}
              >
                <span className="item-nombre">
                  {/* Renderiza el mini-icono pixelado directo de Nintendo */}
                  {obj.sprite && <img src={obj.sprite} alt="" className="mini-sprite-objeto" />}
                  {obj.name}
                </span>
                <span className="item-cantidad">x01</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SECCIÓN INFERIOR: Caja con la descripción oficial en español */}
      <div className="descripcion-objeto-caja">
        <p>{objetoSeleccionado ? objetoSeleccionado.desc : "Selecciona un objeto."}</p>
      </div>
    </div>
  );
}