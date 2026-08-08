/* =========================================================
   RAGHAV VALUE MART
   PART 1H — CHECKOUT.JS
   Complete Checkout + WhatsApp Order System
========================================================= */

"use strict";


/* =========================================================
   01. CONFIGURATION
========================================================= */

const RVM_CHECKOUT_CONFIG = {

    /*
     * Replace this with the actual
     * Raghav Value Mart WhatsApp number.
     *
     * Format:
     * 91XXXXXXXXXX
     */

    whatsappNumber: "91XXXXXXXXXX",

    storeName: "Raghav Value Mart",

    currency: "₹",

    freeDeliveryMinimum: 499,

    deliveryCharge: 40,

    coupons: {

        RVM10: {
            type: "percentage",
            value: 10,
            minimum: 299
        },

        SAVE200: {
            type: "fixed",
            value: 200,
            minimum: 999
        }

    }

};


/* =========================================================
   02. CHECKOUT STATE
========================================================= */

const checkoutState = {

    cart: [],

    couponCode: "",

    discount: 0,

    subtotal: 0,

    delivery: 0,

    total: 0,

    orderId: null

};


/* =========================================================
   03. DOM HELPERS
========================================================= */

function checkoutElement(selector) {

    return document.querySelector(selector);

}


function checkoutElements(selector) {

    return document.querySelectorAll(selector);

}


/* =========================================================
   04. LOAD CART
========================================================= */

function loadCheckoutCart() {

    try {

        const storedCart =
            localStorage.getItem(
                "rvm_cart"
            );


        checkoutState.cart =
            storedCart
                ? JSON.parse(storedCart)
                : [];


        if (!Array.isArray(
            checkoutState.cart
        )) {

            checkoutState.cart = [];

        }

    } catch (error) {

        console.error(
            "Unable to load cart:",
            error
        );

        checkoutState.cart = [];

    }

}


/* =========================================================
   05. SAVE CART
========================================================= */

function saveCheckoutCart() {

    localStorage.setItem(
        "rvm_cart",
        JSON.stringify(
            checkoutState.cart
        )
    );

}


/* =========================================================
   06. FORMAT MONEY
========================================================= */

function formatCheckoutMoney(
    amount
) {

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(
        Number(amount) || 0
    );

}


/* =========================================================
   07. CART QUANTITY
========================================================= */

function getCheckoutQuantity() {

    return checkoutState.cart.reduce(
        (
            total,
            item
        ) => {

            return total +
                Number(
                    item.quantity || 0
                );

        },
        0
    );

}


/* =========================================================
   08. SUBTOTAL
========================================================= */

function calculateCheckoutSubtotal() {

    checkoutState.subtotal =
        checkoutState.cart.reduce(
            (
                total,
                item
            ) => {

                const price =
                    Number(
                        item.price || 0
                    );

                const quantity =
                    Number(
                        item.quantity || 0
                    );


                return total +
                    price *
                    quantity;

            },
            0
        );


    return checkoutState.subtotal;

}


/* =========================================================
   09. DELIVERY CHARGE
========================================================= */

function calculateDeliveryCharge() {

    const subtotal =
        calculateCheckoutSubtotal();


    if (
        subtotal === 0
    ) {

        checkoutState.delivery = 0;

    }

    else if (
        subtotal >=
        RVM_CHECKOUT_CONFIG
            .freeDeliveryMinimum
    ) {

        checkoutState.delivery = 0;

    }

    else {

        checkoutState.delivery =
            RVM_CHECKOUT_CONFIG
                .deliveryCharge;

    }


    return checkoutState.delivery;

}


/* =========================================================
   10. APPLY COUPON
========================================================= */

function applyCheckoutCoupon(
    couponCode
) {

    const code =
        String(
            couponCode || ""
        )
        .trim()
        .toUpperCase();


    const coupon =
        RVM_CHECKOUT_CONFIG
            .coupons[code];


    const subtotal =
        calculateCheckoutSubtotal();


    checkoutState.couponCode =
        code;


    checkoutState.discount = 0;


    if (!coupon) {

        showCheckoutMessage(
            "Invalid coupon code.",
            "error"
        );

        updateCheckoutTotals();

        return false;

    }


    if (
        subtotal <
        coupon.minimum
    ) {

        showCheckoutMessage(
            `Minimum order value is ${formatCheckoutMoney(
                coupon.minimum
            )}.`,
            "error"
        );

        updateCheckoutTotals();

        return false;

    }


    if (
        coupon.type ===
        "percentage"
    ) {

        checkoutState.discount =
            Math.round(
                subtotal *
                coupon.value /
                100
            );

    }


    if (
        coupon.type ===
        "fixed"
    ) {

        checkoutState.discount =
            Math.min(
                coupon.value,
                subtotal
            );

    }


    showCheckoutMessage(
        `${code} applied successfully! 🎉`,
        "success"
    );


    updateCheckoutTotals();

    return true;

}


/* =========================================================
   11. CALCULATE FINAL TOTAL
========================================================= */

function calculateCheckoutTotal() {

    calculateCheckoutSubtotal();

    calculateDeliveryCharge();


    checkoutState.total =
        Math.max(
            0,

            checkoutState.subtotal +

            checkoutState.delivery -

            checkoutState.discount
        );


    return checkoutState.total;

}


/* =========================================================
   12. UPDATE TOTALS
========================================================= */

function updateCheckoutTotals() {

    const subtotal =
        calculateCheckoutSubtotal();


    const delivery =
        calculateDeliveryCharge();


    const total =
        calculateCheckoutTotal();


    const subtotalElement =
        checkoutElement(
            "#checkoutSubtotal"
        );


    const deliveryElement =
        checkoutElement(
            "#deliveryCharge"
        );


    const totalElement =
        checkoutElement(
            "#checkoutTotal"
        );


    const discountRow =
        checkoutElement(
            "#discountRow"
        );


    const discountElement =
        checkoutElement(
            "#discountAmount"
        );


    const countElement =
        checkoutElement(
            "#summaryCount"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            formatCheckoutMoney(
                subtotal
            );

    }


    if (deliveryElement) {

        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : formatCheckoutMoney(
                    delivery
                );

    }


    if (discountRow) {

        if (
            checkoutState.discount > 0
        ) {

            discountRow.style.display =
                "flex";

        } else {

            discountRow.style.display =
                "none";

        }

    }


    if (discountElement) {

        discountElement.textContent =
            `-${formatCheckoutMoney(
                checkoutState.discount
            )}`;

    }


    if (totalElement) {

        totalElement.textContent =
            formatCheckoutMoney(
                total
            );

    }


    if (countElement) {

        const quantity =
            getCheckoutQuantity();


        countElement.textContent =
            `${quantity} ${
                quantity === 1
                    ? "item"
                    : "items"
            }`;

    }

}


/* =========================================================
   13. RENDER CART
========================================================= */

function renderCheckoutCart() {

    const container =
        checkoutElement(
            "#checkoutItems"
        );


    if (!container) return;


    if (
        !checkoutState.cart.length
    ) {

        container.innerHTML = `

            <div class="checkout-empty">

                <i class="fas fa-cart-shopping"></i>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add products before checkout.
                </p>

                <a
                    href="index.html"
                    class="back-shopping"
                >

                    <i class="fas fa-arrow-left"></i>

                    Continue Shopping

                </a>

            </div>

        `;


        disablePlaceOrder();

        return;

    }


    container.innerHTML =
        checkoutState.cart
            .map(
                (
                    item,
                    index
                ) => {

                    const price =
                        Number(
                            item.price || 0
                        );

                    const quantity =
                        Number(
                            item.quantity || 1
                        );


                    return `

                        <div
                            class="checkout-item"
                            data-index="${index}"
                        >

                            <div
                                class="checkout-item-image"
                            >

                                <img
                                    src="${escapeCheckoutHTML(
                                        item.image || ""
                                    )}"
                                    alt="${escapeCheckoutHTML(
                                        item.name || "Product"
                                    )}"
                                    loading="lazy"
                                >

                            </div>


                            <div
                                class="checkout-item-info"
                            >

                                <h4>
                                    ${escapeCheckoutHTML(
                                        item.name ||
                                        "Product"
                                    )}
                                </h4>

                                <span>
                                    Qty: ${quantity}
                                </span>

                            </div>


                            <strong
                                class="checkout-item-price"
                            >

                                ${formatCheckoutMoney(
                                    price *
                                    quantity
                                )}

                            </strong>

                        </div>

                    `;

                }
            )
            .join("");


    enablePlaceOrder();

}


/* =========================================================
   14. CHANGE QUANTITY
========================================================= */

function updateCheckoutItemQuantity(
    index,
    quantity
) {

    if (
        !checkoutState.cart[index]
    ) {

        return;

    }


    const newQuantity =
        Math.max(
            1,
            Number(quantity) || 1
        );


    checkoutState.cart[index]
        .quantity =
        newQuantity;


    saveCheckoutCart();

    renderCheckoutCart();

    updateCheckoutTotals();

}


/* =========================================================
   15. REMOVE ITEM
========================================================= */

function removeCheckoutItem(
    index
) {

    if (
        index < 0 ||
        index >=
        checkoutState.cart.length
    ) {

        return;

    }


    checkoutState.cart.splice(
        index,
        1
    );


    saveCheckoutCart();

    renderCheckoutCart();

    updateCheckoutTotals();


    showCheckoutMessage(
        "Item removed from cart.",
        "success"
    );

}


/* =========================================================
   16. FORM VALIDATION
========================================================= */

function validateCheckoutForm() {

    const form =
        checkoutElement(
            "#checkoutForm"
        );


    if (!form) {

        return false;

    }


    const name =
        checkoutElement(
            "#customerName"
        )?.value.trim();


    const phone =
        checkoutElement(
            "#customerPhone"
        )?.value.trim();


    const email =
        checkoutElement(
            "#customerEmail"
        )?.value.trim();


    const address =
        checkoutElement(
            "#customerAddress"
        )?.value.trim();


    const city =
        checkoutElement(
            "#customerCity"
        )?.value.trim();


    const pincode =
        checkoutElement(
            "#customerPincode"
        )?.value.trim();


    if (!name) {

        showCheckoutMessage(
            "Please enter your full name.",
            "error"
        );

        focusCheckoutField(
            "#customerName"
        );

        return false;

    }


    if (
        !/^[6-9][0-9]{9}$/.test(
            phone
        )
    ) {

        showCheckoutMessage(
            "Please enter a valid Indian mobile number.",
            "error"
        );

        focusCheckoutField(
            "#customerPhone"
        );

        return false;

    }


    if (
        email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email)
    ) {

        showCheckoutMessage(
            "Please enter a valid email address.",
            "error"
        );

        focusCheckoutField(
            "#customerEmail"
        );

        return false;

    }


    if (!address) {

        showCheckoutMessage(
            "Please enter your delivery address.",
            "error"
        );

        focusCheckoutField(
            "#customerAddress"
        );

        return false;

    }


    if (!city) {

        showCheckoutMessage(
            "Please enter your city.",
            "error"
        );

        focusCheckoutField(
            "#customerCity"
        );

        return false;

    }


    if (
        !/^[1-9][0-9]{5}$/.test(
            pincode
        )
    ) {

        showCheckoutMessage(
            "Please enter a valid 6-digit PIN code.",
            "error"
        );

        focusCheckoutField(
            "#customerPincode"
        );

        return false;

    }


    return true;

}


/* =========================================================
   17. GET CUSTOMER DATA
========================================================= */

function getCustomerCheckoutData() {

    return {

        name:
            checkoutElement(
                "#customerName"
            )?.value.trim() || "",

        phone:
            checkoutElement(
                "#customerPhone"
            )?.value.trim() || "",

        email:
            checkoutElement(
                "#customerEmail"
            )?.value.trim() || "",

        address:
            checkoutElement(
                "#customerAddress"
            )?.value.trim() || "",

        city:
            checkoutElement(
                "#customerCity"
            )?.value.trim() || "",

        pincode:
            checkoutElement(
                "#customerPincode"
            )?.value.trim() || "",

        note:
            checkoutElement(
                "#deliveryNote"
            )?.value.trim() || ""

    };

}


/* =========================================================
   18. PAYMENT METHOD
========================================================= */

function getSelectedPayment() {

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    return payment
        ? payment.value
        : "Cash on Delivery";

}


/* =========================================================
   19. GENERATE ORDER ID
========================================================= */

function generateOrderId() {

    const now =
        new Date();


    const date =
        now.toISOString()
            .slice(
                0,
                10
            )
            .replace(
                /-/g,
                ""
            );


    const random =
        Math.floor(
            1000 +
            Math.random() *
            9000
        );


    return `RVM-${date}-${random}`;

}


/* =========================================================
   20. CREATE ORDER
========================================================= */

function createCheckoutOrder() {

    checkoutState.orderId =
        generateOrderId();


    calculateCheckoutTotal();


    const order = {

        orderId:
            checkoutState.orderId,

        store:
            RVM_CHECKOUT_CONFIG
                .storeName,

        customer:
            getCustomerCheckoutData(),

        payment:
            getSelectedPayment(),

        items:
            checkoutState.cart,

        subtotal:
            checkoutState.subtotal,

        delivery:
            checkoutState.delivery,

        discount:
            checkoutState.discount,

        coupon:
            checkoutState.couponCode,

        total:
            checkoutState.total,

        createdAt:
            new Date().toISOString(),

        status:
            "Pending"

    };


    localStorage.setItem(
        "rvm_pending_order",
        JSON.stringify(order)
    );


    localStorage.setItem(
        "rvm_last_order",
        JSON.stringify(order)
    );


    return order;

}


/* =========================================================
   21. WHATSAPP MESSAGE
========================================================= */

function createWhatsAppMessage(
    order
) {

    let message =
        `*${RVM_CHECKOUT_CONFIG.storeName}*%0A`;

    message +=
        `━━━━━━━━━━━━━━━━%0A`;

    message +=
        `🛍️ *NEW ORDER*%0A`;

    message +=
        `Order ID: *${order.orderId}*%0A%0A`;


    message +=
        `👤 *CUSTOMER DETAILS*%0A`;

    message +=
        `Name: ${order.customer.name}%0A`;

    message +=
        `Phone: ${order.customer.phone}%0A`;

    message +=
        `City: ${order.customer.city}%0A`;

    message +=
        `PIN: ${order.customer.pincode}%0A`;

    message +=
        `Address: ${order.customer.address}%0A`;


    if (
        order.customer.email
    ) {

        message +=
            `Email: ${order.customer.email}%0A`;

    }


    message += `%0A`;

    message +=
        `🛒 *ORDER ITEMS*%0A`;


    order.items.forEach(
        (
            item,
            index
        ) => {

            const itemTotal =
                Number(item.price) *
                Number(item.quantity);


            message +=
                `${index + 1}. ${item.name}%0A`;

            message +=
                `   Qty: ${item.quantity} × ${formatCheckoutMoney(
                    item.price
                )}%0A`;

            message +=
                `   Total: ${formatCheckoutMoney(
                    itemTotal
                )}%0A`;

        }
    );


    message += `%0A`;

    message +=
        `💰 *PAYMENT*%0A`;

    message +=
        `Method: ${order.payment}%0A`;


    message += `%0A`;

    message +=
        `Subtotal: ${formatCheckoutMoney(
            order.subtotal
        )}%0A`;

    message +=
        `Delivery: ${
            order.delivery === 0
                ? "FREE"
                : formatCheckoutMoney(
                    order.delivery
                )
        }%0A`;


    if (
        order.discount > 0
    ) {

        message +=
            `Discount: -${formatCheckoutMoney(
                order.discount
            )}%0A`;

    }


    message +=
        `*Grand Total: ${formatCheckoutMoney(
            order.total
        )}*%0A`;


    if (
        order.customer.note
    ) {

        message += `%0A`;

        message +=
            `📝 *Delivery Note*%0A`;

        message +=
            `${order.customer.note}%0A`;

    }


    message += `%0A`;

    message +=
        `Thank you! 🙏`;


    return message;

}


/* =========================================================
   22. OPEN WHATSAPP
========================================================= */

function openWhatsAppOrder(
    order
) {

    const number =
        String(
            RVM_CHECKOUT_CONFIG
                .whatsappNumber
        )
        .replace(
            /\D/g,
            ""
        );


    if (
        number ===
        "91XXXXXXXXXX" ||
        number.length < 10
    ) {

        showCheckoutMessage(
            "Add your WhatsApp number in checkout.js first.",
            "error"
        );

        return false;

    }


    const message =
        createWhatsAppMessage(
            order
        );


    const whatsappURL =
        `https://wa.me/${number}?text=${message}`;


    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );


    return true;

}


/* =========================================================
   23. PLACE ORDER
========================================================= */

function handleCheckoutOrder() {

    if (
        !checkoutState.cart.length
    ) {

        showCheckoutMessage(
            "Your cart is empty.",
            "error"
        );

        return;

    }


    if (
        !validateCheckoutForm()
    ) {

        return;

    }


    const button =
        checkoutElement(
            "#placeOrderButton"
        );


    if (button) {

        button.disabled = true;

        button.innerHTML = `

            <i class="fas fa-spinner fa-spin"></i>

            Processing...

        `;

    }


    setTimeout(
        () => {

            const order =
                createCheckoutOrder();


            /*
             * Open WhatsApp.
             */

            const opened =
                openWhatsAppOrder(
                    order
                );


            if (opened) {

                /*
                 * Save a flag so
                 * success.html can
                 * display confirmation.
                 */

                sessionStorage.setItem(
                    "rvm_order_created",
                    "true"
                );


                /*
                 * Redirect after a
                 * short delay.
                 */

                setTimeout(
                    () => {

                        window.location.href =
                            "success.html";

                    },
                    800
                );

            }


            if (button) {

                button.disabled =
                    false;

                button.innerHTML = `

                    <i class="fas fa-lock"></i>

                    Place Order

                `;

            }

        },
        500
    );

}


/* =========================================================
   24. ENABLE PLACE ORDER
========================================================= */

function enablePlaceOrder() {

    const button =
        checkoutElement(
            "#placeOrderButton"
        );


    if (!button) return;


    button.disabled =
        checkoutState.cart.length === 0;

}


/* =========================================================
   25. DISABLE PLACE ORDER
========================================================= */

function disablePlaceOrder() {

    const button =
        checkoutElement(
            "#placeOrderButton"
        );


    if (!button) return;


    button.disabled = true;

}


/* =========================================================
   26. PHONE INPUT
========================================================= */

function setupPhoneValidation() {

    const phone =
        checkoutElement(
            "#customerPhone"
        );


    if (!phone) return;


    phone.addEventListener(
        "input",
        () => {

            phone.value =
                phone.value
                    .replace(
                        /\D/g,
                        ""
                    )
                    .slice(
                        0,
                        10
                    );

        }
    );

}


/* =========================================================
   27. PINCODE INPUT
========================================================= */

function setupPincodeValidation() {

    const pincode =
        checkoutElement(
            "#customerPincode"
        );


    if (!pincode) return;


    pincode.addEventListener(
        "input",
        () => {

            pincode.value =
                pincode.value
                    .replace(
                        /\D/g,
                        ""
                    )
                    .slice(
                        0,
                        6
                    );

        }
    );

}


/* =========================================================
   28. COUPON BUTTON
========================================================= */

function setupCoupon() {

    const button =
        checkoutElement(
            "#applyCoupon"
        );


    const input =
        checkoutElement(
            "#couponInput"
        );


    if (
        !button ||
        !input
    ) {

        return;

    }


    button.addEventListener(
        "click",
        () => {

            applyCheckoutCoupon(
                input.value
            );

        }
    );


    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Enter"
            ) {

                event.preventDefault();

                button.click();

            }

        }
    );

}


/* =========================================================
   29. PLACE ORDER BUTTON
========================================================= */

function setupPlaceOrder() {

    const button =
        checkoutElement(
            "#placeOrderButton"
        );


    if (!button) return;


    button.addEventListener(
        "click",
        handleCheckoutOrder
    );

}


/* =========================================================
   30. PAYMENT SELECTION
========================================================= */

function setupPaymentSelection() {

    const payments =
        checkoutElements(
            'input[name="payment"]'
        );


    payments.forEach(
        payment => {

            payment.addEventListener(
                "change",
                () => {

                    showCheckoutMessage(
                        `${payment.value} selected.`,
                        "success"
                    );

                }
            );

        }
    );

}


/* =========================================================
   31. FOCUS FIELD
========================================================= */

function focusCheckoutField(
    selector
) {

    const field =
        checkoutElement(
            selector
        );


    if (!field) return;


    field.focus();


    field.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================================
   32. TOAST MESSAGE
========================================================= */

function showCheckoutMessage(
    message,
    type = "success"
) {

    let toast =
        checkoutElement(
            "#checkoutToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "checkoutToast";

        toast.className =
            "checkout-toast";

        document.body.appendChild(
            toast
        );

    }


    toast.innerHTML = `

        <i class="${
            type === "error"
                ? "fas fa-circle-exclamation"
                : "fas fa-circle-check"
        }"></i>

        <span>
            ${escapeCheckoutHTML(
                message
            )}
        </span>

    `;


    toast.classList.add(
        "active"
    );


    clearTimeout(
        window.rvmCheckoutToastTimer
    );


    window.rvmCheckoutToastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "active"
                );

            },
            3000
        );

}


/* =========================================================
   33. ESCAPE HTML
========================================================= */

function escapeCheckoutHTML(
    value
) {

    return String(value)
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


/* =========================================================
   34. SAVE CUSTOMER DATA
========================================================= */

function saveCustomerCheckoutData() {

    const customer =
        getCustomerCheckoutData();


    if (
        !customer.name &&
        !customer.phone
    ) {

        return;

    }


    localStorage.setItem(
        "rvm_customer",
        JSON.stringify(
            customer
        )
    );

}


/* =========================================================
   35. RESTORE CUSTOMER DATA
========================================================= */

function restoreCustomerCheckoutData() {

    try {

        const saved =
            JSON.parse(
                localStorage.getItem(
                    "rvm_customer"
                )
            );


        if (!saved) return;


        const fields = {

            "#customerName":
                saved.name,

            "#customerPhone":
                saved.phone,

            "#customerEmail":
                saved.email,

            "#customerAddress":
                saved.address,

            "#customerCity":
                saved.city,

            "#customerPincode":
                saved.pincode,

            "#deliveryNote":
                saved.note

        };


        Object.entries(
            fields
        ).forEach(
            (
                [selector, value]
            ) => {

                const field =
                    checkoutElement(
                        selector
                    );


                if (
                    field &&
                    value
                ) {

                    field.value =
                        value;

                }

            }
        );

    } catch (error) {

        console.warn(
            "Customer data could not be restored."
        );

    }

}


/* =========================================================
   36. AUTO-SAVE CUSTOMER DETAILS
========================================================= */

function setupCustomerAutosave() {

    const form =
        checkoutElement(
            "#checkoutForm"
        );


    if (!form) return;


    form.addEventListener(
        "input",
        () => {

            clearTimeout(
                window.rvmCustomerSaveTimer
            );


            window.rvmCustomerSaveTimer =
                setTimeout(
                    saveCustomerCheckoutData,
                    500
                );

        }
    );

}


/* =========================================================
   37. BEFORE LEAVING CHECKOUT
========================================================= */

function setupCheckoutUnloadProtection() {

    window.addEventListener(
        "beforeunload",
        event => {

            if (
                checkoutState.cart.length &&
                !sessionStorage.getItem(
                    "rvm_order_created"
                )
            ) {

                /*
                 * Keep customer data saved,
                 * but don't aggressively block
                 * mobile browsers.
                 */

                saveCustomerCheckoutData();

            }

        }
    );

}


/* =========================================================
   38. INITIALIZE CHECKOUT
========================================================= */

function initializeCheckoutJS() {

    loadCheckoutCart();

    restoreCustomerCheckoutData();

    renderCheckoutCart();

    updateCheckoutTotals();

    setupPhoneValidation();

    setupPincodeValidation();

    setupCoupon();

    setupPlaceOrder();

    setupPaymentSelection();

    setupCustomerAutosave();

    setupCheckoutUnloadProtection();


    console.log(
        "%c RVM CHECKOUT READY ",
        "background:#0b1f3a;color:#ff7a00;font-weight:bold;padding:7px 12px;border-radius:5px;"
    );

}


/* =========================================================
   39. START
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeCheckoutJS
    );

} else {

    initializeCheckoutJS();

}


/* =========================================================
   40. GLOBAL API
========================================================= */

window.RVMCheckout = {

    getCart:
        () =>
            checkoutState.cart,

    getSubtotal:
        calculateCheckoutSubtotal,

    getTotal:
        calculateCheckoutTotal,

    applyCoupon:
        applyCheckoutCoupon,

    removeItem:
        removeCheckoutItem,

    updateQuantity:
        updateCheckoutItemQuantity,

    createOrder:
        createCheckoutOrder,

    openWhatsApp:
        openWhatsAppOrder

};