import "./Tarjeta.css";

export default function Tarjeta({
  imagen,
  titulo,
  descripcion,
  paso = "01",          // "01" | "02" | "03" | "04"…
}) {
  // para cambiar el color del badge según el paso
  const stepClass = `tarjeta tarjeta--s`;

  return (
    <article className={stepClass}>
      <figure className="tarjeta__media">
        <img src={imagen} alt={titulo} loading="lazy" />
        <span className="tarjeta__badge">{paso}</span>
      </figure>

      <div className="tarjeta__body">
        <h3 className="tarjeta__title">{titulo}</h3>
        <p className="tarjeta__desc">{descripcion}</p>
      </div>
    </article>
  );
}

