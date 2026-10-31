# De Santander · Café de origen

The storefront for **De Santander**, a specialty-coffee brand with coffees from the provinces of Santander, Colombia. Visitors can browse the catalog, filter it by province of origin and by brand, open a detailed tasting sheet for each coffee and add coffees to a cart. The site's interface is in Spanish.

Built with plain HTML, CSS and JavaScript: no framework, no build step and no dependencies (except the Fraunces and Inter fonts from Google Fonts).

## Features

- **Home page:** a hero section with a value proposition, live stats and the top-rated coffee; a "why us" strip; the catalog; the brand story with the four-step process; a call-to-action band and a footer.
- **Catalog:** a card per coffee with an illustrated bag in its region's color, cupping score, flavor notes, altitude, variety, a five-dot roast scale and price in Colombian pesos.
- **Province summary:** above the catalog, one card per Santander province (Comunera, García Rovira, Guanentá, Mares, Metropolitana, Soto Norte, Vélez) with its number of coffees, price range, a short editable description and its municipalities. Clicking a card filters by that province.
- **Combined filters:** province chips (with an "All" option and counts, including provinces with 0 coffees) plus a brand selector. Both can be combined. The results line reads, for example, "2 cafés en Guanentá", and a clear message appears when nothing matches.
- **Shareable links:** the active filters are saved in the URL, e.g. `?provincia=guanenta&marca=cafe-barichara`. Opening that link applies them. Unknown values are ignored.
- **Sorting:** featured, cupping score, price (low to high or high to low) and altitude.
- **Tasting sheet modal:** history, origin, technical specs, flavor notes and a cupping-score bar, with an add-to-cart button.
- **Cart (prototype):** a side drawer with quantities and a total. It lives in memory only: a page reload empties it, and "Finalizar compra" only shows a "coming soon" message.
- **Design:** an earth, coffee-farm and roast palette, Fraunces and Inter fonts, a translucent "glass" header and cards, and subtle scroll animations (turned off for users who prefer reduced motion). Responsive from phones to desktop, with keyboard support (<kbd>Esc</kbd>, focus handling, skip link).

## Getting started

You don't need to install anything. Serve the folder with any static file server and open it in a browser:

```bash
cd coffee-santander-shop

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node
npx serve .
```

Then go to <http://localhost:8000>.

Because the data is loaded with a plain `<script>` tag (no `fetch()`), opening `index.html` directly from disk also works.

## Project structure

```
coffee-santander-shop/
├── index.html         # Page markup: header, hero, values, catalog, story, CTA, footer, modal, cart drawer
├── css/
│   └── styles.css     # All styles
├── js/
│   ├── data.js        # PROVINCIAS, MUNICIPIO_PROVINCIA and CAFES: the data the app uses
│   └── app.js         # CoffeeShop class: rendering, filtering, sorting, modal, cart
├── data/
│   └── brands.json    # Older dataset with a different schema (not loaded by the app)
├── assets/
│   ├── images/        # Product photos (empty for now)
│   └── icons/         # UI icons (empty for now)
└── README.md
```

## How it works

1. `index.html` loads `js/data.js` and then `js/app.js` as classic `<script>` tags.
2. `data.js` defines:
   - `PROVINCIAS`: name, URL slug, color and short description of each province
   - `MUNICIPIO_PROVINCIA`: the municipality → province table
   - `CAFES`: the catalog. Each coffee's `provincia` is filled in from its `municipio` using the table. A municipality missing from the table becomes `"Por verificar"`, which then gets its own chip and summary card.
3. When the DOM is ready, `app.js` creates `window.shop = new CoffeeShop()`, which:
   - reads `?provincia=` and `?marca=` from the URL (`readFiltersFromUrl`)
   - fills the hero stats and the top-rated coffee card (`renderHero`)
   - builds the province chips and the brand selector (`renderProvinceChips`, `renderBrandFilter`)
   - wires up filters, sorting, the modal, the cart drawer and <kbd>Esc</kbd> (`setupEventListeners`)
4. Every filter or sort change goes through `update()`. It filters and sorts `CAFES`, syncs the chips and selector, re-renders the province summary (`renderSummary`) and the grid (`renderBrands`), and writes the filters to the URL (`writeFiltersToUrl`).
5. `openModal(cafe)` fills `#modalBody`. `addToCart`, `changeQty` and `renderCart` manage the drawer.

Each province's `color` is passed to the markup as the `--region-color` (or `--chip-color`) CSS variable, so summary cards, chips, product cards and the modal take that province's color automatically.

The palette, fonts and spacing are CSS variables at the top of [css/styles.css](css/styles.css). Change them there to adjust the whole look.

## Adding a coffee

Add an object to the `CAFES` array in [js/data.js](js/data.js). Don't write `provincia`: it comes from `municipio`.

```js
{
  id: 6,                                   // unique number
  nombre: "Café Ejemplo",
  marca: "Café Ejemplo",                   // used by the brand filter
  municipio: "Socorro",                    // must exist in MUNICIPIO_PROVINCIA
  finca: "",                               // hidden while empty
  altura_msnm: 1750,
  variedad: "Caturra",
  proceso: "Lavado",
  perfil_taza: ["Panela", "Cacao"],        // shown as tags
  presentacion_g: null,                    // e.g. 500 → "Bolsa de 500 g"
  precio_cop: 45000,                       // shown as $45.000
  imagen: "",                              // e.g. "assets/images/ejemplo.jpg"; empty shows the illustrated bag
  disponible: true,                        // false shows "Agotado" and disables buying
  descripcion_corta: "Short text for the card.",
  historia: "Shown in the modal.",
  origen: "Socorro, Santander.",
  tueste: "Medio",                         // Claro, Medio claro, Medio, Medio oscuro, Oscuro
  puntaje_cata: 88                         // 0–100
}
```

If the municipality isn't in `MUNICIPIO_PROVINCIA`, add it there first, after checking it against the department's official list. The table is partial on purpose.

To edit a province's text in the summary, change its `descripcion` in `PROVINCIAS`. It is cut to two lines on screen.

> **Note:** `data/brands.json` is an older dataset that the app doesn't load. It uses a different schema and some of its entries are not from Santander. `js/data.js` is the source of truth.

## Roadmap

- Decide what to do with `data/brands.json` (migrate useful entries or delete it)
- A persistent cart (e.g. `localStorage`) and a checkout flow
- Real product photos (in `assets/images/`) in place of the illustrated bags
- Search
- More brands and municipalities

## Contributing

Issues and pull requests are welcome. Keep the project dependency-free unless there is a good reason not to, and check your changes in a browser through a local server.
