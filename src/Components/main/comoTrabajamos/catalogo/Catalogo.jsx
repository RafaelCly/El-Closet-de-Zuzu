import "./Catalogo.css"
import {catalog} from "../data.jsx"
import TarjetaCatalogo from "./tarjetaCatalogo/TarjetaCatalogo.jsx"

export default function Catalogo() {
  return (
    <div id="catalogo" className="catalogo">
      <h2>Catálogo de <span className="grad">vestidos</span></h2>
      <p className="parrafo">Explora nuestra colección de vestidos de ensueño para niñas</p>
      <div className="galeria">
        {catalog.map((item, index) => (
          <TarjetaCatalogo key={index} {...item} />
        ))}
      </div>
      <div className="galeria">
      </div>
    </div>
  );
}