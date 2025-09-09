import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <h1 className="header__title">El Closet de Zuzu</h1>
      <nav className="navegacion">
        <a href="#inicio" className="navegacion__link">Inicio</a>
        <a href="#nosotros" className="navegacion__link">Nosotros</a>
        <a href="#comoTrabajamos" className="navegacion__link">Cómo Trabajamos</a>
        <a href="#catalogo" className="navegacion__link">Catálogo</a>
        <a href="#personaliza" className="navegacion__link">Personaliza</a>
        <a href="#contacto" className="navegacion__link">Contacto</a>
      </nav>
    </header>
  );
}