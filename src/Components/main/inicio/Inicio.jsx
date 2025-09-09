import "./Inicio.css";
import vestido from "../../../assets/vestido.png";

export default function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="hero">
        <div className="content">
          <h1>
            Diseños que cuentan <span className="sp">una historia</span>
          </h1>
          <p>Vestidos personalizados para tu princesa</p>

          <div className="cta">
            <a href="#pedido" className="btn btn-gradient">Haz tu pedido</a>
            <a href="#catalogo" className="btn btn-outline">Ver catálogo</a>
          </div>
        </div>

        <div className="media">
          <img src={vestido} alt="Vestido de niña" />
          <span className="bubble b1" />
          <span className="bubble b2" />
        </div>
      </div>

      {/* Botón flotante WhatsApp */}
      <a
        className="fab-whatsapp"
        href="https://wa.me/51999999999"  // 👈 cambia por tu número
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <ion-icon name="logo-whatsapp"></ion-icon>
      </a>
    </section>
  );
}

