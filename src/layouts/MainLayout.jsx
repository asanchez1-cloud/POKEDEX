import { useState } from "react";
import "./Pokedex.css";
import { Outlet } from "react-router"; 

export default function MainLayout() {
  const [abierta, setAbierta] = useState(false);

  return (
    <div className={`fondo ${abierta ? "fondo-abierto" : ""}`}>
            
      <div className="tapa-arriba">
        <div className="esquina-arriba-izquierda1"></div>
        <div className="esquina-arriba-derecha1"></div>
        <div className="esquina-arriba-izquierda2"></div>
        <div className="esquina-arriba-derecha2"></div>
        <div className="contenedor-circulo-arriba">
          <div className="medio-circulo-arriba"></div>
        </div>
      </div>

      {abierta ? <></> : <div className="contenedor-centro">
        <button className="boton-abrir" onClick={() => setAbierta(true)}></button>
      </div>}

      <div className="tapa-abajo">
        <div className="esquina-abajo-izquierda1"></div>
        <div className="esquina-abajo-derecha1"></div>
        <div className="esquina-abajo-izquierda2"></div>
        <div className="esquina-abajo-derecha2"></div>
        <div className="contenedor-circulo-abajo">
          <div className="medio-circulo-abajo"></div>
        </div>
      </div>

      {abierta && <Outlet context={{ setAbierta }} />}
      
    </div>
  );
}