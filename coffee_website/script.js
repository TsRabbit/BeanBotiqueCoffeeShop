
document.addEventListener("DOMContentLoaded", function() {

    // =========================
    // MOBILE HAMBURGER NAVIGATION
    // =========================
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNavigation = document.querySelector(".nav-text");

    if (menuToggle && mainNavigation) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNavigation.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            const menuIcon = menuToggle.querySelector("i");
            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-xmark", isOpen);
            }
        });

        mainNavigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNavigation.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                const menuIcon = menuToggle.querySelector("i");
                if (menuIcon) {
                    menuIcon.classList.add("fa-bars");
                    menuIcon.classList.remove("fa-xmark");
                }
            });
        });

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".header") && mainNavigation.classList.contains("is-open")) {
                mainNavigation.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                const menuIcon = menuToggle.querySelector("i");
                if (menuIcon) {
                    menuIcon.classList.add("fa-bars");
                    menuIcon.classList.remove("fa-xmark");
                }
            }
        });
    }

    // =========================
    // FIRST-VISIT WELCOME POPUP
    // Show once per browser tab session.
    // =========================
    if (window.Swal && !sessionStorage.getItem("beanBoutiqueWelcomeShown")) {
        sessionStorage.setItem("beanBoutiqueWelcomeShown", "true");
        setTimeout(function () {
            Swal.fire({
                title: "Welcome to Bean Boutique!",
                text: "Discover carefully selected coffee, brewing equipment and special experiences.",
                icon: "success",
                confirmButtonText: "Explore Now",
                confirmButtonColor: "#674832",
                background: "#fbf8f2",
                color: "#43291d"
            });
        }, 450);
    }

    // =========================
    // COFFEE PAGE PLUGIN: AOS
    // =========================
    if (window.AOS) {
        document.querySelectorAll(".coffee-card").forEach(function(card, index) {
            card.setAttribute("data-aos", "fade-up");
            card.setAttribute("data-aos-delay", String((index % 4) * 80));
        });

        AOS.init({
            duration: 650,
            once: true,
            offset: 70
        });
    }


    // =========================
    // HOME PAGE SLIDER
    // =========================

    let slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    if (slides.length > 0) {

        slides[0].classList.add("active");

        function showSlide() {

            slides[currentSlide].classList.remove("active");

            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

            slides[currentSlide].classList.add("active");
        }

        setInterval(showSlide, 4000);
    }


    // =========================
    // COFFEE CATEGORY FILTER
    // =========================

    let filterButtons = document.querySelectorAll(".filter-btn");
    let products = document.querySelectorAll(".coffee-card");
    let searchInput = document.getElementById("searchCoffee");
    let noResult = document.getElementById("noResult");

    function filterProducts() {

        if (filterButtons.length === 0 || !searchInput) {
            return;
        }

        let activeButton = document.querySelector(".filter-btn.active");
        let category = activeButton ? activeButton.dataset.category : "all";
        let search = searchInput.value.toLowerCase();
        let found = 0;

        products.forEach(function(product) {

            let productText = product.innerText.toLowerCase();

            let matchCategory =
                category === "all" ||
                product.dataset.category === category;

            let matchSearch = productText.includes(search);

            if (matchCategory && matchSearch) {
                product.style.display = "block";
                found++;
            } else {
                product.style.display = "none";
            }

        });

        if (noResult) {
            noResult.style.display = found === 0 ? "block" : "none";
        }
    }


    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            filterButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            filterProducts();

        });

    });


    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }


    // =========================
    // ADD TO BAG
    // =========================

    let addButtons = document.querySelectorAll(".add-btn");
    let cartCount = 0;

    addButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            cartCount++;

            this.innerText = "Added ✓";

            let cart = document.querySelector(".cart-count");

            if (cart) {
                cart.innerText = cartCount;
            }

            // SweetAlert2 confirmation for coffee, equipment and offer products.
            if (window.Swal) {
                Swal.fire({
                    title: "Added to your bag!",
                    text: (this.dataset.name || "Product") + " has been added successfully.",
                    icon: "success",
                    confirmButtonText: "Continue Shopping",
                    confirmButtonColor: "#674832",
                    background: "#fbf8f2",
                    color: "#43291d",
                    timer: 2200,
                    timerProgressBar: true
                });
            }

        });

    });


    // =========================
    // EVENT REGISTRATION
    // =========================

    const eventForm = document.getElementById("eventForm");

    if (eventForm) {

        eventForm.addEventListener("submit", function(e) {

            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();

            const selectedEvents = document.querySelectorAll(
                'input[name="events"]:checked'
            );

            if (fullName === "" || email === "") {

                if (window.Swal) {
                    Swal.fire({ icon: "warning", title: "Missing information", text: "Please fill in your name and email address.", confirmButtonColor: "#674832" });
                } else { alert("Please fill in your name and email address."); }
                return;
            }

            if (selectedEvents.length === 0) {

                if (window.Swal) {
                    Swal.fire({ icon: "warning", title: "Choose an event", text: "Please select at least one event.", confirmButtonColor: "#674832" });
                } else { alert("Please select at least one event."); }
                return;
            }

            const eventNames = Array.from(selectedEvents).map(function(item) {
                return item.value;
            });

            if (window.Swal) {
                Swal.fire({
                    icon: "success",
                    title: "Registration Successful!",
                    text: "Thank you, " + fullName + ". Your selected events: " + eventNames.join(", "),
                    confirmButtonColor: "#674832"
                });
            } else {
                alert("Thank you, " + fullName + "!\nYour registration is successful.\nSelected Events:\n" + eventNames.join("\n"));
            }

            eventForm.reset();

        });

    }

});

