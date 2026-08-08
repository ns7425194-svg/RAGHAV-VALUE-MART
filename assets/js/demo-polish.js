/* =========================================================
   RAGHAV VALUE MART
   PART 5A — FINAL DEMO POLISH
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =====================================================
       PAGE LOADER
    ===================================================== */

    const loader = document.createElement("div");

    loader.className = "rvm-page-loader";

    loader.innerHTML = `
        <div class="rvm-loader-logo">
            <span>R</span>
        </div>

        <div class="rvm-loader-name">
            RAGHAV VALUE MART
        </div>

        <div class="rvm-loader-line">
            <span></span>
        </div>
    `;

    document.body.prepend(loader);


    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.classList.add("hide");

            setTimeout(() => {
                loader.remove();
            }, 500);

        }, 500);

    });


    /* =====================================================
       FLASH SALE COUNTDOWN
    ===================================================== */

    const countdown =
        document.querySelector("[data-countdown]");


    if (countdown) {

        /*
           Demo countdown:
           5 hours from current time.
        */

        let endTime =
            localStorage.getItem(
                "rvm_sale_end"
            );


        if (!endTime) {

            endTime =
                Date.now() +
                (5 * 60 * 60 * 1000);

            localStorage.setItem(
                "rvm_sale_end",
                endTime
            );

        }


        function updateCountdown() {

            const remaining =
                Number(endTime) -
                Date.now();


            if (remaining <= 0) {

                countdown.textContent =
                    "SALE ENDED";

                return;

            }


            const hours =
                Math.floor(
                    remaining /
                    (1000 * 60 * 60)
                );


            const minutes =
                Math.floor(
                    (remaining %
                        (1000 * 60 * 60)) /
                    (1000 * 60)
                );


            const seconds =
                Math.floor(
                    (remaining %
                        (1000 * 60)) /
                    1000
                );


            countdown.textContent =
                `${String(hours).padStart(2,"0")}:` +
                `${String(minutes).padStart(2,"0")}:` +
                `${String(seconds).padStart(2,"0")}`;

        }


        updateCountdown();

        setInterval(
            updateCountdown,
            1000
        );

    }


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".reveal, " +
            ".fade-up, " +
            ".animate-on-scroll, " +
            ".section-heading, " +
            ".product-card"
        );


    if (
        revealElements.length &&
        "IntersectionObserver" in window
    ) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "revealed"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: .12
                }
            );


        revealElements.forEach(
            element => {

                observer.observe(
                    element
                );

            }
        );

    }


    /* =====================================================
       NAVBAR SHADOW
    ===================================================== */

    const navbar =
        document.querySelector(
            ".main-navbar"
        );


    if (navbar) {

        const updateNavbar =
            () => {

                navbar.classList.toggle(
                    "navbar-scrolled",
                    window.scrollY > 20
                );

            };


        updateNavbar();


        window.addEventListener(
            "scroll",
            updateNavbar,
            {
                passive: true
            }
        );

    }


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    const backTop =
        document.createElement(
            "button"
        );


    backTop.className =
        "rvm-back-top";

    backTop.innerHTML =
        `<i class="fas fa-arrow-up"></i>`;

    backTop.setAttribute(
        "aria-label",
        "Back to top"
    );


    document.body.appendChild(
        backTop
    );


    window.addEventListener(
        "scroll",
        () => {

            backTop.classList.toggle(
                "show",
                window.scrollY > 500
            );

        },
        {
            passive: true
        }
    );


    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );


    /* =====================================================
       BUTTON RIPPLE EFFECT
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    "button, .btn, .cta-button"
                );


            if (!button) {
                return;
            }


            const ripple =
                document.createElement(
                    "span"
                );


            ripple.className =
                "rvm-ripple";


            const rect =
                button.getBoundingClientRect();


            const size =
                Math.max(
                    rect.width,
                    rect.height
                );


            ripple.style.width =
                `${size}px`;

            ripple.style.height =
                `${size}px`;


            ripple.style.left =
                `${event.clientX - rect.left - size / 2}px`;

            ripple.style.top =
                `${event.clientY - rect.top - size / 2}px`;


            button.appendChild(
                ripple
            );


            setTimeout(() => {

                ripple.remove();

            }, 600);

        }
    );


    /* =====================================================
       OFFER COPY
    ===================================================== */

    const offerButtons =
        document.querySelectorAll(
            "[data-offer-scroll]"
        );


    offerButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const target =
                        document.querySelector(
                            "#productsSection"
                        );


                    if (target) {

                        target.scrollIntoView({
                            behavior:
                                "smooth"
                        });

                    }

                }
            );

        }
    );


    /* =====================================================
       WHATSAPP DEMO ORDER
    ===================================================== */

    const whatsappButtons =
        document.querySelectorAll(
            "[data-whatsapp-order]"
        );


    whatsappButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const message =
                        encodeURIComponent(
                            "Hello Raghav Value Mart! " +
                            "I want to place an order."
                        );


                    /*
                       Demo number.
                       Replace with actual business
                       WhatsApp number before delivery.
                    */

                    const number =
                        "919999999999";


                    window.open(
                        `https://wa.me/${number}?text=${message}`,
                        "_blank"
                    );

                }
            );

        }
    );


    /* =====================================================
       CONSOLE BRANDING
    ===================================================== */

    console.log(
        "%c RAGHAV VALUE MART ",
        "background:#ff7a00;color:#fff;padding:10px 16px;border-radius:8px;font-size:16px;font-weight:bold;"
    );

    console.log(
        "%c Premium Demo Store Loaded ✓ ",
        "color:#0b1f3a;font-size:12px;font-weight:bold;"
    );

});