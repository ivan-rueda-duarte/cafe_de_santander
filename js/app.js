// Lógica principal de la tienda: lee CAFES y PROVINCIAS (js/data.js), renderiza el
// resumen por provincia, el catálogo con filtros combinables (provincia + marca,
// guardados en la URL), el modal de detalle y el carrito.

const ROAST_SCALE = {
    'Claro': 1,
    'Medio claro': 2,
    'Medio': 3,
    'Medio oscuro': 4,
    'Oscuro': 5
};

const DEFAULT_COLOR = '#6f625a';

// "Guanentá" → "guanenta", "Café San Gil" → "cafe-san-gil"
function slugify(text) {
    return text
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

class CoffeeShop {
    constructor() {
        this.cafes = CAFES;
        this.provincias = PROVINCIAS;
        this.filters = { provincia: 'all', marca: 'all' };
        this.currentSort = 'featured';
        this.filteredCafes = [...this.cafes];
        this.cart = [];            // [{ cafe, qty }]
        this.lastFocus = null;
        this.init();
    }

    init() {
        this.readFiltersFromUrl();
        this.renderHero();
        this.renderProvinceChips();
        this.renderBrandFilter();
        this.renderCart();
        this.setupEventListeners();
        this.update();
        this.setupScrollEffects();
        document.getElementById('year').textContent = new Date().getFullYear();
    }

    // ---------- Utilidades ----------

    // Provincias en el orden de PROVINCIAS, más "Por verificar" si algún café la tiene.
    getProvinceKeys() {
        const keys = Object.keys(this.provincias);
        if (this.cafes.some(c => !keys.includes(c.provincia))) {
            keys.push(PROVINCIA_POR_VERIFICAR);
        }
        return keys;
    }

    getProvincia(key) {
        return this.provincias[key] || { nombre: key, slug: slugify(key), color: DEFAULT_COLOR, descripcion: '' };
    }

    getMarcas() {
        return [...new Set(this.cafes.map(c => c.marca))].sort((a, b) => a.localeCompare(b, 'es'));
    }

    formatPrice(price) {
        return `$${price.toLocaleString('es-CO')}`;
    }

    formatPriceRange(cafes) {
        if (cafes.length === 0) return 'Sin precios aún';
        const prices = cafes.map(c => c.precio_cop);
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        return min === max ? this.formatPrice(min) : `${this.formatPrice(min)} – ${this.formatPrice(max)}`;
    }

    countLabel(n) {
        return `${n} ${n === 1 ? 'café' : 'cafés'}`;
    }

    presentacionLabel(cafe) {
        return cafe.presentacion_g ? `Bolsa de ${cafe.presentacion_g} g` : 'Bolsa de café';
    }

    shortName(cafe) {
        return cafe.nombre.replace(/^Café\s+/i, '');
    }

    renderVisual(cafe) {
        if (cafe.imagen) {
            return `<img class="product__img" src="${cafe.imagen}" alt="${cafe.nombre}" loading="lazy">`;
        }
        return `
            <div class="bag">
                <span class="bag__brand">De Santander</span>
                <span class="bag__name">${this.shortName(cafe)}</span>
                <span class="bag__band">${cafe.provincia}</span>
                <span class="bag__meta">${cafe.altura_msnm} m s. n. m.<br>${cafe.variedad}</span>
            </div>
        `;
    }

    renderRoast(level) {
        const value = ROAST_SCALE[level] || 3;
        return `<span class="roast" aria-label="Tueste ${level}">${
            [1, 2, 3, 4, 5].map(i => `<i class="${i <= value ? 'on' : ''}"></i>`).join('')
        }</span>`;
    }

    // ---------- URL ----------

    readFiltersFromUrl() {
        const params = new URLSearchParams(window.location.search);

        const provinciaSlug = params.get('provincia');
        const provinciaKey = this.getProvinceKeys().find(k => this.getProvincia(k).slug === provinciaSlug);
        if (provinciaKey) this.filters.provincia = provinciaKey;

        const marcaSlug = params.get('marca');
        const marca = this.getMarcas().find(m => slugify(m) === marcaSlug);
        if (marca) this.filters.marca = marca;
    }

    writeFiltersToUrl() {
        const params = new URLSearchParams(window.location.search);
        const { provincia, marca } = this.filters;

        if (provincia === 'all') params.delete('provincia');
        else params.set('provincia', this.getProvincia(provincia).slug);

        if (marca === 'all') params.delete('marca');
        else params.set('marca', slugify(marca));

        const query = params.toString();
        const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
        try {
            history.replaceState(null, '', url);
        } catch (e) {
            // Algunos navegadores no permiten cambiar la URL al abrir el archivo con file://
        }
    }

    // ---------- Hero ----------

    renderHero() {
        const provinciasCount = new Set(this.cafes.map(c => c.provincia)).size;
        const altitudes = this.cafes.map(c => c.altura_msnm);
        const scores = this.cafes.map(c => c.puntaje_cata);

        document.querySelector('[data-stat="origins"]').textContent =
            `${provinciasCount} provincias`;
        document.querySelector('[data-stat="altitude"]').textContent =
            `${Math.min(...altitudes).toLocaleString('es-CO')}–${Math.max(...altitudes).toLocaleString('es-CO')} m`;
        document.querySelector('[data-stat="cupping"]').textContent =
            `${Math.min(...scores)}–${Math.max(...scores)} pts`;

        const featured = [...this.cafes].sort((a, b) => b.puntaje_cata - a.puntaje_cata)[0];
        document.querySelector('[data-featured="name"]').textContent = featured.nombre;
        document.querySelector('[data-featured="meta"]').textContent =
            `${featured.municipio} · ${this.getProvincia(featured.provincia).nombre}`;
        document.querySelector('[data-featured="score"]').innerHTML = `${featured.puntaje_cata}<small>/100</small>`;
        document.querySelector('[data-featured="cta"]').addEventListener('click', () => this.openModal(featured));
    }

    // ---------- Resumen por provincia ----------

    renderSummary() {
        const container = document.getElementById('provinceSummary');
        container.innerHTML = '';

        this.getProvinceKeys().forEach(key => {
            const provincia = this.getProvincia(key);
            const cafes = this.cafes.filter(c => c.provincia === key);
            const municipios = [...new Set(cafes.map(c => c.municipio))];
            const active = this.filters.provincia === key;

            const card = document.createElement('button');
            card.type = 'button';
            card.className = `province-card${active ? ' active' : ''}${cafes.length === 0 ? ' province-card--empty' : ''}`;
            card.style.setProperty('--region-color', provincia.color);
            card.setAttribute('aria-pressed', active);
            card.innerHTML = `
                <span class="province-card__head">
                    <span class="chip__dot"></span>
                    <strong>${provincia.nombre}</strong>
                </span>
                <span class="province-card__stats">
                    <span>${this.countLabel(cafes.length)}</span>
                    <span>${this.formatPriceRange(cafes)}</span>
                </span>
                <span class="province-card__desc">${provincia.descripcion}</span>
                ${municipios.length ? `<span class="province-card__towns">Municipios: ${municipios.join(', ')}</span>` : ''}
            `;
            card.addEventListener('click', () => this.setFilter('provincia', active ? 'all' : key));
            container.appendChild(card);
        });
    }

    // ---------- Filtros ----------

    renderProvinceChips() {
        const container = document.getElementById('regionFilters');
        document.querySelector('[data-count="all"]').textContent = this.cafes.length;

        container.innerHTML = '';
        this.getProvinceKeys().forEach(key => {
            const provincia = this.getProvincia(key);
            const count = this.cafes.filter(c => c.provincia === key).length;

            const btn = document.createElement('button');
            btn.className = 'chip';
            btn.type = 'button';
            btn.dataset.provincia = key;
            btn.setAttribute('aria-pressed', 'false');
            btn.style.setProperty('--chip-color', provincia.color);
            btn.innerHTML = `<span class="chip__dot"></span>${key}<span class="chip__count">${count}</span>`;
            btn.addEventListener('click', () => this.setFilter('provincia', key));
            container.appendChild(btn);
        });
    }

    renderBrandFilter() {
        const select = document.getElementById('marcaSelect');
        select.innerHTML = '<option value="all">Todas las marcas</option>' +
            this.getMarcas().map(m => `<option value="${m}">${m}</option>`).join('');
    }

    setFilter(type, value) {
        this.filters[type] = value;
        this.update();
    }

    clearFilters() {
        this.filters = { provincia: 'all', marca: 'all' };
        this.update();
    }

    setSort(sort) {
        this.currentSort = sort;
        this.update();
    }

    // Aplica filtros y orden, y sincroniza la interfaz y la URL.
    update() {
        const { provincia, marca } = this.filters;

        const list = this.cafes.filter(c =>
            (provincia === 'all' || c.provincia === provincia) &&
            (marca === 'all' || c.marca === marca)
        );

        const sorters = {
            'featured': () => 0,
            'cupping': (a, b) => b.puntaje_cata - a.puntaje_cata,
            'price-asc': (a, b) => a.precio_cop - b.precio_cop,
            'price-desc': (a, b) => b.precio_cop - a.precio_cop,
            'altitude': (a, b) => b.altura_msnm - a.altura_msnm
        };
        this.filteredCafes = list.sort(sorters[this.currentSort] || sorters.featured);

        // Estado de los controles
        const allBtn = document.getElementById('showAllBtn');
        allBtn.classList.toggle('active', provincia === 'all');
        allBtn.setAttribute('aria-pressed', provincia === 'all');
        document.querySelectorAll('#regionFilters .chip').forEach(btn => {
            const active = btn.dataset.provincia === provincia;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active);
        });
        document.getElementById('marcaSelect').value = marca;

        this.renderSummary();
        this.renderBrands();
        this.writeFiltersToUrl();
        this.revealActiveFilter();
    }

    // En celular los chips y el resumen se desplazan en horizontal: deja visible el activo.
    revealActiveFilter() {
        [
            ['.region-filters', '.chip.active'],
            ['#provinceSummary', '.province-card.active']
        ].forEach(([containerSel, itemSel]) => {
            const container = document.querySelector(containerSel);
            const item = container.querySelector(itemSel);
            if (container.scrollWidth <= container.clientWidth) return;
            container.scrollLeft = item ? item.offsetLeft - container.offsetLeft - 20 : 0;
        });
    }

    // ---------- Catálogo ----------

    resultsLabel(n) {
        const { provincia, marca } = this.filters;
        let text = this.countLabel(n);
        if (marca !== 'all') text += ` de ${marca}`;
        if (provincia !== 'all') text += ` en ${provincia}`;
        return text;
    }

    emptyLabel() {
        const { provincia, marca } = this.filters;
        if (marca !== 'all' && provincia !== 'all') {
            return `No encontramos cafés de ${marca} en ${provincia}.`;
        }
        if (provincia !== 'all') {
            return `Todavía no tenemos cafés de la provincia ${provincia}.`;
        }
        return 'No encontramos cafés con estos filtros.';
    }

    renderBrands() {
        const container = document.getElementById('brandsContainer');
        const count = this.filteredCafes.length;
        container.innerHTML = '';

        document.getElementById('resultsCount').textContent = this.resultsLabel(count);

        if (count === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <p class="empty-state__title">${this.emptyLabel()}</p>
                    <p>Prueba con otra provincia o marca.</p>
                    <button type="button" class="btn btn--ghost" id="clearFiltersBtn">Ver todos los cafés</button>
                </div>
            `;
            document.getElementById('clearFiltersBtn').addEventListener('click', () => this.clearFilters());
            return;
        }

        this.filteredCafes.forEach((cafe, i) => {
            const card = this.createBrandCard(cafe);
            card.style.animationDelay = `${i * 70}ms`;
            container.appendChild(card);
        });
    }

    createBrandCard(cafe) {
        const provincia = this.getProvincia(cafe.provincia);
        const article = document.createElement('article');
        article.className = `product${cafe.disponible ? '' : ' product--soldout'}`;
        article.style.setProperty('--region-color', provincia.color);
        article.innerHTML = `
            <div class="product__visual" role="button" tabindex="0" aria-label="Ver ficha de ${cafe.nombre}">
                <span class="product__region">${cafe.provincia}</span>
                <span class="product__score glass">${cafe.disponible ? `${cafe.puntaje_cata} pts` : 'Agotado'}</span>
                ${this.renderVisual(cafe)}
            </div>
            <div class="product__body">
                <span class="product__origin">${cafe.municipio}, Santander${cafe.finca ? ` · Finca ${cafe.finca}` : ''}</span>
                <h3 class="product__name">${cafe.nombre}</h3>
                <p class="product__desc">${cafe.descripcion_corta}</p>
                <div class="tags">
                    ${cafe.perfil_taza.map(nota => `<span class="tag">${nota}</span>`).join('')}
                </div>
                <div class="product__specs">
                    <div>Altura<strong>${cafe.altura_msnm.toLocaleString('es-CO')} m</strong></div>
                    <div>Variedad<strong>${cafe.variedad}</strong></div>
                    <div>Tueste${this.renderRoast(cafe.tueste)}</div>
                </div>
                <div class="product__foot">
                    <p class="price">${this.formatPrice(cafe.precio_cop)}<small>${this.presentacionLabel(cafe)}</small></p>
                    <div class="product__actions">
                        <button class="icon-btn view-btn" type="button" aria-label="Ver detalles de ${cafe.nombre}">
                            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>
                        </button>
                        <button class="btn btn--primary btn--small add-btn" type="button" ${cafe.disponible ? '' : 'disabled'}>
                            ${cafe.disponible ? 'Agregar' : 'Agotado'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        const visual = article.querySelector('.product__visual');
        visual.addEventListener('click', () => this.openModal(cafe));
        visual.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.openModal(cafe);
            }
        });
        article.querySelector('.view-btn').addEventListener('click', () => this.openModal(cafe));
        article.querySelector('.add-btn').addEventListener('click', () => this.addToCart(cafe));

        return article;
    }

    // ---------- Modal ----------

    openModal(cafe) {
        const provincia = this.getProvincia(cafe.provincia);
        const modalBody = document.getElementById('modalBody');

        const specs = [
            ['Municipio', cafe.municipio],
            ['Provincia', provincia.nombre],
            cafe.finca && ['Finca', cafe.finca],
            ['Altura del cultivo', `${cafe.altura_msnm.toLocaleString('es-CO')} m s. n. m.`],
            ['Variedad', cafe.variedad],
            ['Proceso', cafe.proceso],
            cafe.presentacion_g && ['Presentación', `${cafe.presentacion_g} g`],
            ['Tueste', `${cafe.tueste} ${this.renderRoast(cafe.tueste)}`]
        ].filter(Boolean);

        modalBody.innerHTML = `
            <div class="detail" style="--region-color: ${provincia.color}">
                <div class="detail__visual">${this.renderVisual(cafe)}</div>
                <div class="detail__body">
                    <h2 id="modalTitle">${cafe.nombre}</h2>
                    <p class="detail__origin">${cafe.municipio} · ${provincia.nombre}</p>

                    <div class="modal-section">
                        <h3>Historia</h3>
                        <p>${cafe.historia}</p>
                    </div>

                    <div class="modal-section">
                        <h3>Origen</h3>
                        <p>${cafe.origen} ${provincia.descripcion === 'Descripción por completar.' ? '' : provincia.descripcion}</p>
                    </div>

                    <div class="modal-section">
                        <h3>Ficha técnica</h3>
                        <div class="spec-grid">
                            ${specs.map(([label, value]) => `<div class="spec"><span>${label}</span><strong>${value}</strong></div>`).join('')}
                        </div>
                    </div>

                    <div class="modal-section">
                        <h3>Perfil de taza</h3>
                        <div class="tags">
                            ${cafe.perfil_taza.map(nota => `<span class="tag">${nota}</span>`).join('')}
                        </div>
                    </div>

                    <div class="modal-section">
                        <h3>Puntaje de cata</h3>
                        <div class="cupping">
                            <div class="cupping__bar"><span style="width: ${cafe.puntaje_cata}%"></span></div>
                            <span class="score">${cafe.puntaje_cata}<small>/100</small></span>
                        </div>
                    </div>

                    <div class="detail__buy">
                        <p class="price">${this.formatPrice(cafe.precio_cop)}<small>${this.presentacionLabel(cafe)}</small></p>
                        <button class="btn btn--primary add-to-cart-btn" type="button" ${cafe.disponible ? '' : 'disabled'}>
                            ${cafe.disponible ? 'Agregar al carrito' : 'Agotado'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        modalBody.querySelector('.add-to-cart-btn').addEventListener('click', () => {
            this.addToCart(cafe);
            this.closeModal();
        });

        this.lastFocus = document.activeElement;
        const modal = document.getElementById('brandModal');
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        modal.querySelector('.modal-content').scrollTop = 0;
        document.getElementById('closeModal').focus();
    }

    closeModal() {
        const modal = document.getElementById('brandModal');
        if (!modal.classList.contains('open')) return;

        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (this.lastFocus) this.lastFocus.focus();
    }

    // ---------- Carrito ----------

    addToCart(cafe) {
        if (!cafe.disponible) return;

        const item = this.cart.find(i => i.cafe.id === cafe.id);
        if (item) {
            item.qty += 1;
        } else {
            this.cart.push({ cafe, qty: 1 });
        }

        this.renderCart();
        this.showToast(`${cafe.nombre} agregado al carrito`);

        // Animación de feedback
        const cartCount = document.getElementById('cartCount');
        cartCount.classList.remove('bump');
        void cartCount.offsetWidth;
        cartCount.classList.add('bump');
    }

    changeQty(cafeId, delta) {
        const item = this.cart.find(i => i.cafe.id === cafeId);
        if (!item) return;

        item.qty += delta;
        if (item.qty <= 0) {
            this.cart = this.cart.filter(i => i.cafe.id !== cafeId);
        }
        this.renderCart();
    }

    renderCart() {
        const list = document.getElementById('cartItems');
        const totalItems = this.cart.reduce((sum, i) => sum + i.qty, 0);
        const total = this.cart.reduce((sum, i) => sum + i.qty * i.cafe.precio_cop, 0);

        document.getElementById('cartCount').textContent = totalItems;
        document.getElementById('cartTotal').textContent = this.formatPrice(total);
        document.getElementById('checkoutBtn').disabled = totalItems === 0;

        if (this.cart.length === 0) {
            list.innerHTML = '<li class="drawer__empty">Tu carrito está vacío.<br>Explora nuestros cafés de origen.</li>';
            return;
        }

        list.innerHTML = '';
        this.cart.forEach(({ cafe, qty }) => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.style.setProperty('--region-color', this.getProvincia(cafe.provincia).color);
            li.innerHTML = `
                <div>
                    <p class="cart-item__name">${cafe.nombre}</p>
                    <p class="cart-item__meta">${cafe.municipio} · ${this.formatPrice(cafe.precio_cop)} c/u</p>
                    <div class="qty">
                        <button type="button" data-delta="-1" aria-label="Quitar uno">−</button>
                        <span>${qty}</span>
                        <button type="button" data-delta="1" aria-label="Agregar uno">+</button>
                    </div>
                </div>
                <p class="cart-item__price">${this.formatPrice(cafe.precio_cop * qty)}</p>
            `;
            li.querySelectorAll('[data-delta]').forEach(btn => {
                btn.addEventListener('click', () => this.changeQty(cafe.id, Number(btn.dataset.delta)));
            });
            list.appendChild(li);
        });
    }

    openCart() {
        this.lastFocus = document.activeElement;
        document.getElementById('cartOverlay').hidden = false;
        const drawer = document.getElementById('cartDrawer');
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        document.getElementById('closeCart').focus();
    }

    closeCart() {
        const drawer = document.getElementById('cartDrawer');
        if (!drawer.classList.contains('open')) return;

        document.getElementById('cartOverlay').hidden = true;
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (this.lastFocus) this.lastFocus.focus();
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    }

    // ---------- Eventos ----------

    setupEventListeners() {
        // Filtros y orden
        document.getElementById('showAllBtn').addEventListener('click', () => this.setFilter('provincia', 'all'));
        document.getElementById('marcaSelect').addEventListener('change', (e) => this.setFilter('marca', e.target.value));
        document.getElementById('sortSelect').addEventListener('change', (e) => this.setSort(e.target.value));

        // Modal: botón de cerrar y clic en el fondo
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('brandModal').addEventListener('click', (e) => {
            if (e.target.id === 'brandModal') this.closeModal();
        });

        // Carrito
        document.getElementById('cartBtn').addEventListener('click', () => this.openCart());
        document.getElementById('closeCart').addEventListener('click', () => this.closeCart());
        document.getElementById('cartOverlay').addEventListener('click', () => this.closeCart());
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.showToast('El pago en línea estará disponible muy pronto');
        });

        // Escape cierra lo que esté abierto
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeCart();
            }
        });
    }

    setupScrollEffects() {
        // Cabecera translúcida al hacer scroll
        const header = document.getElementById('siteHeader');
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Aparición suave de secciones
        if (!('IntersectionObserver' in window)) return;

        const targets = document.querySelectorAll(
            '.value, .section-head, .story__copy, .process__step, .cta-band__inner'
        );
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        targets.forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 4) * 80}ms`;
            observer.observe(el);
        });
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.shop = new CoffeeShop();
});
