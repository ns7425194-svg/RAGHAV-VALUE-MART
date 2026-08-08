/* =========================================================
RAGHAV VALUE MART
PART 1E — CART.JS
========================================================= */

"use strict";


/* =========================================================
01. CART STATE
========================================================= */

let cart =
 JSON.parse(
     localStorage.getItem("rvm_cart")
 ) || [];


/* =========================================================
02. DOM ELEMENTS
========================================================= */

const cartDrawer =
 document.querySelector("#cartDrawer");

const cartItemsContainer =
 document.querySelector("#cartItems");

const cartCount =
 document.querySelector("#cartCount");

const cartTotal =
 document.querySelector("#cartTotal");

const cartSubtotal =
 document.querySelector("#cartSubtotal");

const cartOverlay =
 document.querySelector("#cartOverlay");

const emptyCart =
 document.querySelector("#emptyCart");

const cartClose =
 document.querySelector("#cartClose");

const cartButtons =
 document.querySelectorAll(
     ".cart-button"
 );

const continueShopping =
 document.querySelector(
     "#continueShopping"
 );

const checkoutButton =
 document.querySelector(
     "#checkoutButton"
 );


/* =========================================================
03. SAVE CART
========================================================= */

function saveCart() {

 localStorage.setItem(
     "rvm_cart",
     JSON.stringify(cart)
 );

}


/* =========================================================
04. GET CART COUNT
========================================================= */

function getCartCount() {

 return cart.reduce(
     (total, item) =>
         total + item.quantity,
     0
 );

}


/* =========================================================
05. GET CART TOTAL
========================================================= */

function getCartTotal() {

 return cart.reduce(
     (total, item) =>
         total +
         (item.price * item.quantity),
     0
 );

}


/* =========================================================
06. ADD PRODUCT TO CART
========================================================= */

function addToCart(product, quantity = 1) {

 if (!product) return;


 const existingItem =
     cart.find(
         item =>
             Number(item.id) ===
             Number(product.id)
     );


 if (existingItem) {

     existingItem.quantity += quantity;

 } else {

     cart.push({

         id: product.id,

         name: product.name,

         price: product.price,

         image: product.image,

         category:
             product.categoryName,

         quantity: quantity

     });

 }


 saveCart();

 renderCart();

 updateCartCount();

 showCartToast(
     `${product.name} added to cart`
 );


 /*
  * Small visual feedback
  */

 const cartIcon =
     document.querySelector(
         ".cart-button"
     );


 if (cartIcon) {

     cartIcon.classList.add(
         "cart-bounce"
     );

     setTimeout(() => {

         cartIcon.classList.remove(
             "cart-bounce"
         );

     }, 500);

 }

}


/* =========================================================
07. REMOVE FROM CART
========================================================= */

function removeFromCart(productId) {

 const product =
     cart.find(
         item =>
             Number(item.id) ===
             Number(productId)
     );


 cart =
     cart.filter(
         item =>
             Number(item.id) !==
             Number(productId)
     );


 saveCart();

 renderCart();

 updateCartCount();


 if (product) {

     showCartToast(
         `${product.name} removed`
     );

 }

}


/* =========================================================
08. UPDATE QUANTITY
========================================================= */

function updateCartQuantity(
 productId,
 quantity
) {

 const item =
     cart.find(
         product =>
             Number(product.id) ===
             Number(productId)
     );


 if (!item) return;


 quantity =
     parseInt(quantity, 10);


 if (isNaN(quantity)) {

     quantity = 1;

 }


 if (quantity <= 0) {

     removeFromCart(productId);

     return;

 }


 /*
  * Maximum quantity for demo
  */

 if (quantity > 99) {

     quantity = 99;

 }


 item.quantity = quantity;


 saveCart();

 renderCart();

 updateCartCount();

}


/* =========================================================
09. INCREASE QUANTITY
========================================================= */

function increaseQuantity(productId) {

 const item =
     cart.find(
         product =>
             Number(product.id) ===
             Number(productId)
     );


 if (!item) return;


 if (item.quantity < 99) {

     item.quantity++;

 }


 saveCart();

 renderCart();

 updateCartCount();

}


/* =========================================================
10. DECREASE QUANTITY
========================================================= */

function decreaseQuantity(productId) {

 const item =
     cart.find(
         product =>
             Number(product.id) ===
             Number(productId)
     );


 if (!item) return;


 if (item.quantity > 1) {

     item.quantity--;

 } else {

     removeFromCart(productId);

     return;

 }


 saveCart();

 renderCart();

 updateCartCount();

}


/* =========================================================
11. RENDER CART ITEM
========================================================= */

function createCartItem(item) {

 const itemTotal =
     item.price *
     item.quantity;


 const formattedPrice =
     typeof window.formatPrice ===
     "function"

         ? window.formatPrice(
             item.price
         )

         : `₹${item.price}`;


 const formattedTotal =
     typeof window.formatPrice ===
     "function"

         ? window.formatPrice(
             itemTotal
         )

         : `₹${itemTotal}`;


 return `

     <div
         class="cart-item"
         data-cart-id="${item.id}"
     >

         <div class="cart-item-image">

             <img
                 src="${item.image}"
                 alt="${item.name}"
             >

         </div>


         <div class="cart-item-info">

             <h4>
                 ${item.name}
             </h4>

             <p>
                 ${formattedPrice}
             </p>


             <div class="cart-item-actions">

                 <button
                     class="quantity-btn decrease-qty"
                     type="button"
                     data-id="${item.id}"
                     aria-label="Decrease quantity"
                 >
                     <i class="fas fa-minus"></i>
                 </button>


                 <span class="quantity-value">
                     ${item.quantity}
                 </span>


                 <button
                     class="quantity-btn increase-qty"
                     type="button"
                     data-id="${item.id}"
                     aria-label="Increase quantity"
                 >
                     <i class="fas fa-plus"></i>
                 </button>


                 <button
                     class="remove-item"
                     type="button"
                     data-id="${item.id}"
                 >
                     Remove
                 </button>

             </div>

         </div>


         <strong class="cart-item-price">
             ${formattedTotal}
         </strong>

     </div>

 `;

}


/* =========================================================
12. RENDER CART
========================================================= */

function renderCart() {

 if (!cartItemsContainer) return;


 /*
  * EMPTY CART
  */

 if (cart.length === 0) {

     cartItemsContainer.innerHTML = "";


     if (emptyCart) {

         emptyCart.style.display =
             "flex";

     }


     if (cartSubtotal) {

         cartSubtotal.textContent =
             "₹0";

     }


     if (cartTotal) {

         cartTotal.textContent =
             "₹0";

     }


     if (checkoutButton) {

         checkoutButton.disabled = true;

     }


     return;

 }


 /*
  * CART HAS ITEMS
  */

 if (emptyCart) {

     emptyCart.style.display =
         "none";

 }


 cartItemsContainer.innerHTML =
     cart
         .map(createCartItem)
         .join("");


 const total =
     getCartTotal();


 const formattedTotal =
     typeof window.formatPrice ===
     "function"

         ? window.formatPrice(total)

         : `₹${total}`;


 if (cartSubtotal) {

     cartSubtotal.textContent =
         formattedTotal;

 }


 if (cartTotal) {

     cartTotal.textContent =
         formattedTotal;

 }


 if (checkoutButton) {

     checkoutButton.disabled = false;

 }

}


/* =========================================================
13. UPDATE CART COUNT
========================================================= */

function updateCartCount() {

 const count =
     getCartCount();


 /*
  * Main cart badge
  */

 if (cartCount) {

     cartCount.textContent =
         count > 99
             ? "99+"
             : count;

 }


 /*
  * Any other cart counters
  */

 document
     .querySelectorAll(
         "[data-cart-count]"
     )
     .forEach(element => {

         element.textContent =
             count;

     });

}


/* =========================================================
14. OPEN CART
========================================================= */

function openCart() {

 if (!cartDrawer) return;


 cartDrawer.classList.add(
     "active"
 );


 if (cartOverlay) {

     cartOverlay.classList.add(
         "active"
     );

 }


 document.body.classList.add(
     "cart-open"
 );

}


/* =========================================================
15. CLOSE CART
========================================================= */

function closeCart() {

 if (!cartDrawer) return;


 cartDrawer.classList.remove(
     "active"
 );


 if (cartOverlay) {

     cartOverlay.classList.remove(
         "active"
     );

 }


 document.body.classList.remove(
     "cart-open"
 );

}


/* =========================================================
16. TOGGLE CART
========================================================= */

function toggleCart() {

 if (!cartDrawer) return;


 if (
     cartDrawer.classList.contains(
         "active"
     )
 ) {

     closeCart();

 } else {

     openCart();

 }

}


/* =========================================================
17. CART BUTTON EVENTS
========================================================= */

document.addEventListener(
 "click",
 event => {


     /*
      * OPEN CART
      */

     const openButton =
         event.target.closest(
             ".cart-button"
         );


     if (openButton) {

         openCart();

         return;

     }


     /*
      * CLOSE CART
      */

     const closeButton =
         event.target.closest(
             "#cartClose"
         );


     if (closeButton) {

         closeCart();

         return;

     }


     /*
      * OVERLAY
      */

     if (
         event.target ===
         cartOverlay
     ) {

         closeCart();

         return;

     }


     /*
      * CONTINUE SHOPPING
      */

     const continueButton =
         event.target.closest(
             "#continueShopping"
         );


     if (continueButton) {

         closeCart();

         return;

     }


     /*
      * INCREASE
      */

     const increaseButton =
         event.target.closest(
             ".increase-qty"
         );


     if (increaseButton) {

         increaseQuantity(
             increaseButton.dataset.id
         );

         return;

     }


     /*
      * DECREASE
      */

     const decreaseButton =
         event.target.closest(
             ".decrease-qty"
         );


     if (decreaseButton) {

         decreaseQuantity(
             decreaseButton.dataset.id
         );

         return;

     }


     /*
      * REMOVE
      */

     const removeButton =
         event.target.closest(
             ".remove-item"
         );


     if (removeButton) {

         removeFromCart(
             removeButton.dataset.id
         );

     }

 }
);


/* =========================================================
18. ESCAPE KEY
========================================================= */

document.addEventListener(
 "keydown",
 event => {

     if (
         event.key === "Escape" &&
         cartDrawer &&
         cartDrawer.classList.contains(
             "active"
         )
     ) {

         closeCart();

     }

 }
);


/* =========================================================
19. CART TOAST
========================================================= */

function showCartToast(message) {

 const oldToast =
     document.querySelector(
         ".cart-toast"
     );


 if (oldToast) {

     oldToast.remove();

 }


 const toast =
     document.createElement(
         "div"
     );


 toast.className =
     "toast cart-toast active";


 toast.innerHTML = `

     <div class="toast-icon">

         <i class="fas fa-shopping-cart"></i>

     </div>


     <div class="toast-content">

         <strong>
             Raghav Value Mart
         </strong>

         <span>
             ${message}
         </span>

     </div>


     <button
         type="button"
         aria-label="Close"
     >

         <i class="fas fa-times"></i>

     </button>

 `;


 document.body.appendChild(
     toast
 );


 const closeButton =
     toast.querySelector(
         "button"
     );


 closeButton.addEventListener(
     "click",
     () => {

         toast.classList.remove(
             "active"
         );

         setTimeout(
             () => toast.remove(),
             300
         );

     }
 );


 setTimeout(() => {

     toast.classList.remove(
         "active"
     );

     setTimeout(
         () => toast.remove(),
         300
     );

 }, 2500);

}


/* =========================================================
20. CHECKOUT
========================================================= */

function startCheckout() {

 if (cart.length === 0) {

     showCartToast(
         "Your cart is empty"
     );

     return;

 }


 /*
  * Demo checkout.
  *
  * checkout.html can be connected
  * in the next part.
  */

 window.location.href =
     "checkout.html";

}


/* =========================================================
21. CHECKOUT BUTTON
========================================================= */

if (checkoutButton) {

 checkoutButton.addEventListener(
     "click",
     startCheckout
 );

}


/* =========================================================
22. CART CSS MICRO ANIMATION
========================================================= */

const cartAnimationStyle =
 document.createElement(
     "style"
 );


cartAnimationStyle.textContent = `

 .cart-bounce {
     animation:
         cartBounce 0.5s ease;
 }

 @keyframes cartBounce {

     0% {
         transform: scale(1);
     }

     35% {
         transform: scale(1.25);
     }

     70% {
         transform: scale(0.9);
     }

     100% {
         transform: scale(1);
     }

 }

`;


document.head.appendChild(
 cartAnimationStyle
);


/* =========================================================
23. PUBLIC FUNCTIONS
========================================================= */

window.cart = cart;

window.addToCart =
 addToCart;

window.removeFromCart =
 removeFromCart;

window.updateCartQuantity =
 updateCartQuantity;

window.increaseQuantity =
 increaseQuantity;

window.decreaseQuantity =
 decreaseQuantity;

window.openCart =
 openCart;

window.closeCart =
 closeCart;

window.toggleCart =
 toggleCart;

window.getCartCount =
 getCartCount;

window.getCartTotal =
 getCartTotal;


/* =========================================================
24. INITIALIZE CART
========================================================= */

document.addEventListener(
 "DOMContentLoaded",
 () => {

     renderCart();

     updateCartCount();

 }
);