import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        {/* Marca */}
        <div className="footer__brand">
          <h3>El Closet de Zuzu</h3>
          <p>
            Vestidos personalizados para niñas, hechos con amor, estilo y dedicación.
          </p>
        </div>

        {/* Contacto */}
        <div className="footer__contact">
          <h4>Contacto</h4>
          <ul>
            <li>
              <ion-icon name="call"></ion-icon>
              <span>+57 300 123 4567</span>
            </li>
            <li>
              <ion-icon name="mail"></ion-icon>
              <span>info@elclosetdezuzu.com</span>
            </li>
            <li>
              <ion-icon name="location"></ion-icon>
              <span>Bogotá, Colombia</span>
            </li>
          </ul>
        </div>

        {/* Redes */}
        <div className="footer__social">
          <h4>Síguenos</h4>
          <div className="social-links">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram"
            >
              <ion-icon name="logo-instagram"></ion-icon>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="facebook"
            >
              <ion-icon name="logo-facebook"></ion-icon>
            </a>
            <a
              href="https://wa.me/573001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp"
            >
              <ion-icon name="logo-whatsapp"></ion-icon>
            </a>
          </div>
        </div>
      </div>

      <div className="footer__copy">
        &copy; {new Date().getFullYear()} El Closet de Zuzu. Todos los derechos reservados.
      </div>
    </footer>
  );
}
