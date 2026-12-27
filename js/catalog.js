document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("catalog-products"),
        filters = document.getElementById("category-filters"),
        search = document.getElementById("catalog-search"),
        empty = document.getElementById("empty-state"),
        count = document.getElementById("results-count"),
        sideCart = document.getElementById("catalog-side-cart");

    let category = new URLSearchParams(location.search).get("category") || "Все товары";
    if (!PRODUCT_CATEGORIES.includes(category)) category = "Все товары";

    const normalize = s => String(s || "").toLocaleLowerCase("ru").replace(/ё/g, "е").replace(/-/g, "").trim();

    search.addEventListener("input", render);
    search.addEventListener("search", render);

    filters.innerHTML = PRODUCT_CATEGORIES.map(c => `<button class="filter-chip ${c === category ? "selected" : ""}" data-category="${c}">${c}</button>`).join("");

    filters.addEventListener("click", e => {
        const b = e.target.closest("[data-category]");
        if (!b) return;
        category = b.dataset.category;
        filters.querySelectorAll("button").forEach(x => x.classList.toggle("selected", x === b));
        trackEvent("filter_select", { item_category: category });
        render();
    });

    /* ---------- Price / Weight dual-range setup ---------- */
    const priceInputs = {
        min: document.getElementById("price-min"),
        max: document.getElementById("price-max")
    };
    const weightInputs = {
        min: document.getElementById("weight-min"),
        max: document.getElementById("weight-max")
    };

    const parseWeight = w => {
        const n = parseFloat(String(w).replace(",", "."));
        return Number.isFinite(n) ? n : 0;
    };
    const prices = PRODUCTS.map(p => Number(p.price) || 0);
    const weights = PRODUCTS.map(p => parseWeight(p.weight));

    const priceBounds = { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
    const weightBounds = { min: Math.floor(Math.min(...weights)), max: Math.ceil(Math.max(...weights)) };

    [priceInputs, weightInputs].forEach((pair, idx) => {
        const b = idx === 0 ? priceBounds : weightBounds;
        pair.min.min = b.min;
        pair.min.max = b.max;
        pair.min.value = b.min;
        pair.max.min = b.min;
        pair.max.max = b.max;
        pair.max.value = b.max;
    });

    function updateDualRange(container, inputs, output, bounds, format) {
        let lo = Number(inputs.min.value);
        let hi = Number(inputs.max.value);
        if (lo > hi) {
            if (document.activeElement === inputs.min) {
                lo = hi;
                inputs.min.value = lo;
            } else {
                hi = lo;
                inputs.max.value = hi;
            }
        }
        const span = bounds.max - bounds.min || 1;
        const leftPct = ((lo - bounds.min) / span) * 100;
        const rightPct = 100 - ((hi - bounds.min) / span) * 100;
        const fill = container.querySelector(".dual-range-fill");
        fill.style.left = leftPct + "%";
        fill.style.right = rightPct + "%";
        output.textContent = format(lo, hi);
        return { lo, hi };
    }

    const priceOutput = document.getElementById("price-range-output");
    const weightOutput = document.getElementById("weight-range-output");
    const priceRangeEl = document.getElementById("price-range");
    const weightRangeEl = document.getElementById("weight-range");

    function readPriceRange() {
        return updateDualRange(priceRangeEl, priceInputs, priceOutput, priceBounds,
            (lo, hi) => `${lo} – ${hi} ₽`);
    }
    function readWeightRange() {
        return updateDualRange(weightRangeEl, weightInputs, weightOutput, weightBounds,
            (lo, hi) => `${lo} – ${hi} г`);
    }

    readPriceRange();
    readWeightRange();

    let priceRange = { lo: priceBounds.min, hi: priceBounds.max };
    let weightRange = { lo: weightBounds.min, hi: weightBounds.max };

    function onRangeInput() {
        priceRange = readPriceRange();
        weightRange = readWeightRange();
        render();
    }



    [priceInputs.min, priceInputs.max, weightInputs.min, weightInputs.max].forEach(inp => {
        inp.addEventListener("input", onRangeInput);
    });

    /* ---------- Catalog rendering ---------- */
    function render() {
        const q = normalize(search.value);
        const found = PRODUCTS.filter(p => {
            if (category !== "Все товары" && p.category !== category) return false;
            if (q && !normalize(p.name + " " + p.description + " " + p.category).includes(q)) return false;
            const price = Number(p.price) || 0;
            if (price < priceRange.lo || price > priceRange.hi) return false;
            const w = parseWeight(p.weight);
            if (w < weightRange.lo || w > weightRange.hi) return false;
            return true;
        });
        grid.innerHTML = found.map(BB.card).join("");
        count.textContent = `Найдено: ${found.length}`;
        empty.classList.toggle("hidden", found.length !== 0);
        grid.classList.toggle("hidden", found.length === 0);
    }

    /* ---------- Side cart ---------- */
    function renderSideCart() {
        const cart = BB.readCart();
        const items = Object.entries(cart)
            .map(([id, q]) => ({ p: PRODUCTS.find(x => x.id === id), q }))
            .filter(x => x.p && x.q > 0);

        if (!items.length) {
            sideCart.innerHTML = `
              <div class="side-cart-head">
                <h2>Корзина</h2>
              </div>
              <div class="side-cart-empty">
                <div class="empty-cart-icon">✳</div>
                <p>Корзина пока пуста</p>
                <span>Самое время выбрать что-нибудь свежее.</span>
              </div>
            `;
            return;
        }

        const subtotal = BB.total(cart);
        const totalQty = items.reduce((s, x) => s + x.q, 0);

        sideCart.innerHTML = `
          <div class="side-cart-head">
            <h2>Корзина <span>(${totalQty})</span></h2>
          </div>
          <div class="side-cart-items">
            ${items.map(({ p, q }) => `
              <article class="cart-item side-cart-item">
                <img src="${p.image}" alt="${p.name}">
                <div class="cart-item-info">
                  <p class="product-category">${p.category} · ${p.weight}</p>
                  <h3>${p.name}</h3>
                  <strong>${BB.money(p.price * q)}</strong>
                </div>
                <div class="cart-item-actions">
                  <div class="qty-control">
                    <button data-side-cart-qty="-1" data-id="${p.id}" aria-label="Уменьшить">−</button>
                    <span>${q}</span>
                    <button data-side-cart-qty="1" data-id="${p.id}" aria-label="Увеличить">+</button>
                  </div>
                  <button class="remove-link" data-side-remove="${p.id}">Удалить</button>
                </div>
              </article>
            `).join("")}
          </div>
          <div class="side-cart-summary">
            <div><span>Товары</span><span>${BB.money(subtotal)}</span></div>
            <div class="side-cart-total"><strong>Итого</strong><strong>${BB.money(subtotal)}</strong></div>
          </div>
          <a class="button button-dark button-wide side-cart-link" href="cart.html">Перейти в корзину <span>↗</span></a>
        `;
    }

    /* ---------- Re-render one product card (after side-cart quantity change) ---------- */
    function refreshProductCard(id) {
        const cardEl = grid.querySelector(`[data-product-id="${CSS.escape(id)}"]`);
        if (!cardEl) return;
        const product = PRODUCTS.find(x => x.id === id);
        if (!product) return;
        const template = document.createElement("template");
        template.innerHTML = BB.card(product).trim();
        const fresh = template.content.firstElementChild;
        if (fresh) cardEl.replaceWith(fresh);
    }

    sideCart.addEventListener("click", e => {
        const q = e.target.closest("[data-side-cart-qty]");
        if (q) {
            const id = q.dataset.id;
            const n = (BB.readCart()[id] || 0) + Number(q.dataset.sideCartQty);
            BB.setQty(id, n);
            if (n === 0) BB.trackItem("remove_from_cart", id, 1);
            renderSideCart();
            refreshProductCard(id);
            return;
        }
        const rm = e.target.closest("[data-side-remove]");
        if (rm) {
            const id = rm.dataset.sideRemove;
            BB.trackItem("remove_from_cart", id, BB.readCart()[id] || 1);
            BB.setQty(id, 0);
            renderSideCart();
            refreshProductCard(id);
            return;
        }
    });

    /* ---------- Sync side cart when the catalog grid changes the cart ---------- */
    window.addEventListener("bb-cart-updated", () => {
        renderSideCart();
    });

    // initial paint
    renderSideCart();
    render();
});