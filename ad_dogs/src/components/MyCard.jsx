import React from "react";
import Tags from "./Tags";

const MyCard=({ imagen, nombre, descripcion, stock, tagTexto, tagColor})=>
    {
        return(
            <div className="card h-100 shadow-sm position-relative">
      <Tags texto={tagTexto} colorFondo={tagColor} />
      <img src={imagen} className="card-img-top" alt={nombre} style={{ height: '200px', objectFit: 'cover' }} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{nombre}</h5>
        <p className="card-text flex-grow-1">{descripcion}</p>
        <div className="mt-auto">
          <small className={`text-${stock > 0 ? 'success' : 'danger'}`}>
            {stock > 0 ? `${stock} disponibles` : 'Agotado'}
          </small>
        </div>
      </div>
    </div>

        );
    };
    export default MyCard