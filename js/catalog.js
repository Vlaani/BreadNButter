document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("catalog-products"),
        filters = document.getElementById("category-filters"),
        search = document.getElementById("catalog-search"),
        empty = document.getElementById("empty-state"),
        count = document.getElementById("results-count");
    let category = new URLSearchParams(location.search).get("category") || "Все товары";
    if (!PRODUCT_CATEGORIES.includes(category)) category = "Все товары";
    const normalize = s => String(s || "").toLocaleLowerCase("ru").replace(/ё/g, "е").replace(/-/g, "").trim();
    filters.innerHTML = PRODUCT_CATEGORIES.map(c => `<button class="filter-chip ${c === category ? "selected" : ""}" data-category="${c}">${c}</button>`).join("");

    function render() {
        const q = normalize(search.value);
        const found = PRODUCTS.filter(p => (category === "Все товары" || p.category === category) && (!q || normalize(p.name + " " + p.description + " " + p.category).includes(q)));
        grid.innerHTML = found.map(BB.card).join("");
        count.textContent = `Найдено: ${found.length}`;
        empty.classList.toggle("hidden", found.length !== 0);
        grid.classList.toggle("hidden", found.length === 0);
    }
    filters.addEventListener("click", e => {
        const b = e.target.closest("[data-category]");
        if (!b) return;
        category = b.dataset.category;
        filters.querySelectorAll("button").forEach(x => x.classList.toggle("selected", x === b));
        trackEvent("filter_select", {
            item_category: category
        });
        render();
    });
    let last = "";
    search.addEventListener("input", () => {
        render();
        const v = normalize(search.value);
        if (v && v !== last) {
            trackEvent("search", {
                search_term: v
            });
            last = v;
        }
    });
    document.getElementById("reset-filters").addEventListener("click", () => {
        search.value = "";
        category = "Все товары";
        filters.querySelectorAll("button").forEach(x => x.classList.toggle("selected", x.dataset.category === category));
        render();
    });
    trackEvent("view_item_list", {
        item_list_name: "Каталог",
        items: PRODUCTS.map(p => ({
            item_id: p.id,
            item_name: p.name,
            item_category: p.category,
            price: p.price
        }))
    });
    if (new URLSearchParams(location.search).has("category")) {
        filters.querySelector(`[data-category="${CSS.escape(category)}"]`)?.scrollIntoView({
            block: "nearest",
            inline: "center"
        });
    }
    render();
});