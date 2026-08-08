/* =========================================================
   RAGHAV VALUE MART
   PART 4C — PRODUCT DETAIL ENGINE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const mainImage =
        document.getElementById("mainProductImage");

    const thumbnails =
        document.getElementById("productThumbnails");

    const title =
        document.getElementById("detailTitle");

    const category =
        document.getElementById("detailCategory");

    const price =
        document.getElementById("detailPrice");

    const oldPrice =
        document.getElementById("detailOldPrice");

    const discount =
        document.getElementById("detailDiscount");

    const description =
        document.getElementById("detailDescription");

    const fullDescription =
        document.getElementById("fullDescription");

    const rating =
        document.getElementById("detailRating");

    const reviews =
        document.getElementById("detailReviews");

    const breadcrumb =
        document.getElementById("breadcrumbProduct");

    const badge =
        document.getElementById("productBadge");

    const quantityInput =
        document.getElementById("productQuantity");

    const quantityMinus =
        document.getElementById("quantityMinus");

    const quantityPlus =
        document.getElementById("quantityPlus");

    const addCartBtn =
        document.getElementById("detailAddCart");

    const buyNowBtn =
        document.getElementById("detailBuyNow");

    const wishlistBtn =
        document.getElementById("detailWishlist");

    const relatedGrid =
        document.getElementById("relatedProductsGrid");


    /* =====================================================
       GET PRODUCT ID
    ===================================================== */

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    const requestedId =
        urlParams.get("id");


    /* =====================================================
       FIND PRODUCT DATABASE
    ===================================================== */

    let productList = [];


    if (Array.isArray(window.products)) {

        productList = window.products;

    } else if (
        Array.isArray(window.productData)
    ) {

        productList = window.productData;

    } else if (
        Array.isArray(window.allProducts)
    ) {

        productList = window.allProducts;

    }


    /*
       Some products.js files use an object
       instead of an array.
    */

    if (
        !productList.length &&
        window.products &&
        typeof window.products === "object" &&
        !Array.isArray(window.products)
    ) {

        productList =
            Object.values(window.products);

    }


    /* =====================================================
       FIND CURRENT PRODUCT
    ===================================================== */

    let currentProduct = null;


    if (productList.length) {

        currentProduct =
            productList.find(product => {

                return String(
                    product.id
                ) === String(
                    requestedId
                );

            });

    }


    /*
       Fallback: first product when no ID exists.
       This keeps the sample page usable.
    */

    if (!currentProduct && productList.length) {

        currentProduct =
            productList[0];

    }


    /* =====================================================
       NORMALIZE PRODUCT DATA
    ===================================================== */

    function normalizeProduct(product) {

        if (!product) {
            return null;
        }


        const normalized = {

            id:
                product.id ??
                product.productId ??
                Date.now(),

            name:
                product.name ??
                product.title ??
                "Premium Product",

            category:
                product.category ??
                product.categoryName ??
                "Featured",

            price:
                Number(
                    product.price ??
                    product.salePrice ??
                    999
                ),

            oldPrice:
                Number(
                    product.oldPrice ??
                    product.originalPrice ??
                    product.comparePrice ??
                    product.price ??
                    999
                ),

            image:
                product.image ??
                product.imageUrl ??
                product.thumbnail ??
                "",

            description:
                product.description ??
                "Premium quality product from Raghav Value Mart.",

            rating:
                Number(
                    product.rating ??
                    4.8
                ),

            reviews:
                Number(
                    product.reviews ??
                    product.reviewCount ??
                    120
                ),

            badge:
                product.badge ??
                "SALE"

        };


        /*
           Normalize image gallery.
        */

        if (
            Array.isArray(product.images)
        ) {

            normalized.images =
                product.images.filter(Boolean);

        } else {

            normalized.images = [];

        }


        /*
           Make sure main image exists
           inside gallery.
        */

        if (
            normalized.image &&
            !normalized.images.includes(
                normalized.image
            )
        ) {

            normalized.images.unshift(
                normalized.image
            );

        }


        return normalized;

    }


    currentProduct =
        normalizeProduct(currentProduct);


    /* =====================================================
       ERROR PAGE
    ===================================================== */

    if (!currentProduct) {

        showProductError();

        return;

    }


    /* =====================================================
       RENDER PRODUCT
    ===================================================== */

    renderProduct(currentProduct);


    /* =====================================================
       RENDER FUNCTION
    ===================================================== */

    function renderProduct(product) {

        document.title =
            `${product.name} | Raghav Value Mart`;


        if (title) {
            title.textContent =
                product.name;
        }


        if (category) {
            category.textContent =
                product.category;
        }


        if (breadcrumb) {
            breadcrumb.textContent =
                product.name;
        }


        if (price) {
            price.textContent =
                formatPrice(product.price);
        }


        if (oldPrice) {

            if (
                product.oldPrice >
                product.price
            ) {

                oldPrice.textContent =
                    formatPrice(
                        product.oldPrice
                    );

                oldPrice.style.display =
                    "inline";

            } else {

                oldPrice.style.display =
                    "none";

            }

        }


        if (discount) {

            const percentage =
                calculateDiscount(
                    product.oldPrice,
                    product.price
                );


            if (percentage > 0) {

                discount.textContent =
                    `${percentage}% OFF`;

                discount.style.display =
                    "inline-flex";

            } else {

                discount.style.display =
                    "none";

            }

        }


        if (description) {
            description.textContent =
                product.description;
        }


        if (fullDescription) {
            fullDescription.textContent =
                product.description;
        }


        if (rating) {
            rating.textContent =
                product.rating.toFixed(1);
        }


        if (reviews) {
            reviews.textContent =
                `${product.reviews.toLocaleString("en-IN")} Reviews`;
        }


        if (badge) {
            badge.textContent =
                product.badge;
        }


        if (mainImage) {

            mainImage.src =
                product.image;

            mainImage.alt =
                product.name;

        }


        renderGallery(product);

        renderRelatedProducts(product);

        setupWishlist(product);

    }


    /* =====================================================
       FORMAT PRICE
    ===================================================== */

    function formatPrice(value) {

        return `₹${Number(value).toLocaleString(
            "en-IN"
        )}`;

    }


    /* =====================================================
       CALCULATE DISCOUNT
    ===================================================== */

    function calculateDiscount(
        original,
        current
    ) {

        if (
            !original ||
            original <= current
        ) {

            return 0;

        }


        return Math.round(
            ((original - current) /
                original) *
            100
        );

    }


    /* =====================================================
       PRODUCT GALLERY
    ===================================================== */

    function renderGallery(product) {

        if (!thumbnails) {
            return;
        }


        let images =
            product.images || [];


        if (!images.length) {

            images = [
                product.image
            ];

        }


        thumbnails.innerHTML = "";


        images.forEach(
            (image, index) => {

                if (!image) {
                    return;
                }


                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";

                button.className =
                    "product-thumbnail";


                if (index === 0) {

                    button.classList.add(
                        "active"
                    );

                }


                button.innerHTML = `
                    <img
                        src="${escapeAttribute(image)}"
                        alt="${escapeAttribute(product.name)} ${index + 1}"
                        loading="lazy"
                    >
                `;


                button.addEventListener(
                    "click",
                    () => {

                        changeMainImage(
                            image
                        );


                        thumbnails
                            .querySelectorAll(
                                ".product-thumbnail"
                            )
                            .forEach(
                                thumbnail =>
                                    thumbnail.classList.remove(
                                        "active"
                                    )
                            );


                        button.classList.add(
                            "active"
                        );

                    }
                );


                thumbnails.appendChild(
                    button
                );

            }
        );

    }


    /* =====================================================
       CHANGE MAIN IMAGE
    ===================================================== */

    function changeMainImage(image) {

        if (!mainImage) {
            return;
        }


        mainImage.style.opacity =
            "0";


        setTimeout(() => {

            mainImage.src =
                image;

            mainImage.style.opacity =
                "1";

        }, 130);

    }


    /* =====================================================
       QUANTITY SYSTEM
    ===================================================== */

    function getQuantity() {

        let quantity =
            parseInt(
                quantityInput?.value,
                10
            );


        if (
            Number.isNaN(quantity) ||
            quantity < 1
        ) {

            quantity = 1;

        }


        if (quantity > 20) {

            quantity = 20;

        }


        if (quantityInput) {

            quantityInput.value =
                quantity;

        }


        return quantity;

    }


    if (quantityMinus) {

        quantityMinus.addEventListener(
            "click",
            () => {

                const quantity =
                    getQuantity();


                if (quantity > 1) {

                    quantityInput.value =
                        quantity - 1;

                }

            }
        );

    }


    if (quantityPlus) {

        quantityPlus.addEventListener(
            "click",
            () => {

                const quantity =
                    getQuantity();


                if (quantity < 20) {

                    quantityInput.value =
                        quantity + 1;

                }

            }
        );

    }


    if (quantityInput) {

        quantityInput.addEventListener(
            "change",
            getQuantity
        );

    }


    /* =====================================================
       ADD TO CART
    ===================================================== */

    if (addCartBtn) {

        addCartBtn.addEventListener(
            "click",
            () => {

                const quantity =
                    getQuantity();


                const success =
                    addProductToCart(
                        currentProduct,
                        quantity
                    );


                if (success) {

                    showToast(
                        `${currentProduct.name} added to cart 🛒`
                    );


                    animateCartButton();

                }

            }
        );

    }


    /* =====================================================
       BUY NOW
    ===================================================== */

    if (buyNowBtn) {

        buyNowBtn.addEventListener(
            "click",
            () => {

                const quantity =
                    getQuantity();


                addProductToCart(
                    currentProduct,
                    quantity
                );


                /*
                   Save direct-buy product.
                */

                localStorage.setItem(
                    "rvm_buy_now",
                    JSON.stringify({
                        product:
                            currentProduct,
                        quantity:
                            quantity
                    })
                );


                window.location.href =
                    "checkout.html";

            }
        );

    }


    /* =====================================================
       ADD PRODUCT TO CART
    ===================================================== */

    function addProductToCart(
        product,
        quantity
    ) {

        /*
           Try existing cart.js API.
        */

        if (
            typeof window.addToCart ===
            "function"
        ) {

            try {

                window.addToCart(
                    product,
                    quantity
                );

                updateCartCount();

                return true;

            } catch (error) {

                console.warn(
                    "Existing addToCart failed:",
                    error
                );

            }

        }


        /*
           Local fallback cart.
        */

        let cart = [];


        try {

            cart =
                JSON.parse(
                    localStorage.getItem(
                        "rvm_cart"
                    )
                ) || [];

        } catch {

            cart = [];

        }


        const existingIndex =
            cart.findIndex(item =>
                String(
                    item.id
                ) === String(
                    product.id
                )
            );


        if (
            existingIndex !== -1
        ) {

            cart[existingIndex].quantity =
                Number(
                    cart[existingIndex].quantity ||
                    0
                ) + quantity;

        } else {

            cart.push({

                ...product,

                quantity:
                    quantity

            });

        }


        localStorage.setItem(
            "rvm_cart",
            JSON.stringify(cart)
        );


        updateCartCount();


        return true;

    }


    /* =====================================================
       CART COUNT
    ===================================================== */

    function updateCartCount() {

        const countElement =
            document.getElementById(
                "cartCount"
            );


        if (!countElement) {
            return;
        }


        let cart = [];


        try {

            cart =
                JSON.parse(
                    localStorage.getItem(
                        "rvm_cart"
                    )
                ) || [];

        } catch {

            cart = [];

        }


        const total =
            cart.reduce(
                (sum, item) =>
                    sum +
                    Number(
                        item.quantity || 1
                    ),
                0
            );


        countElement.textContent =
            total;

    }


    updateCartCount();


    /* =====================================================
       WISHLIST
    ===================================================== */

    function getWishlist() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    "rvm_wishlist"
                )
            ) || [];

        } catch {

            return [];

        }

    }


    function saveWishlist(
        wishlist
    ) {

        localStorage.setItem(
            "rvm_wishlist",
            JSON.stringify(
                wishlist
            )
        );

    }


    function setupWishlist(product) {

        if (!wishlistBtn) {
            return;
        }


        const wishlist =
            getWishlist();


        const exists =
            wishlist.some(
                item =>
                    String(item.id) ===
                    String(product.id)
            );


        updateWishlistButton(
            exists
        );


        wishlistBtn.addEventListener(
            "click",
            () => {

                toggleWishlist(product);

            }
        );

    }


    function toggleWishlist(product) {

        let wishlist =
            getWishlist();


        const index =
            wishlist.findIndex(
                item =>
                    String(item.id) ===
                    String(product.id)
            );


        if (index === -1) {

            wishlist.push(product);

            saveWishlist(wishlist);

            updateWishlistButton(true);

            showToast(
                "❤️ Added to wishlist"
            );

        } else {

            wishlist.splice(
                index,
                1
            );

            saveWishlist(wishlist);

            updateWishlistButton(false);

            showToast(
                "Removed from wishlist"
            );

        }


        updateWishlistCount();

    }


    function updateWishlistButton(
        active
    ) {

        if (!wishlistBtn) {
            return;
        }


        wishlistBtn.classList.toggle(
            "active",
            active
        );


        const icon =
            wishlistBtn.querySelector(
                "i"
            );


        if (!icon) {
            return;
        }


        icon.classList.toggle(
            "far",
            !active
        );

        icon.classList.toggle(
            "fas",
            active
        );

    }


    function updateWishlistCount() {

        const count =
            document.getElementById(
                "wishlistCount"
            );


        if (!count) {
            return;
        }


        count.textContent =
            getWishlist().length;

    }


    updateWishlistCount();


    /* =====================================================
       PRODUCT TABS
    ===================================================== */

    const tabs =
        document.querySelectorAll(
            ".product-tab"
        );


    const tabContents = {

        description:
            document.getElementById(
                "descriptionTab"
            ),

        reviews:
            document.getElementById(
                "reviewsTab"
            ),

        shipping:
            document.getElementById(
                "shippingTab"
            )

    };


    tabs.forEach(tab => {

        tab.addEventListener(
            "click",
            () => {

                const target =
                    tab.dataset.tab;


                tabs.forEach(item =>
                    item.classList.remove(
                        "active"
                    )
                );


                Object.values(
                    tabContents
                ).forEach(content => {

                    if (content) {

                        content.classList.remove(
                            "active"
                        );

                    }

                });


                tab.classList.add(
                    "active"
                );


                if (
                    tabContents[target]
                ) {

                    tabContents[target]
                        .classList.add(
                            "active"
                        );

                }

            }
        );

    });


    /* =====================================================
       RELATED PRODUCTS
    ===================================================== */

    function renderRelatedProducts(
        product
    ) {

        if (!relatedGrid) {
            return;
        }


        if (!productList.length) {

            relatedGrid.innerHTML =
                `
                <div class="product-error">
                    <i class="fas fa-box-open"></i>
                    <h2>No related products</h2>
                </div>
                `;

            return;

        }


        /*
           Prefer same category.
        */

        let related =
            productList.filter(item => {

                return (
                    String(item.id) !==
                    String(product.id)
                ) &&
                (
                    !item.category ||
                    String(
                        item.category
                    ).toLowerCase() ===
                    String(
                        product.category
                    ).toLowerCase()
                );

            });


        /*
           Fill remaining slots with
           other products.
        */

        if (related.length < 4) {

            const others =
                productList.filter(item =>
                    String(item.id) !==
                    String(product.id)
                );


            others.forEach(item => {

                if (
                    !related.some(
                        existing =>
                            String(
                                existing.id
                            ) === String(
                                item.id
                            )
                    )
                ) {

                    related.push(item);

                }

            });

        }


        related =
            related
                .slice(0, 4)
                .map(normalizeProduct);


        relatedGrid.innerHTML =
            related
                .map(
                    createRelatedCard
                )
                .join("");


        /*
           Add click events.
        */

        relatedGrid
            .querySelectorAll(
                "[data-related-id]"
            )
            .forEach(card => {

                card.addEventListener(
                    "click",
                    () => {

                        const id =
                            card.dataset.relatedId;


                        window.location.href =
                            `product.html?id=${encodeURIComponent(id)}`;

                    }
                );

            });

    }


    /* =====================================================
       RELATED CARD
    ===================================================== */

    function createRelatedCard(
        product
    ) {

        const image =
            product.image ||
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80";


        const productDiscount =
            calculateDiscount(
                product.oldPrice,
                product.price
            );


        return `

            <article
                class="product-card related-product-card"
                data-related-id="${escapeAttribute(product.id)}"
            >

                <div class="product-image-wrap">

                    ${
                        productDiscount > 0
                        ?
                        `
                        <span class="product-badge">
                            ${productDiscount}% OFF
                        </span>
                        `
                        :
                        ""
                    }

                    <img
                        class="product-image"
                        src="${escapeAttribute(image)}"
                        alt="${escapeAttribute(product.name)}"
                        loading="lazy"
                    >

                </div>


                <div class="product-card-body">

                    <div class="product-category">
                        ${escapeHTML(product.category)}
                    </div>


                    <h3 class="product-title">
                        ${escapeHTML(product.name)}
                    </h3>


                    <div class="product-price-row">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        ${
                            product.oldPrice >
                            product.price
                            ?
                            `
                            <del>
                                ${formatPrice(product.oldPrice)}
                            </del>
                            `
                            :
                            ""
                        }

                    </div>


                    <button
                        class="add-to-cart-btn related-add-cart"
                        type="button"
                    >

                        <i class="fas fa-shopping-bag"></i>

                        Add To Cart

                    </button>

                </div>

            </article>

        `;

    }


    /* =====================================================
       RELATED CARD BUTTONS
    ===================================================== */

    if (relatedGrid) {

        relatedGrid.addEventListener(
            "click",
            event => {

                const button =
                    event.target.closest(
                        ".related-add-cart"
                    );


                if (!button) {
                    return;
                }


                event.stopPropagation();


                const card =
                    button.closest(
                        "[data-related-id]"
                    );


                if (!card) {
                    return;
                }


                const id =
                    card.dataset.relatedId;


                const product =
                    productList.find(
                        item =>
                            String(
                                item.id
                            ) === String(id)
                    );


                if (!product) {
                    return;
                }


                addProductToCart(
                    normalizeProduct(
                        product
                    ),
                    1
                );


                showToast(
                    `${product.name || "Product"} added to cart 🛒`
                );

            }
        );

    }


    /* =====================================================
       CART NAV BUTTON
    ===================================================== */

    const cartButton =
        document.getElementById(
            "productCartBtn"
        );


    if (cartButton) {

        cartButton.addEventListener(
            "click",
            () => {

                if (
                    typeof window.openCart ===
                    "function"
                ) {

                    window.openCart();

                    return;

                }


                const drawer =
                    document.querySelector(
                        "#cartDrawer, .cart-drawer"
                    );


                if (drawer) {

                    drawer.classList.add(
                        "active"
                    );

                    drawer.classList.add(
                        "open"
                    );

                    return;

                }


                window.location.href =
                    "index.html";

            }
        );

    }


    /* =====================================================
       SEARCH NAV BUTTON
    ===================================================== */

    const searchButton =
        document.getElementById(
            "productSearchBtn"
        );


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            () => {

                window.location.href =
                    "index.html#productsSection";

            }
        );

    }


    /* =====================================================
       WISHLIST NAV BUTTON
    ===================================================== */

    const wishlistNav =
        document.getElementById(
            "productWishlistBtn"
        );


    if (wishlistNav) {

        wishlistNav.addEventListener(
            "click",
            () => {

                const count =
                    getWishlist().length;


                if (count > 0) {

                    showToast(
                        `❤️ ${count} item${count > 1 ? "s" : ""} in wishlist`
                    );

                } else {

                    showToast(
                        "❤️ Your wishlist is empty"
                    );

                }

            }
        );

    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const mobileButton =
        document.getElementById(
            "mobileMenuBtn"
        );

    const mobileMenu =
        document.getElementById(
            "mobileMenu"
        );


    if (
        mobileButton &&
        mobileMenu
    ) {

        mobileButton.addEventListener(
            "click",
            () => {

                mobileMenu.classList.toggle(
                    "open"
                );


                const icon =
                    mobileButton.querySelector(
                        "i"
                    );


                if (!icon) {
                    return;
                }


                const open =
                    mobileMenu.classList.contains(
                        "open"
                    );


                icon.classList.toggle(
                    "fa-bars",
                    !open
                );

                icon.classList.toggle(
                    "fa-times",
                    open
                );

            }
        );

    }


    /* =====================================================
       NAVBAR SCROLL
    ===================================================== */

    const navbar =
        document.getElementById(
            "mainNavbar"
        );


    if (navbar) {

        window.addEventListener(
            "scroll",
            () => {

                navbar.classList.toggle(
                    "scrolled",
                    window.scrollY > 30
                );

            }
        );

    }


    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(message) {

        let toast =
            document.getElementById(
                "productToast"
            );


        if (!toast) {

            toast =
                document.createElement(
                    "div"
                );

            toast.id =
                "productToast";

            toast.className =
                "product-toast";

            document.body.appendChild(
                toast
            );

        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        clearTimeout(
            toast._timer
        );


        toast._timer =
            setTimeout(() => {

                toast.classList.remove(
                    "show"
                );

            }, 2300);

    }


    /* =====================================================
       CART BUTTON ANIMATION
    ===================================================== */

    function animateCartButton() {

        const cart =
            document.getElementById(
                "productCartBtn"
            );


        if (!cart) {
            return;
        }


        cart.animate(
            [
                {
                    transform:
                        "scale(1)"
                },

                {
                    transform:
                        "scale(1.2)"
                },

                {
                    transform:
                        "scale(1)"
                }
            ],
            {
                duration: 450,
                easing:
                    "cubic-bezier(.2,.8,.2,1)"
            }
        );

    }


    /* =====================================================
       ERROR UI
    ===================================================== */

    function showProductError() {

        const container =
            document.getElementById(
                "productDetail"
            );


        if (!container) {
            return;
        }


        container.innerHTML = `

            <div class="product-error">

                <i class="fas fa-box-open"></i>

                <h2>
                    Product Not Found
                </h2>

                <p>
                    Sorry, this product is no longer
                    available.
                </p>

                <a href="index.html">
                    Continue Shopping
                </a>

            </div>

        `;

    }


    /* =====================================================
       HTML SECURITY HELPERS
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(
                /&/g,
                "&amp;"
            )
            .replace(
                /</g,
                "&lt;"
            )
            .replace(
                />/g,
                "&gt;"
            )
            .replace(
                /"/g,
                "&quot;"
            )
            .replace(
                /'/g,
                "&#039;"
            );

    }


    function escapeAttribute(value) {

        return escapeHTML(value);

    }


    /* =====================================================
       FINAL STATUS
    ===================================================== */

    console.log(
        "%c RAGHAV VALUE MART — PRODUCT ENGINE ",
        "background:#0b1f3a;color:#fff;padding:8px 12px;border-radius:7px;font-weight:bold;"
    );

    console.log(
        "Loaded product:",
        currentProduct.name
    );

});