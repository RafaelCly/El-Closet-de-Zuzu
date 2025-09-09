import "./ComoTrabajamos.css";
import Tarjeta from "./tarjeta/Tarjeta.jsx";
import pasos from "./data.jsx";

export default function ComoTrabajamos() {
  return (
    <div id="comoTrabajamos" className="como-trabajamos">
      <h2>¿Cómo <span className="grad">trabajamos?</span></h2>
      <p className="parrafo">Un proceso simple y personalizado para crear el vestido perfecto para tu princesa</p>
      <div className="tarjetas">
        {pasos.map((paso, index) => (
          <Tarjeta
            key={index}
            paso={String(index + 1).padStart(2, "0")} // "01", "02", ...
            imagen={paso.imagen}
            titulo={paso.titulo}
            descripcion={paso.descripcion}
          />
        ))}
      </div>
    </div>
  );
}