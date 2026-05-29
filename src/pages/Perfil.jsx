import { useNavigate } from "react-router"; 
import "./perfil.css"; 
import imgPerfil from "../imagenes/perfil.jpg"; 

export default function Perfil() {
  const navigate = useNavigate(); 

  return (
    <div className="contenedor-perfil">

      <section className="cabecera-perfil">
        <div className="avatar-wrapper">
          <img 
            src={imgPerfil} 
            alt="Snorlax Perfil" 
            className="avatar-img" 
          />
        </div>
        
        <div className="info-usuario">
          <h1 className="user-name">ASwich</h1>
        </div>
      </section>

      <section className="rango-seccion">
        <div className="rango-header">
          <p>Nivel</p>
          <span className="rango-numero">25</span>
        </div>
        <div className="barra-progreso-container">
          <div className="barra-progreso-fondo">
            <div className="barra-progreso-relleno" style={{ width: '70%' }}></div>
          </div>
          <p className="progreso-texto">314/449</p>
        </div>
      </section>

      <section className="registros-estudio">
        <h2 className="titulo-registros">Registros</h2>
        
        <div className="fila-stats">
          <span>Horas de Juego</span>
          <span className="valor-stat">46 horas</span>
        </div>
        
        <div className="fila-stats">
          <span>Logros</span>
          <span className="valor-stat">14/415</span>
        </div>
        
        <div className="fila-stats">
          <span>Gimnasios</span>
          <span className="valor-stat">5/8</span>
        </div>
      </section>

      <div className="footer-perfil">
        <button onClick={() => navigate(-1)} className="boton-volver">
          Volver
        </button>
      </div>
    </div>
  );
}