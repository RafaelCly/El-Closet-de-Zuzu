import "./Contacto.css";

export default function Contacto() {
  return (
    <div id="contacto" className="contacto-container">
      <h2 className="contacto-title">Contacto</h2>
      <p className="contacto-subtitle">
        ¿Lista para crear el vestido perfecto? ¡Contáctanos y hagamos realidad tu sueño!
      </p>

      {/* WhatsApp */}
      <div className="contacto-card">
        <h3 className="card-title">
          <span className="icon">
            <ion-icon name="logo-whatsapp"></ion-icon>
          </span>
          WhatsApp Directo
        </h3>
        <p className="card-text">
          ¡La forma más rápida de contactarnos! Te respondemos inmediatamente.
        </p>
        <a
          href="https://wa.me/573001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <ion-icon name="logo-whatsapp"></ion-icon>
          <span>Chatear por WhatsApp</span>
        </a>
      </div>

      {/* Info */}
      <div className="contacto-card">
        <h3 className="card-title">Información de Contacto</h3>
        <ul className="info-list">
          <li>
            <ion-icon name="call"></ion-icon>
            <span>+51 999 999 999</span>
          </li>
          <li>
            <ion-icon name="mail"></ion-icon>
            <span>info@elclosetdezuzu.com</span>
          </li>
          <li>
            <ion-icon name="location"></ion-icon>
            <span>Lima, Perú</span>
          </li>
        </ul>
      </div>

      {/* Redes */}
      <div className="contacto-card">
        <h3 className="card-title">Síguenos en Redes Sociales</h3>
        <div className="social-buttons">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-social instagram"
          >
            <ion-icon name="logo-instagram"></ion-icon>
            <span>Instagram</span>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-social facebook"
          >
            <ion-icon name="logo-facebook"></ion-icon>
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </div>
  );
}


