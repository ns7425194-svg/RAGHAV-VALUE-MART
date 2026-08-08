"use strict";

/* =========================================================
   RAGHAV VALUE MART
   PART 2B — PRODUCT ENGINE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const productGrid =
        document.querySelector("#productGrid");

    const searchInput =
        document.querySelector("#searchInput");

    const categoryContainer =
        document.querySelector("#categoryContainer");

    const sortSelect =
        document.querySelector("#sortProducts");

    const productCount =
        document.querySelector("#productCount");

    const quickViewModal =
        document.querySelector("#quickViewModal");

    const quickViewContent =
        document.querySelector("#quickViewContent");


    /* =====================================================
       STATE
    ===================================================== */

    let currentProducts =
        [...RVM_PRODUCTS];

    let currentCategory =
        "all";

    let currentSearch =
        "";

    let currentSort =
        "default";


    /* =====================================================
       FORMAT MONEY
    ===================================================== */

    function money(value) {

        return new Intl.NumberFormat(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        ).format(
            Number(value) || 0
        );

    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       CATEGORY UI
    ===================================================== */

    function renderCategories() {

        if (!categoryContainer) {
            return;
        }

        categoryContainer.innerHTML =
            RVM_CATEGORIES.map(category => {

                const active =
                    currentCategory === category.id
                        ? "active"
                        : "";

                return `

                    <button
                        class="category-chip ${active}"
                        data-category="${escapeHTML(category.id)}"
                    >

                        <i
                            class="fas ${escapeHTML(category.icon)}"
                        ></i>

                        <span>
                            ${escapeHTML(category.name)}
                        </span>

                    </button>

                `;

            }).join("");


        categoryContainer
            .querySelectorAll(".category-chip")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        currentCategory =
                            button.dataset.category;

                        renderCategories();

                        applyFilters();

                        scrollToProducts();

                    }
                );

            });

    }


    /* =====================================================
       PRODUCT CARD
    ===================================================== */

    function createProductCard(product) {

        const discount =
            product.discount ||
            calculateDiscount(
                product.oldPrice,
                product.price
            );


        const badge =
            product.badge
                ? `
                    <span class="product-badge">
                        ${escapeHTML(product.badge)}
                    </span>
                  `
                : "";


        return `

            <article
                class="product-card"
                data-product-id="${escapeHTML(product.id)}"
            >

                <div class="product-image-wrap">

                    ${badge}

                    <button
                        class="product-wishlist"
                        type="button"
                        data-wishlist="${escapeHTML(product.id)}"
                        aria-label="Add to wishlist"
                    >

                        <i class="far fa-heart"></i>

                    </button>


                    <img
                        class="product-image"
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >


                    <div class="product-hover-actions">

                        <button
                            type="button"
                            class="quick-view-btn"
                            data-quick-view="${escapeHTML(product.id)}"
                        >

                            <i class="fas fa-eye"></i>

                            Quick View

                        </button>

                    </div>

                </div>


                <div class="product-card-body">

                    <div class="product-category">

                        ${escapeHTML(product.category)}

                    </div>


                    <h3 class="product-title">

                        ${escapeHTML(product.name)}

                    </h3>


                    <div class="product-rating">

                        <span class="stars">

                            ${createStars(
                                product.rating
                            )}

                        </span>

                        <span class="rating-number">

                            ${Number(product.rating).toFixed(1)}

                        </span>

                        <span class="review-count">

                            (${Number(product.reviews || 0)})

                        </span>

                    </div>


                    <div class="product-price-row">

                        <div>

                            <span class="product-price">

                                ${money(product.price)}

                            </span>


                            ${
                                product.oldPrice
                                    ? `
                                        <span class="product-old-price">

                                            ${money(
                                                product.oldPrice
                                            )}

                                        </span>
                                      `
                                    : ""
                            }

                        </div>


                        ${
                            discount > 0
                                ? `
                                    <span class="product-discount">

                                        ${discount}% OFF

                                    </span>
                                  `
                                : ""
                        }

                    </div>


                    <button
                        type="button"
                        class="add-to-cart-btn"
                        data-add-cart="${escapeHTML(product.id)}"
                    >

                        <i class="fas fa-cart-plus"></i>

                        Add to Cart

                    </button>

                </div>

            </article>

        `;

    }


    /* =====================================================
       STAR SYSTEM
    ===================================================== */

    function createStars(rating) {

        const value =
            Number(rating) || 0;

        const rounded =
            Math.round(value);

        let html = "";

        for (
            let i = 1;
            i <= 5;
            i++
        ) {

            if (i <= rounded) {

                html +=
                    `<i class="fas fa-star"></i>`;

            } else {

                html +=
                    `<i class="far fa-star"></i>`;

            }

        }

        return html;

    }


    /* =====================================================
       RENDER PRODUCTS
    ===================================================== */

    function renderProducts(products) {

        if (!productGrid) {
            return;
        }


        if (!products.length) {

            productGrid.innerHTML = `

                <div class="empty-products">

                    <div class="empty-products-icon">

                        <i class="fas fa-search"></i>

                    </div>

                    <h3>
                        No products found
                    </h3>

                    <p>
                        Try another search or category.
                    </p>

                    <button
                        type="button"
                        id="clearProductFilters"
                        class="clear-filter-btn"
                    >

                        Show All Products

                    </button>

                </div>

            `;


            const clearButton =
                document.querySelector(
                    "#clearProductFilters"
                );


            clearButton?.addEventListener(
                "click",
                () => {

                    currentCategory = "all";
                    currentSearch = "";
                    currentSort = "default";

                    if (searchInput) {
                        searchInput.value = "";
                    }

                    if (sortSelect) {
                        sortSelect.value =
                            "default";
                    }

                    renderCategories();
                    applyFilters();

                }
            );


            updateProductCount(0);

            return;

        }


        productGrid.innerHTML =
            products
                .map(createProductCard)
                .join("");


        updateProductCount(
            products.length
        );


        attachProductEvents();

    }


    /* =====================================================
       PRODUCT EVENTS
    ===================================================== */

    function attachProductEvents() {

        /* ADD TO CART */

        document
            .querySelectorAll(
                "[data-add-cart]"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const id =
                            button.dataset.addCart;

                        addProductToCart(id);

                    }
                );

            });


        /* QUICK VIEW */

        document
            .querySelectorAll(
                "[data-quick-view]"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        openQuickView(
                            button.dataset.quickView
                        );

                    }
                );

            });


        /* WISHLIST */

        document
            .querySelectorAll(
                "[data-wishlist]"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        toggleWishlist(
                            button.dataset.wishlist,
                            button
                        );

                    }
                );

            });


        /* IMAGE FALLBACK */

        document
            .querySelectorAll(
                ".product-image"
            )
            .forEach(image => {

                image.addEventListener(
                    "error",
                    () => {

                        image.src =
                            "https://via.placeholder.com/600x600?text=Raghav+Value+Mart";

                    }
                );

            });

    }


    /* =====================================================
       ADD PRODUCT TO CART
    ===================================================== */

    function addProductToCart(id) {

        const product =
            getProductById(id);


        if (!product) {
            return;
        }


        /*
         * Compatible with the existing cart.js.
         */

        if (
            typeof window.addToCart ===
            "function"
        ) {

            window.addToCart(
                product
            );

        }

        else if (
            typeof window.addItemToCart ===
            "function"
        ) {

            window.addItemToCart(
                product
            );

        }

        else {

            /*
             * Fallback local cart.
             */

            let cart =
                JSON.parse(
                    localStorage.getItem(
                        "rvm_cart"
                    )
                ) || [];


            const existing =
                cart.find(
                    item =>
                        item.id === product.id
                );


            if (existing) {

                existing.quantity =
                    Number(
                        existing.quantity || 1
                    ) + 1;

            }

            else {

                cart.push({

                    ...product,

                    quantity: 1

                });

            }


            localStorage.setItem(
                "rvm_cart",
                JSON.stringify(cart)
            );

        }


        animateAddButton(id);

        showNotification(
            `${product.name} added to cart 🛒`
        );

    }


    /* =====================================================
       BUTTON ANIMATION
    ===================================================== */

    function animateAddButton(id) {

        const button =
            document.querySelector(
                `[data-add-cart="${id}"]`
            );


        if (!button) {
            return;
        }


        const original =
            button.innerHTML;


        button.innerHTML = `

            <i class="fas fa-check"></i>

            Added!

        `;


        button.classList.add(
            "added"
        );


        setTimeout(
            () => {

                button.innerHTML =
                    original;

                button.classList.remove(
                    "added"
                );

            },
            1300
        );

    }


    /* =====================================================
       SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            event => {

                currentSearch =
                    event.target.value;

                applyFilters();

            }
        );

    }


    /* =====================================================
       SORT
    ===================================================== */

    if (sortSelect) {

        sortSelect.addEventListener(
            "change",
            event => {

                currentSort =
                    event.target.value;

                applyFilters();

            }
        );

    }


    /* =====================================================
       FILTER ENGINE
    ===================================================== */

    function applyFilters() {

        let products =
            [...RVM_PRODUCTS];


        /* CATEGORY */

        if (
            currentCategory !== "all"
        ) {

            products =
                products.filter(
                    product =>
                        product.category ===
                        currentCategory
                );

        }


        /* SEARCH */

        if (
            currentSearch.trim()
        ) {

            const search =
                currentSearch
                    .trim()
                    .toLowerCase();


            products =
                products.filter(
                    product => {

                        return (

                            product.name
                                .toLowerCase()
                                .includes(search)

                            ||

                            product.category
                                .toLowerCase()
                                .includes(search)

                            ||

                            product.subcategory
                                .toLowerCase()
                                .includes(search)

                            ||

                            product.description
                                .toLowerCase()
                                .includes(search)

                        );

                    }
                );

        }


        /* SORT */

        switch (
            currentSort
        ) {

            case "price-low":

                products.sort(
                    (
                        a,
                        b
                    ) =>
                        a.price -
                        b.price
                );

                break;


            case "price-high":

                products.sort(
                    (
                        a,
                        b
                    ) =>
                        b.price -
                        a.price
                );

                break;


            case "rating":

                products.sort(
                    (
                        a,
                        b
                    ) =>
                        b.rating -
                        a.rating
                );

                break;


            case "discount":

                products.sort(
                    (
                        a,
                        b
                    ) =>
                        b.discount -
                        a.discount
                );

                break;


            case "newest":

                products =
                    products.reverse();

                break;


            case "default":

            default:

                break;

        }


        currentProducts =
            products;


        renderProducts(
            products
        );

    }


    /* =====================================================
       PRODUCT COUNT
    ===================================================== */

    function updateProductCount(
        count
    ) {

        if (!productCount) {
            return;
        }


        productCount.textContent =
            `${count} ${
                count === 1
                    ? "product"
                    : "products"
            }`;

    }


    /* =====================================================
       QUICK VIEW
    ===================================================== */

    function openQuickView(id) {

        const product =
            getProductById(id);


        if (
            !product ||
            !quickViewModal ||
            !quickViewContent
        ) {

            return;

        }


        quickViewContent.innerHTML = `

            <div class="quick-view-image">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                >

            </div>


            <div class="quick-view-details">

                <span class="quick-view-category">

                    ${escapeHTML(
                        product.category
                    )}

                </span>


                <h2>

                    ${escapeHTML(
                        product.name
                    )}

                </h2>


                <div class="quick-view-rating">

                    <span class="stars">

                        ${createStars(
                            product.rating
                        )}

                    </span>

                    <strong>
                        ${product.rating}
                    </strong>

                    <span>
                        ${product.reviews} reviews
                    </span>

                </div>


                <p class="quick-view-description">

                    ${escapeHTML(
                        product.description
                    )}

                </p>


                <div class="quick-view-price">

                    <strong>

                        ${money(
                            product.price
                        )}

                    </strong>


                    ${
                        product.oldPrice
                            ? `
                                <del>
                                    ${money(
                                        product.oldPrice
                                    )}
                                </del>
                              `
                            : ""
                    }


                    ${
                        product.discount
                            ? `
                                <span>
                                    ${product.discount}% OFF
                                </span>
                              `
                            : ""
                    }

                </div>


                <div class="quick-view-meta">

                    <div>

                        <i class="fas fa-circle-check"></i>

                        Genuine Product

                    </div>

                    <div>

                        <i class="fas fa-truck-fast"></i>

                        Fast Delivery

                    </div>

                    <div>

                        <i class="fas fa-shield-halved"></i>

                        Secure Shopping

                    </div>

                </div>


                <button
                    type="button"
                    class="quick-add-btn"
                    data-quick-add="${escapeHTML(product.id)}"
                >

                    <i class="fas fa-cart-plus"></i>

                    Add To Cart

                </button>

            </div>

        `;


        quickViewModal.classList.add(
            "active"
        );


        document.body.classList.add(
            "modal-open"
        );


        quickViewContent
            .querySelector(
                "[data-quick-add]"
            )
            ?.addEventListener(
                "click",
                () => {

                    addProductToCart(
                        product.id
                    );

                    closeQuickView();

                }
            );

    }


    /* =====================================================
       CLOSE QUICK VIEW
    ===================================================== */

    function closeQuickView() {

        if (!quickViewModal) {
            return;
        }


        quickViewModal.classList.remove(
            "active"
        );


        document.body.classList.remove(
            "modal-open"
        );

    }


    document
        .querySelectorAll(
            "[data-close-modal]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                closeQuickView
            );

        });


    if (quickViewModal) {

        quickViewModal.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    quickViewModal
                ) {

                    closeQuickView();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeQuickView();

            }

        }
    );


    /* =====================================================
       WISHLIST
    ===================================================== */

    function getWishlist() {

        return JSON.parse(
            localStorage.getItem(
                "rvm_wishlist"
            )
        ) || [];

    }


    function toggleWishlist(
        id,
        button
    ) {

        let wishlist =
            getWishlist();


        const index =
            wishlist.indexOf(id);


        if (index === -1) {

            wishlist.push(id);

            button.classList.add(
                "active"
            );


            button.innerHTML =
                `<i class="fas fa-heart"></i>`;


            showNotification(
                "Added to wishlist ❤️"
            );

        }

        else {

            wishlist.splice(
                index,
                1
            );


            button.classList.remove(
                "active"
            );


            button.innerHTML =
                `<i class="far fa-heart"></i>`;


            showNotification(
                "Removed from wishlist"
            );

        }


        localStorage.setItem(
            "rvm_wishlist",
            JSON.stringify(wishlist)
        );

    }


    /* =====================================================
       RESTORE WISHLIST
    ===================================================== */

    function restoreWishlist() {

        const wishlist =
            getWishlist();


        wishlist.forEach(
            id => {

                const button =
                    document.querySelector(
                        `[data-wishlist="${id}"]`
                    );


                if (!button) {
                    return;
                }


                button.classList.add(
                    "active"
                );


                button.innerHTML =
                    `<i class="fas fa-heart"></i>`;

            }
        );

    }


    /* =====================================================
       NOTIFICATION
    ===================================================== */

    function showNotification(
        message
    ) {

        let notification =
            document.querySelector(
                "#rvmNotification"
            );


        if (!notification) {

            notification =
                document.createElement(
                    "div"
                );


            notification.id =
                "rvmNotification";


            notification.innerHTML = `

                <i class="fas fa-circle-check"></i>

                <span></span>

            `;


            document.body.appendChild(
                notification
            );


            Object.assign(
                notification.style,
                {

                    position: "fixed",

                    right: "20px",

                    bottom: "20px",

                    zIndex: "99999",

                    display: "flex",

                    alignItems: "center",

                    gap: "10px",

                    padding:
                        "14px 18px",

                    background:
                        "#0b1f3a",

                    color: "#fff",

                    borderRadius:
                        "12px",

                    fontSize: "13px",

                    fontWeight: "700",

                    boxShadow:
                        "0 15px 40px rgba(0,0,0,.2)",

                    transform:
                        "translateY(100px)",

                    opacity: "0",

                    transition:
                        "all .3s ease"

                }

            );

        }


        notification
            .querySelector(
                "span"
            )
            .textContent =
            message;


        requestAnimationFrame(
            () => {

                notification.style.opacity =
                    "1";

                notification.style.transform =
                    "translateY(0)";

            }
        );


        clearTimeout(
            notification._timer
        );


        notification._timer =
            setTimeout(
                () => {

                    notification.style.opacity =
                        "0";

                    notification.style.transform =
                        "translateY(100px)";

                },
                2200
            );

    }


    /* =====================================================
       SCROLL TO PRODUCTS
    ===================================================== */

    function scrollToProducts() {

        const section =
            document.querySelector(
                "#productsSection"
            );


        if (!section) {
            return;
        }


        const top =
            section.getBoundingClientRect()
                .top +
            window.scrollY -
            80;


        window.scrollTo({

            top,

            behavior: "smooth"

        });

    }


    /* =====================================================
       EXTERNAL API
    ===================================================== */

    window.RVMProductEngine = {

        getCurrentProducts:
            () => [...currentProducts],

        refresh:
            applyFilters,

        search:
            query => {

                currentSearch =
                    query || "";

                applyFilters();

            },

        category:
            category => {

                currentCategory =
                    category || "all";

                renderCategories();

                applyFilters();

            }

    };


    /* =====================================================
       INITIALIZE
    ===================================================== */

    renderCategories();

    applyFilters();

    restoreWishlist();


    console.log(
        "%c RVM PRODUCT ENGINE ACTIVE ",
        "background:#ff7a00;color:#fff;font-weight:800;padding:8px 12px;border-radius:6px;"
    );

});