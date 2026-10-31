// =========================================================
// Datos de la tienda De Santander
// =========================================================

// Provincias de Santander. La clave es la que aparece en la tabla de municipios
// y en la URL (?provincia=<slug>). `descripcion` es el texto corto (2 líneas)
// que se ve en el resumen sobre el catálogo: edítalo libremente.
const PROVINCIAS = {
  "Comunera": {
    nombre: "Provincia Comunera",
    slug: "comunera",
    color: "#2f5d46",
    descripcion: "Cuna de la Revolución de los Comuneros de 1781, con Socorro y Oiba. Cafés dulces y equilibrados, con notas de cacao, caramelo y frutos rojos."
  },
  "García Rovira": {
    nombre: "Provincia de García Rovira",
    slug: "garcia-rovira",
    color: "#3e6a7a",
    descripcion: "Montañas altas de la cordillera Oriental, con Málaga como capital. Cafés suaves y delicados, de perfil floral y dulzor a miel."
  },
  "Guanentá": {
    nombre: "Provincia de Guanentá",
    slug: "guanenta",
    color: "#b4532a",
    descripcion: "Tierra de cañones y pueblos de piedra como San Gil y Barichara. Cafés aromáticos, de acidez brillante, con notas cítricas, florales y especiadas."
  },
  "Mares": {
    nombre: "Provincia de Mares",
    slug: "mares",
    color: "#2a7a8c",
    descripcion: "Descripción por completar."
  },
  "Metropolitana": {
    nombre: "Provincia Metropolitana",
    slug: "metropolitana",
    color: "#a0742e",
    descripcion: "Descripción por completar."
  },
  "Soto Norte": {
    nombre: "Provincia de Soto Norte",
    slug: "soto-norte",
    color: "#556b2f",
    descripcion: "Descripción por completar."
  },
  "Vélez": {
    nombre: "Provincia de Vélez",
    slug: "velez",
    color: "#8b4c6a",
    descripcion: "Descripción por completar."
  }
};

// Tabla de correspondencia municipio → provincia.
// Es parcial: incluye los municipios de nuestros cafés y otros conocidos de cada
// provincia. Un municipio que no esté aquí queda como "Por verificar".
// Antes de agregar uno nuevo, confírmalo con la división oficial del departamento.
const MUNICIPIO_PROVINCIA = {
  // Comunera
  "Socorro": "Comunera",
  "Oiba": "Comunera",
  // García Rovira
  "Málaga": "García Rovira",
  "Capitanejo": "García Rovira",
  // Guanentá
  "San Gil": "Guanentá",
  "Barichara": "Guanentá",
  "Charalá": "Guanentá",
  "Curití": "Guanentá",
  "Mogotes": "Guanentá",
  // Mares
  "Barrancabermeja": "Mares",
  "Puerto Wilches": "Mares",
  "San Vicente de Chucurí": "Mares",
  // Metropolitana
  "Bucaramanga": "Metropolitana",
  "Floridablanca": "Metropolitana",
  "Girón": "Metropolitana",
  "Piedecuesta": "Metropolitana",
  // Soto Norte
  "Matanza": "Soto Norte",
  "Suratá": "Soto Norte",
  "California": "Soto Norte",
  "Vetas": "Soto Norte",
  // Vélez
  "Vélez": "Vélez",
  "Barbosa": "Vélez",
  "Puente Nacional": "Vélez"
};

const PROVINCIA_POR_VERIFICAR = "Por verificar";

// Catálogo. `provincia` no se escribe a mano: se completa abajo a partir del
// municipio usando MUNICIPIO_PROVINCIA.
//
// Campos sin dato todavía (la página los oculta mientras estén vacíos):
//   finca: ""            → nombre de la finca
//   presentacion_g: null → gramos de la bolsa, ej. 500
//   imagen: ""           → ruta de la foto, ej. "assets/images/barichara.jpg"
//   disponible: true     → false muestra "Agotado" y desactiva la compra
const CAFES = [
  {
    id: 1,
    nombre: "Café Altura de Socorro",
    marca: "Café Altura de Socorro",
    municipio: "Socorro",
    finca: "",
    altura_msnm: 1800,
    variedad: "Caturra",
    proceso: "Lavado tradicional",
    perfil_taza: ["Caramelo", "Cacao", "Frutos rojos"],
    presentacion_g: null,
    precio_cop: 42000,
    imagen: "",
    disponible: true,
    descripcion_corta: "Café de especialidad con notas dulces y cuerpo equilibrado.",
    historia: "Cultivado por familias cafeteras de Socorro, con más de 30 años de tradición.",
    origen: "Municipio de Socorro, Santander.",
    tueste: "Medio",
    puntaje_cata: 88
  },
  {
    id: 2,
    nombre: "Café Barichara",
    marca: "Café Barichara",
    municipio: "Barichara",
    finca: "",
    altura_msnm: 1700,
    variedad: "Castillo",
    proceso: "Lavado controlado",
    perfil_taza: ["Naranja", "Miel", "Jazmín"],
    presentacion_g: null,
    precio_cop: 46000,
    imagen: "",
    disponible: true,
    descripcion_corta: "Café aromático, limpio y con una acidez muy elegante.",
    historia: "Producido en las montañas de Barichara, con enfoque en calidad y sostenibilidad.",
    origen: "Barichara, Santander.",
    tueste: "Medio claro",
    puntaje_cata: 90
  },
  {
    id: 3,
    nombre: "Café San Gil",
    marca: "Café San Gil",
    municipio: "San Gil",
    finca: "",
    altura_msnm: 1650,
    variedad: "Colombia",
    proceso: "Lavado",
    perfil_taza: ["Chocolate", "Nuez", "Especias"],
    presentacion_g: null,
    precio_cop: 39000,
    imagen: "",
    disponible: true,
    descripcion_corta: "Café con cuerpo intenso y una finalización muy persistente.",
    historia: "Una marca nacida en San Gil, destacada por su perfil fuerte y consistente.",
    origen: "San Gil, Santander.",
    tueste: "Medio oscuro",
    puntaje_cata: 86
  },
  {
    id: 4,
    nombre: "Café Málaga",
    marca: "Café Málaga",
    municipio: "Málaga",
    finca: "",
    altura_msnm: 1850,
    variedad: "Typica",
    proceso: "Lavado especial",
    perfil_taza: ["Floral", "Manzana", "Miel"],
    presentacion_g: null,
    precio_cop: 48000,
    imagen: "",
    disponible: true,
    descripcion_corta: "Café suave, floral y con excelente balance.",
    historia: "Cultivado en las alturas de Málaga, con un proceso cuidadoso desde la cosecha.",
    origen: "Málaga, Santander.",
    tueste: "Claro",
    puntaje_cata: 91
  },
  {
    id: 5,
    nombre: "Café Oiba",
    marca: "Café Oiba",
    municipio: "Oiba",
    finca: "",
    altura_msnm: 1750,
    variedad: "Bourbon",
    proceso: "Lavado premium",
    perfil_taza: ["Cereza", "Canela", "Cacao"],
    presentacion_g: null,
    precio_cop: 44000,
    imagen: "",
    disponible: true,
    descripcion_corta: "Café complejo, con notas frutales y un toque de especias.",
    historia: "Originario de Oiba, conocido por su perfil de alta calidad y buena estructura.",
    origen: "Oiba, Santander.",
    tueste: "Medio",
    puntaje_cata: 89
  }
];

// Asignar la provincia de cada café según su municipio.
CAFES.forEach(cafe => {
  cafe.provincia = MUNICIPIO_PROVINCIA[cafe.municipio] || PROVINCIA_POR_VERIFICAR;
});
