import { useState } from "react";
import { useOutletContext, Link } from "react-router"; 
import "./home.css";
import imgPerfil from "../imagenes/perfil.jpg"; 
import imgObjetos from "../imagenes/objetos.png"; 
import imgLupa from "../imagenes/lupa.png"; 
import imgFiltro from "../imagenes/filtro.png"; 
import PokemonList from "../components/PokemonList"; 

export default function Home() {
  const { setAbierta } = useOutletContext();
  const [busqueda, setBusqueda] = useState("");

  // ESTADOS PARA LOS DESPLEGABLES
  const [menuAbierto, setMenuAbierto] = useState(false); 
  const [subMenu, setSubMenu] = useState(null); 

  // ESTADOS DE SELECCIÓN MULTIPLE 
  const [regionesSeleccionadas, setRegionesSeleccionadas] = useState([]);
  const [tiposSeleccionados, setTiposSeleccionados] = useState([]);
  
  const [especialesSeleccionados, setEspecialesSeleccionados] = useState([]);

  // Listas de datos para los filtros
  const regiones = ["Kanto", "Johto", "Hoenn", "Sinnoh", "Teselia", "Kalos", "Alola", "Galar", "Paldea"];
  const tipos = [
    "Normal", "Fire", "Water", "Grass", "Electric", "Ice", 
    "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug", 
    "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"
  ];
  
  const opcionesEspeciales = ["Shiny", "Diferentes"];

  const toggleRegion = (region) => {
    setRegionesSeleccionadas(prev => 
      prev.includes(region) ? prev.filter(r => r !== region) : [...prev, region]
    );
  };

  const toggleTipo = (tipo) => {
    setTiposSeleccionados(prev => 
      prev.includes(tipo) ? prev.filter(t => t !== tipo) : [...prev, tipo]
    );
  };

  const toggleEspecial = (opcion) => {
    setEspecialesSeleccionados(prev =>
      prev.includes(opcion) ? prev.filter(o => o !== opcion) : [...prev, opcion]
    );
  };

  return (
    <section className="contenedor-home">
      <div className="padre">
        
        <div className="seccion-superior">
          <div className="buscador-api">
            <input 
              type="text" 
              className="input-pokedex" 
              placeholder="Buscar Pokémon..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
            />
            <img src={imgLupa} alt="Buscar" className="icono-buscador" />
          </div>
          
          {/* BOTÓN PRINCIPAL DE FILTROS */}
          <div className="filtros-wrapper">
            <div className="filtros-contenedor" onClick={() => setMenuAbierto(!menuAbierto)}>
              <p className="p-texto">Filtros</p>
              <img src={imgFiltro} alt="Filtro" className="icono-filtro" />
            </div>

            {/* PRIMER DESPLEGABLE */}
            {menuAbierto && (
              <div className="menu-desplegable">
                <div className={`opcion-menu ${subMenu === 'region' ? 'activa' : ''}`} onClick={() => setSubMenu('region')}>
                  Filtrar X Región ➔
                </div>
                <div className={`opcion-menu ${subMenu === 'tipo' ? 'activa' : ''}`} onClick={() => setSubMenu('tipo')}>
                  Filtrar X Tipo ➔
                </div>
                
                <div className={`opcion-menu ${subMenu === 'especial' ? 'activa' : ''}`} onClick={() => setSubMenu('especial')}>
                  Filtrar X Especial ➔
                </div>

                {subMenu === 'region' && (
                  <div className="submenu-desplegable">
                    {regiones.map(region => (
                      <label key={region} className="item-filtro">
                        <input 
                          type="checkbox" 
                          checked={regionesSeleccionadas.includes(region)}
                          onChange={() => toggleRegion(region)}
                        />
                        {region}
                      </label>
                    ))}
                  </div>
                )}

                {subMenu === 'tipo' && (
                  <div className="submenu-desplegable">
                    {tipos.map(tipo => (
                      <label key={tipo} className="item-filtro">
                        <input 
                          type="checkbox" 
                          checked={tiposSeleccionados.includes(tipo)}
                          onChange={() => toggleTipo(tipo)}
                        />
                        {tipo}
                      </label>
                    ))}
                  </div>
                )}

                {subMenu === 'especial' && (
                  <div className="submenu-desplegable">
                    {opcionesEspeciales.map(opcion => (
                      <label key={opcion} className="item-filtro">
                        <input 
                          type="checkbox" 
                          checked={especialesSeleccionados.includes(opcion)}
                          onChange={() => toggleEspecial(opcion)}
                        />
                        {opcion}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lista-pokemons-scroll">
           <PokemonList 
             filtro={busqueda} 
             regiones={regionesSeleccionadas}
             tipos={tiposSeleccionados}
             especiales={especialesSeleccionados} 
           />
        </div>

        <div className="footer-botones">
          <Link to="/perfil" className="recuadro-foto-circular">
            <img src={imgPerfil} alt="Perfil" className="img-pokedex" />
          </Link>

          <div className="p-cerrar" onClick={() => setAbierta(false)}>
            cerrar
          </div>

          <Link to="/mochila" className="recuadro-foto-circular">
            <img src={imgObjetos} alt="Mochila" className="img-pokedex" />
          </Link>
        </div>

      </div>
    </section>
  );
}