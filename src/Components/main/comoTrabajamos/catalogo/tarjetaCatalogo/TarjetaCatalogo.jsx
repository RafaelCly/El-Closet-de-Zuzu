import "./TarjetaCatalogo.css";

export default function TarjetaCatalogo({
  imagen,
  titulo,
  descripcion,
  caracteristicas = [],
  botonTexto = "Consultar precio",
}) {
  return (
    <article className="tarjeta-producto">
      <figure className="tarjeta-producto__media">
        <img src={imagen} alt={titulo} loading="lazy" />
      </figure>

      <div className="tarjeta-producto__body">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>

        <ul className="tarjeta-producto__lista">
          {caracteristicas.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <button className="tarjeta-producto__btn">{botonTexto}</button>
      </div>
    </article>
  );
}