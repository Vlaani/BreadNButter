(() => {
    const KEY = "bb_cart";
    const read = () => {
        try {
            return JSON.parse(localStorage.getItem(KEY) || "{}")
        } catch {
            return {}
        }
    };
    const save = c => {
        localStorage.setItem(KEY, JSON.stringify(c));
        updateHeader();
        //BB.setQty(id, qty);
        window.dispatchEvent(new CustomEvent("bb-cart-updated"));
    };
    const money = n => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
    const total = c => Object.entries(c).reduce((s, [id, q]) => s + (window.PRODUCTS.find(p => p.id === id)?.price || 0) * q, 0);

    function updateHeader() {
        const c = read(),
            count = Object.values(c).reduce((a, b) => a + b, 0);
        document.querySelectorAll("[data-cart-count]").forEach(x => x.textContent = count);
        document.querySelectorAll("[data-cart-total]").forEach(x => x.textContent = money(total(c)));
    }

    function showToast(msg) {
        const t = document.getElementById("toast");
        if (!t) return;
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
    }

    function add(id) {
        const c = read();
        c[id] = (c[id] || 0) + 1;
        save(c);
        trackItem("add_to_cart", id, c[id]);
        showToast("Добавлено в корзину");
    }

    function setQty(id, q) {
        const c = read();
        if (q <= 0) delete c[id];
        else c[id] = q;
        save(c);
    }

    function trackItem(event, id, quantity) {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        trackEvent(event, {
            currency: "RUB",
            value: p.price * quantity,
            items: [{
                item_id: p.id,
                item_name: p.name,
                item_category: p.category,
                price: p.price,
                quantity
            }]
        });
    }

    function card(p) {
        const q = read()[p.id] || 0;
        return `<article class="product-card" data-product="${p.id}" data-product-id="${p.id}"><button class="product-image" data-open-product="${p.id}" aria-label="Подробнее: ${p.name}">${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}<img src="${p.image}" alt="${p.name}" loading="lazy"></button><div class="product-info"><div><p class="product-category">${p.category} · ${p.weight}</p><h3 style="margin: auto;"><button class="product-name" data-open-product="${p.id}">${p.name}</button></h3></div><div class="product-buy"><strong>${money(p.price)}</strong>${qtyControl(p.id, q)}</div></div></article>`;
    }

    function qtyControl(id, q) {
        return q ? `<div class="qty-control" data-qty-control="${id}"><button data-qty="-1" data-id="${id}" aria-label="Уменьшить">−</button><span>${q}</span><button data-qty="1" data-id="${id}" aria-label="Увеличить">+</button></div>` : `<button class="add-button btn-second-color btn-round" data-add="${id}">Добавить</button>`;
    }

    function openProduct(id) {
        const p = PRODUCTS.find(x => x.id === id),
            modal = document.getElementById("product-modal"),
            content = document.getElementById("modal-content");
        if (!p || !modal) return;
        trackEvent("select_item", {
            item_list_name: "Каталог",
            items: [{
                item_id: p.id,
                item_name: p.name,
                item_category: p.category,
                price: p.price
            }]
        });
        content.innerHTML = `<img class="modal-image" src="${p.image}" alt="${p.name}"><div class="modal-details"><p class="product-category">${p.category} · ${p.weight}</p><h2 id="modal-title">${p.name}</h2><p>${p.description}</p><div class="product-buy"><strong>${money(p.price)}</strong>${qtyControl(p.id, read()[p.id] || 0)}</div></div>`;
        content.style = 'display: contents;';
        modal.classList.remove("hidden");
    }

    function refreshCatalogCard(id) {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        document
            .querySelectorAll(`.product-card[data-product-id="${CSS.escape(id)}"]`)
            .forEach(cardEl => {
                // keep the card in place, only re-render its buy area if it exists
                const buy = cardEl.querySelector(".product-buy");
                if (buy) {
                    buy.innerHTML = `<strong>${money(p.price)}</strong>${qtyControl(id, read()[id] || 0)}`;
                } else {
                    cardEl.outerHTML = card(p);
                }
            });
    }

    function closeModal() {
        document.getElementById("product-modal")?.classList.add("hidden");
    }
    document.addEventListener("click", e => {
        const addBtn = e.target.closest("[data-add]");
        if (addBtn) {
            e.stopPropagation();
            const id = addBtn.dataset.add;
            add(id);

            const p = PRODUCTS.find(x => x.id === id);
            const inModal = addBtn.closest(".modal-details");

            if (inModal) {
                // modal is open: swap the button for the qty control inside the modal
                const next = read()[id] || 0;
                inModal.querySelector(".product-buy") &&
                    (inModal.querySelector(".product-buy").innerHTML =
                        `<strong>${money(p.price)}</strong>${qtyControl(id, next)}`);
            } else {
                const cardEl = addBtn.closest(".product-card");
                if (cardEl && p) cardEl.outerHTML = card(p);
            }

            // always refresh the card in the catalog grid (if visible)
            refreshCatalogCard(id);
            return;
        }
        const qty = e.target.closest("[data-qty]");
        if (qty) {
            e.stopPropagation();
            const id = qty.dataset.id,
                delta = Number(qty.dataset.qty),
                next = (read()[id] || 0) + delta;
            setQty(id, next);
            const c = qty.closest("[data-qty-control]");
            if (c) c.outerHTML = qtyControl(id, next);
            if (delta < 0 && next === 0) trackItem("remove_from_cart", id, 1);
            refreshCatalogCard(id);
            return;
        }
        const opener = e.target.closest("[data-open-product]");
        if (opener) {
            openProduct(opener.dataset.openProduct);
            return;
        }
        if (e.target.closest(".modal-close") || e.target.id === "product-modal") closeModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeModal();
    });
    window.BB = {
        readCart: read,
        saveCart: save,
        money,
        total,
        updateHeader,
        showToast,
        add,
        setQty,
        qtyControl,
        trackItem,
        card
    };
    document.addEventListener("DOMContentLoaded", () => {
        updateHeader();
        const toggle = document.querySelector(".menu-toggle");
        toggle?.addEventListener("click", () => document.querySelector(".main-nav")?.classList.toggle("nav-open"));
    });
})();