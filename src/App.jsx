import React, { useState } from 'react';
import './App.css';

const Pokedex = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuOptions = [
    { 
      id: 'regiones', 
      label: 'REGIONES', 
      img: 'https://images.wikidexcdn.net/mwuploads/wikidex/thumb/d/d4/latest/20160124233729/Mapa_de_Kanto_en_la_primera_generaci%C3%B3n.png/250px-Mapa_de_Kanto_en_la_primera_generaci%C3%B3n.png' 
    },
    { 
      id: 'todos', 
      label: 'TODOS', 
      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pok%C3%A9_Ball_icon.svg/512px-Pok%C3%A9_Ball_icon.svg.png' 
    },
    { 
      id: 'objetos', 
      label: 'OBJETOS', 
      img: 'https://img.freepik.com/premium-photo/modern-green-backpack-isolated-white-background-adventure-travel-concept_1211145-12621.jpg' 
    },
  ];

  return (
    <div className="pokedex-wrapper">
      <div className={`pokedex-frame ${isOpen ? 'is-open' : ''}`} onClick={() => !isOpen && setIsOpen(true)}>
        
        <div className="pokedex-cap top">
          <div className="half-circle-black"></div>
        </div>

        <div className="holographic-display">
          {isOpen && (
            <div className="menu-container">
              {menuOptions.map((opt) => (
                <div key={opt.id} className="menu-item">
                  <div className="icon-frame">
                    <img src={opt.img} alt={opt.label} />
                  </div>
                  <span className="menu-text">{opt.label}</span>
                </div>
              ))}
              <button className="btn-close" onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}>
                CERRAR
              </button>
            </div>
          )}
        </div>

        {/* TAPA INFERIOR */}
        <div className="pokedex-cap bottom">
          <div className="half-circle-black"></div>
        </div>

      </div>
    </div>
  );
};

export default Pokedex;