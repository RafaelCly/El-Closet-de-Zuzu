import "./Nosotros.css";
import Nosotroos from "../../../assets/Nosotros.png" ; // ← cambia por tu imagen
import v1 from "../../../assets/v1.png";
import v2 from "../../../assets/v2.png";
export default function Nosotros() {
  // Si prefieres, puedes mapear un arreglo
  const fotos = [
    { src: Nosotroos, alt: "Taller 1", extraClass: "tall" },
    { src: v1, alt: "Taller 2", extraClass: "" },
    { src: v2, alt: "Detalle de encaje", extraClass: "" },
  ];

  return (
    <section id="nosotros" className="nosotros">
      <div className="wrap">
        <h2 className="title">
          Sobre <span className="grad">Nosotros</span>
        </h2>

        <div className="about">
          {/* Galería izquierda */}
          <div className="gallery">
            {fotos.map((f, i) => (
              <figure className={`card ${f.extraClass}`} key={i}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </figure>
            ))}
          </div>

          {/* Texto derecha */}
          <div className="copy">
            <h3>Nuestra Historia</h3>
            <p>
              Nacimos con la ilusión de crear vestidos únicos para cada niña. En
              <strong> El Closet de ZUZU</strong>, creemos que cada pequeña princesa
              merece sentirse especial y única en cada ocasión importante de su vida.
            </p>
            <p>
              Nuestro taller familiar se especializa en confeccionar vestidos personalizados
              con los más altos estándares de calidad, utilizando materiales premium y
              técnicas artesanales que han pasado de generación en generación.
            </p>
            <p>
              Cada vestido que creamos cuenta una historia única, diseñada especialmente para
              hacer realidad los sueños de tu princesa en sus momentos más importantes.
            </p>

            <ul className="stats">
              <li>
                <span className="num">500+</span>
                <span className="label">Vestidos creados</span>
              </li>
              <li>
                <span className="num">5</span>
                <span className="label">Años de experiencia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}