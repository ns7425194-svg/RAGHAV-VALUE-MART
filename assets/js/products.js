"use strict";

/* =========================================================
   RAGHAV VALUE MART
   PRODUCT DATABASE
========================================================= */

const PRODUCTS = [

    /* =========================
       FASHION
    ========================= */

    {
        id: "fashion-001",
        name: "Premium Cotton T-Shirt",
        category: "Fashion",
        subcategory: "Men",
        price: 499,
        oldPrice: 799,
        discount: 38,
        rating: 4.6,
        reviews: 128,
        badge: "Bestseller",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        description: "Premium soft cotton everyday t-shirt."
    },

    {
        id: "fashion-002",
        name: "Classic Denim Jeans",
        category: "Fashion",
        subcategory: "Men",
        price: 999,
        oldPrice: 1499,
        discount: 33,
        rating: 4.7,
        reviews: 96,
        badge: "Popular",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
        description: "Comfortable regular-fit denim jeans."
    },

    {
        id: "fashion-003",
        name: "Women's Casual Kurti",
        category: "Fashion",
        subcategory: "Women",
        price: 699,
        oldPrice: 999,
        discount: 30,
        rating: 4.5,
        reviews: 74,
        badge: "New",
        featured: true,
        trending: false,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800",
        description: "Elegant casual kurti for everyday wear."
    },

    {
        id: "fashion-004",
        name: "Premium Sneakers",
        category: "Fashion",
        subcategory: "Footwear",
        price: 1299,
        oldPrice: 1999,
        discount: 35,
        rating: 4.8,
        reviews: 213,
        badge: "Hot",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        description: "Lightweight sneakers with modern styling."
    },


    /* =========================
       ELECTRONICS
    ========================= */

    {
        id: "electronics-001",
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        subcategory: "Audio",
        price: 1499,
        oldPrice: 2499,
        discount: 40,
        rating: 4.6,
        reviews: 341,
        badge: "Bestseller",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        description: "Immersive wireless headphones with deep bass."
    },

    {
        id: "electronics-002",
        name: "Smart Watch Pro",
        category: "Electronics",
        subcategory: "Wearables",
        price: 1799,
        oldPrice: 2999,
        discount: 40,
        rating: 4.5,
        reviews: 189,
        badge: "Deal",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        description: "Modern smartwatch with fitness tracking."
    },

    {
        id: "electronics-003",
        name: "Portable Bluetooth Speaker",
        category: "Electronics",
        subcategory: "Audio",
        price: 899,
        oldPrice: 1499,
        discount: 40,
        rating: 4.4,
        reviews: 87,
        badge: "Deal",
        featured: false,
        trending: true,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
        description: "Compact speaker with powerful sound."
    },

    {
        id: "electronics-004",
        name: "Fast Charging Power Bank",
        category: "Electronics",
        subcategory: "Accessories",
        price: 799,
        oldPrice: 1199,
        discount: 33,
        rating: 4.5,
        reviews: 154,
        badge: "Popular",
        featured: false,
        trending: false,
        image: "https://images.unsplash.com/photo-1609592424831-b18c5e6f7f8b?w=800",
        description: "High-capacity portable fast-charging power bank."
    },


    /* =========================
       HOME & KITCHEN
    ========================= */

    {
        id: "home-001",
        name: "Premium Non-Stick Cookware Set",
        category: "Home & Kitchen",
        subcategory: "Kitchen",
        price: 1999,
        oldPrice: 2999,
        discount: 33,
        rating: 4.7,
        reviews: 118,
        badge: "Bestseller",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
        description: "Complete cookware set for modern kitchens."
    },

    {
        id: "home-002",
        name: "Modern Table Lamp",
        category: "Home & Kitchen",
        subcategory: "Decor",
        price: 699,
        oldPrice: 999,
        discount: 30,
        rating: 4.4,
        reviews: 62,
        badge: "New",
        featured: false,
        trending: false,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
        description: "Minimal modern lamp for your home."
    },

    {
        id: "home-003",
        name: "Luxury Cushion Set",
        category: "Home & Kitchen",
        subcategory: "Decor",
        price: 599,
        oldPrice: 899,
        discount: 33,
        rating: 4.5,
        reviews: 91,
        badge: "Popular",
        featured: false,
        trending: true,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800",
        description: "Soft decorative cushions for living spaces."
    },

    {
        id: "home-004",
        name: "Stainless Steel Water Bottle",
        category: "Home & Kitchen",
        subcategory: "Kitchen",
        price: 399,
        oldPrice: 599,
        discount: 33,
        rating: 4.6,
        reviews: 205,
        badge: "Value Deal",
        featured: true,
        trending: false,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
        description: "Reusable stainless-steel water bottle."
    },


    /* =========================
       BEAUTY
    ========================= */

    {
        id: "beauty-001",
        name: "Daily Care Face Wash",
        category: "Beauty",
        subcategory: "Skincare",
        price: 299,
        oldPrice: 399,
        discount: 25,
        rating: 4.5,
        reviews: 132,
        badge: "Popular",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800",
        description: "Gentle everyday face cleanser."
    },

    {
        id: "beauty-002",
        name: "Hydrating Body Lotion",
        category: "Beauty",
        subcategory: "Body Care",
        price: 349,
        oldPrice: 499,
        discount: 30,
        rating: 4.4,
        reviews: 83,
        badge: "Deal",
        featured: false,
        trending: false,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800",
        description: "Moisturizing body lotion for daily care."
    },

    {
        id: "beauty-003",
        name: "Perfume Gift Set",
        category: "Beauty",
        subcategory: "Fragrance",
        price: 999,
        oldPrice: 1599,
        discount: 38,
        rating: 4.7,
        reviews: 176,
        badge: "Gift Pick",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800",
        description: "Elegant fragrance set perfect for gifting."
    },


    /* =========================
       GROCERY
    ========================= */

    {
        id: "grocery-001",
        name: "Premium Basmati Rice 5kg",
        category: "Grocery",
        subcategory: "Staples",
        price: 599,
        oldPrice: 699,
        discount: 14,
        rating: 4.7,
        reviews: 421,
        badge: "Bestseller",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800",
        description: "Long-grain premium basmati rice."
    },

    {
        id: "grocery-002",
        name: "Premium Wheat Flour 5kg",
        category: "Grocery",
        subcategory: "Staples",
        price: 299,
        oldPrice: 349,
        discount: 14,
        rating: 4.6,
        reviews: 214,
        badge: "Value Deal",
        featured: false,
        trending: true,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
        description: "Fresh and finely milled wheat flour."
    },

    {
        id: "grocery-003",
        name: "Dry Fruits Premium Mix",
        category: "Grocery",
        subcategory: "Dry Fruits",
        price: 799,
        oldPrice: 999,
        discount: 20,
        rating: 4.8,
        reviews: 156,
        badge: "Premium",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800",
        description: "Premium mixed dry fruits."
    },


    /* =========================
       SPORTS
    ========================= */

    {
        id: "sports-001",
        name: "Professional Cricket Bat",
        category: "Sports",
        subcategory: "Cricket",
        price: 1599,
        oldPrice: 2299,
        discount: 30,
        rating: 4.7,
        reviews: 97,
        badge: "Popular",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
        description: "Durable cricket bat for training and matches."
    },

    {
        id: "sports-002",
        name: "Premium Sports Shoes",
        category: "Sports",
        subcategory: "Footwear",
        price: 1399,
        oldPrice: 2199,
        discount: 36,
        rating: 4.6,
        reviews: 143,
        badge: "Hot",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",
        description: "Comfortable shoes for running and workouts."
    },


    /* =========================
       TOYS
    ========================= */

    {
        id: "toys-001",
        name: "Remote Control Racing Car",
        category: "Toys",
        subcategory: "Remote Control",
        price: 899,
        oldPrice: 1299,
        discount: 31,
        rating: 4.6,
        reviews: 112,
        badge: "Kids Favourite",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=800",
        description: "Fun remote-control racing car."
    },

    {
        id: "toys-002",
        name: "Educational Building Blocks",
        category: "Toys",
        subcategory: "Learning",
        price: 599,
        oldPrice: 899,
        discount: 33,
        rating: 4.8,
        reviews: 188,
        badge: "Educational",
        featured: true,
        trending: false,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800",
        description: "Creative building blocks for kids."
    },


    /* =========================
       STATIONERY
    ========================= */

    {
        id: "stationery-001",
        name: "Premium School Backpack",
        category: "Stationery",
        subcategory: "Bags",
        price: 799,
        oldPrice: 1199,
        discount: 33,
        rating: 4.6,
        reviews: 204,
        badge: "Bestseller",
        featured: true,
        trending: true,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        description: "Spacious and durable school backpack."
    },

    {
        id: "stationery-002",
        name: "Premium Notebook Set",
        category: "Stationery",
        subcategory: "Notebooks",
        price: 299,
        oldPrice: 399,
        discount: 25,
        rating: 4.5,
        reviews: 72,
        badge: "Value Pack",
        featured: false,
        trending: false,
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800",
        description: "Set of premium notebooks for school and office."
    }

];


/* =========================================================
   CATEGORY LIST
========================================================= */

const CATEGORIES = [

    {
        id: "all",
        name: "All",
        icon: "fa-border-all"
    },

    {
        id: "Fashion",
        name: "Fashion",
        icon: "fa-shirt"
    },

    {
        id: "Electronics",
        name: "Electronics",
        icon: "fa-mobile-screen-button"
    },

    {
        id: "Home & Kitchen",
        name: "Home & Kitchen",
        icon: "fa-house"
    },

    {
        id: "Beauty",
        name: "Beauty",
        icon: "fa-sparkles"
    },

    {
        id: "Grocery",
        name: "Grocery",
        icon: "fa-basket-shopping"
    },

    {
        id: "Sports",
        name: "Sports",
        icon: "fa-dumbbell"
    },

    {
        id: "Toys",
        name: "Toys",
        icon: "fa-gamepad"
    },

    {
        id: "Stationery",
        name: "Stationery",
        icon: "fa-book"
    }

];


/* =========================================================
   PRODUCT HELPERS
========================================================= */

function getProductById(id) {

    return PRODUCTS.find(
        product =>
            product.id === id
    );

}


function getProductsByCategory(
    category
) {

    if (
        !category ||
        category === "all"
    ) {

        return [
            ...PRODUCTS
        ];

    }


    return PRODUCTS.filter(
        product =>
            product.category === category
    );

}


function getFeaturedProducts() {

    return PRODUCTS.filter(
        product =>
            product.featured === true
    );

}


function getTrendingProducts() {

    return PRODUCTS.filter(
        product =>
            product.trending === true
    );

}


function searchProducts(
    query
) {

    const search =
        String(query || "")
            .trim()
            .toLowerCase();


    if (!search) {

        return [
            ...PRODUCTS
        ];

    }


    return PRODUCTS.filter(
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


/* =========================================================
   PRICE HELPERS
========================================================= */

function formatProductPrice(
    price
) {

    return new Intl.NumberFormat(
        "en-IN",
        {

            style: "currency",

            currency: "INR",

            maximumFractionDigits: 0

        }
    ).format(
        Number(price) || 0
    );

}


function calculateDiscount(
    oldPrice,
    price
) {

    if (
        !oldPrice ||
        oldPrice <= price
    ) {

        return 0;

    }


    return Math.round(
        (
            (oldPrice - price)
            /
            oldPrice
        ) * 100
    );

}


/* =========================================================
   GLOBAL EXPORT
========================================================= */

window.RVM_PRODUCTS =
    PRODUCTS;

window.RVM_CATEGORIES =
    CATEGORIES;

window.getProductById =
    getProductById;

window.getProductsByCategory =
    getProductsByCategory;

window.getFeaturedProducts =
    getFeaturedProducts;

window.getTrendingProducts =
    getTrendingProducts;

window.searchProducts =
    searchProducts;

window.formatProductPrice =
    formatProductPrice;

window.calculateDiscount =
    calculateDiscount;


/* =========================================================
   READY MESSAGE
========================================================= */

console.log(
    `%c Raghav Value Mart `,
    "background:#0b1f3a;color:#ff9b31;font-weight:800;padding:8px 14px;border-radius:6px;"
);

console.log(
    `Loaded ${PRODUCTS.length} products across ${CATEGORIES.length - 1} categories.`
);