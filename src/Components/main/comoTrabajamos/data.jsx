import img1 from "../../../assets/imgComoTrabajamos/1.png";
import img2 from "../../../assets/imgComoTrabajamos/2.png";
import img3 from "../../../assets/imgComoTrabajamos/3.png";
import img4 from "../../../assets/imgComoTrabajamos/4.png";
import Bautizo from "../../../assets/Catalogo/Bautizo.png";
import PrimeraComunion from "../../../assets/Catalogo/PrimeraComunion.png";
import Promocion from "../../../assets/Catalogo/Promocion.png";

const pasos = [
  {
    imagen: img1,
    titulo: "Elige tu diseño",
    descripcion: "Selecciona el diseño que más te guste de nuestro catálogo o personalízalo a tu gusto."
  },
  {
    imagen: img2,
    titulo: "Toma de medidas",
    descripcion: "Te guiamos para que tomes tus medidas correctamente y el vestido quede perfecto."
  },
  {
    imagen: img3,
    titulo: "Proceso de confección",
    descripcion: "Nuestro equipo confecciona tu vestido con materiales de alta calidad y atención al detalle."
  },
  {
    imagen: img4,
    titulo: "Entrega",
    descripcion: "Recibe tu vestido en la puerta de tu casa, listo para lucirlo en tu evento especial."
  }
];

const catalog = [
  {
    imagen: Promocion,
    titulo: "Vestidos de Promoción",
    descripcion: "Elegantes y modernos vestidos para que luzcas espectacular en tu noche de promoción.",
    caracteristicas: [
      "Variedad de estilos y colores",
      "Materiales de alta calidad",
      "Diseños personalizados"
    ],
    botonTexto: "Consultar precio"
  },
  {
    imagen: Bautizo,
    titulo: "Vestidos de Bautizo",
    descripcion: "Vestidos adorables y cómodos para que tu bebé luzca hermoso en su bautizo.",
    caracteristicas: [
      "Diseños tiernos y elegantes",
      "Materiales suaves y transpirables",
      "Opciones personalizadas"
    ],
    botonTexto: "Consultar precio"
  },
  {
    imagen: PrimeraComunion,
    titulo: "Vestidos de Primera Comunión",
    descripcion: "Vestidos clásicos y delicados para que tu hija luzca hermosa en su día especial.",
    caracteristicas: [
      "Diseños elegantes y atemporales",
      "Materiales suaves y cómodos",
      "Opciones personalizadas"
    ],
    botonTexto: "Consultar precio"
  }
];    

export default pasos ;
export { catalog };


