const openNav = document.querySelector(".open-btn");
const closeNav = document.querySelector(".close-btn");
const menu = document.querySelector(".nav-list");

const productData = {
  "la-cima": {
    name: "La Cima",
    province: "García Rovira",
    price: "$24.000",
    weight: "250g",
    image: "./images/la_cima.png",
    description: "Una marca de café especial cultivada en la provincia de García Rovira, reconocida por su acidez brillante, cuerpo limpio y notas cítricas.",
    thumbnails: ["./images/cascada_del_guane.png", "./images/finca_el_roble.png", "./images/martinez.png", "./images/cumbre_andina.png"],
    techSheet: [
      { label: "Historia de la marca", value: "Nace de una familia de productores que transforma el café en una expresión de identidad y territorio." },
      { label: "Origen", value: "Vereda La Cumbre, García Rovira, Santander." },
      { label: "Altura del cultivo", value: "1.700 a 1.900 msnm." },
      { label: "Proceso de lavado", value: "Lavado tradicional con fermentación controlada para resaltar claridad y dulzor." },
      { label: "Notas y sabores", value: "Cítricos, miel de panela, caramelo y flor blanca." },
      { label: "Variedad", value: "Castillo y Colombia." },
      { label: "Calificación de la taza", value: "88/100." },
      { label: "Tostión", value: "Media, para resaltar la acidez delicada." }
    ]
  },
  "cascada-del-guane": {
    name: "Cascada del Guane",
    province: "Comunera",
    price: "$28.000",
    weight: "250g",
    image: "./images/cascada_del_guane.png",
    description: "Un café de montaña con perfil dulce, cuerpo sedoso y notas de fruta roja, panela y flor de café.",
    thumbnails: ["./images/la_cima.png", "./images/finca_el_roble.png", "./images/martinez.png", "./images/cumbre_andina.png"],
    techSheet: [
      { label: "Historia de la marca", value: "Surge de pequeños productores que trabajan el café con enfoque ambiental y comunitario." },
      { label: "Origen", value: "Zona de montaña de la provincia Comunera, Santander." },
      { label: "Altura del cultivo", value: "1.500 a 1.800 msnm." },
      { label: "Proceso", value: "Honey con fermentación controlada para intensificar dulzor y complejidad." },
      { label: "Notas y sabores", value: "Frutos rojos, panela, cacao y flor de café." },
      { label: "Variedad", value: "Caturra y Typica." },
      { label: "Calificación de la taza", value: "90/100." },
      { label: "Tostión", value: "Media-alta, para resaltar cuerpo y aromáticos." }
    ]
  },
  "finca-el-roble": {
    name: "Finca El Roble",
    province: "Vélez",
    price: "$26.000",
    weight: "250g",
    image: "./images/finca_el_roble.png",
    description: "Esta marca destaca por su equilibrio, profundidad y un perfil de taza que combina frutas maduras con cacao suave.",
    thumbnails: ["./images/la_cima.png", "./images/cascada_del_guane.png", "./images/martinez.png", "./images/cumbre_andina.png"],
    techSheet: [
      { label: "Historia de la marca", value: "Una finca familiar que ha consolidado un proceso de calidad para exportar su café de forma responsable." },
      { label: "Origen", value: "Vélez, Santander." },
      { label: "Altura del cultivo", value: "1.600 a 1.850 msnm." },
      { label: "Proceso", value: "Natural, resaltando la frutalidad y la textura mielada." },
      { label: "Notas y sabores", value: "Cereza, cacao, almendra y miel." },
      { label: "Variedad", value: "Castillo y Bourbon." },
      { label: "Calificación de la taza", value: "89/100." },
      { label: "Tostión", value: "Media, para equilibrar dulzor y acidez." }
    ]
  },
  "casa-martinez": {
    name: "Casa Martínez",
    province: "Pinchote",
    price: "$22.000",
    weight: "250g",
    image: "./images/martinez.png",
    description: "Café de origen único, 100% colombiano y certificado como orgánico. Se cultiva bajo la sombra de bosques nativos, ofreciendo un perfil de taza limpio y balanceado con aroma pronunciado, acidez media y cuerpo medio.",
    thumbnails: ["./images/la_cima.png", "./images/cascada_del_guane.png", "./images/finca_el_roble.png", "./images/cumbre_andina.png"],
    techSheet: [
      { label: "Historia de la marca", value: "Comenzó en el año 2003 como un proyecto familiar cuando cinco hermanos compraron la finca El Tulipán para buscar tranquilidad. Con el tiempo y gracias al acompañamiento de la Federación Nacional de Cafeteros, se capacitaron para transformar este espacio en un emprendimiento sostenible y respetuoso con el medio ambiente, creando su marca propia como un legado para las nuevas generaciones." },
      { label: "Origen", value: "Finca El Tulipán, municipio de Pinchote, Santander, Colombia." },
      { label: "Altura del cultivo", value: "1.615 msnm." },
      { label: "Proceso", value: "Recolección y selección manual; despulpado y lavado mecánico; secado solar. El cultivo destaca por ser orgánico y desarrollado bajo sombra." },
      { label: "Notas y sabores", value: "Fragancia melosa, caramelo, chocolate, exquisitas notas herbales y ligeras sensaciones cítricas." },
      { label: "Variedad", value: "Castillo (Coffea Arabica)." },
      { label: "Calificación de la taza", value: "93/100" },
      { label: "Tostión", value: "Media." }
    ]
  },
  "cumbre-andina": {
    name: "Cumbre Andina",
    province: "Mértica",
    price: "$30.000",
    weight: "250g",
    image: "./images/cumbre_andina.png",
    description: "Un café de gran cuerpo y final largo, con un perfil complejo de especias, frutos secos y cacao intenso.",
    thumbnails: ["./images/la_cima.png", "./images/cascada_del_guane.png", "./images/finca_el_roble.png", "./images/martinez.png"],
    techSheet: [
      { label: "Historia de la marca", value: "Representa la unión de productores de Mértica que promocionan su café con identidad propia." },
      { label: "Origen", value: "Mértica, Santander." },
      { label: "Altura del cultivo", value: "1.650 a 1.900 msnm." },
      { label: "Proceso", value: "Lavado y fermentación lenta para desarrollar profundidad y equilibrio." },
      { label: "Notas y sabores", value: "Canela, nuez, cacao y frutas secas." },
      { label: "Variedad", value: "Typica y Caturra." },
      { label: "Calificación de la taza", value: "91/100." },
      { label: "Tostión", value: "Media-alta, para explotar cuerpo y final largo." }
    ]
  }
};

if (openNav) {
  const menuLeft = menu ? menu.getBoundingClientRect().left : 0;
  openNav.addEventListener("click", () => {
    if (menuLeft < 0) {
      menu.classList.add("show");
    }
  });
}

if (closeNav) {
  const menuLeft = menu ? menu.getBoundingClientRect().left : 0;
  closeNav.addEventListener("click", () => {
    if (menuLeft < 0) {
      menu.classList.remove("show");
    }
  });
}

// Fixed Nav
const navBar = document.querySelector(".nav");
const navHeight = navBar ? navBar.getBoundingClientRect().height : 0;
window.addEventListener("scroll", () => {
  const scrollHeight = window.pageYOffset;
  if (navBar) {
    if (scrollHeight > navHeight) {
      navBar.classList.add("fix-nav");
    } else {
      navBar.classList.remove("fix-nav");
    }
  }
});

// Scroll To
const links = [...document.querySelectorAll(".scroll-link")];
links.map(link => {
  if (!link) return;
  link.addEventListener("click", e => {
    e.preventDefault();

    const id = e.target.getAttribute("href").slice(1);

    const element = document.getElementById(id);
    const fixNav = navBar.classList.contains("fix-nav");
    let position = element.offsetTop - navHeight;

    window.scrollTo({
      top: position,
      left: 0,
    });

    if (navBar) {
      navBar.classList.remove("show");
    }
    if (menu) {
      menu.classList.remove("show");
    }
    document.body.classList.remove("show");
  });
});

const detailPage = document.querySelector(".product-detail");
if (detailPage) {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("product") || "la-cima";
  const selectedProduct = productData[slug] || productData["la-cima"];

  document.title = `Ficha técnica | ${selectedProduct.name}`;

  const mainImage = document.querySelector("#detail-main-image");
  const originEl = document.querySelector("#detail-origin");
  const titleEl = document.querySelector("#detail-title");
  const priceEl = document.querySelector("#detail-price");
  const descriptionEl = document.querySelector("#detail-description");
  const techListEl = document.querySelector("#detail-tech-list");
  const thumbnailImages = [...document.querySelectorAll(".thumbnail img")];

  if (mainImage) {
    mainImage.src = selectedProduct.image;
    mainImage.alt = selectedProduct.name;
  }

  if (originEl) {
    originEl.textContent = `Marcas / ${selectedProduct.province}`;
  }

  if (titleEl) {
    titleEl.textContent = selectedProduct.name;
  }

  if (priceEl) {
    priceEl.textContent = `${selectedProduct.price} / ${selectedProduct.weight}`;
  }

  if (descriptionEl) {
    descriptionEl.textContent = selectedProduct.description;
  }

  if (techListEl) {
    techListEl.innerHTML = selectedProduct.techSheet
      .map(item => `<li><strong>${item.label}:</strong> ${item.value}</li>`)
      .join("");
  }

  thumbnailImages.forEach((thumb, index) => {
    if (selectedProduct.thumbnails[index]) {
      thumb.src = selectedProduct.thumbnails[index];
      thumb.alt = selectedProduct.name;
    }
  });
}
