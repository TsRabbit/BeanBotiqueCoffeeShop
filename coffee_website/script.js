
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
    // SHARED SHOPPING CART (localStorage + slide-out drawer)
    // =========================
    const CART_STORAGE_KEY = "beanBoutiqueCartUSD";
    let cartItems = [];

    try {
        cartItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
        if (!Array.isArray(cartItems)) cartItems = [];
    } catch (error) {
        cartItems = [];
    }

    function saveCart() {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        updateCartCount();
        renderFullCartPage();
    }

    function getCartCount() {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }

    function formatCartPrice(value) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 2,
            minimumFractionDigits: 0
        }).format(Number(value || 0));
    }

    function updateCartCount() {
        document.querySelectorAll(".cart-count").forEach(function (count) {
            count.textContent = getCartCount();
        });
    }

    // Create the drawer once on every page that loads script.js.
    if (!document.getElementById("cart-overlay")) {
        document.body.insertAdjacentHTML("beforeend", `
            <div class="cart-overlay" id="cart-overlay"></div>
            <aside class="cart-drawer" id="cart-drawer" aria-hidden="true" aria-label="Shopping cart">
                <div class="cart-drawer-header">
                    <div><p class="cart-kicker">BEAN BOUTIQUE</p><h2>Your Shopping Bag</h2></div>
                    <button type="button" class="cart-close" id="cart-close" aria-label="Close cart">&times;</button>
                </div>
                <div class="cart-items" id="cart-items"></div>
                <div class="cart-empty" id="cart-empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <h3>Your bag is empty</h3>
                    <p>Add your favourite coffee and equipment to get started.</p>
                </div>
                <div class="cart-drawer-footer">
                    <div class="cart-subtotal"><span>Subtotal</span><strong id="cart-subtotal">$0</strong></div>
                    <p class="cart-note">Delivery fees and other charges are calculated at checkout.</p>
                    <a class="cart-view-full" href="cart.html">View Full Cart</a>
                    <button type="button" class="cart-continue" id="cart-continue">Continue Shopping</button>
                </div>
            </aside>
        `);
    }

    const cartDrawer = document.getElementById("cart-drawer");
    const cartOverlay = document.getElementById("cart-overlay");

    function renderCart() {
        const itemsContainer = document.getElementById("cart-items");
        const emptyMessage = document.getElementById("cart-empty");
        const subtotalElement = document.getElementById("cart-subtotal");
        if (!itemsContainer || !emptyMessage || !subtotalElement) return;

        updateCartCount();
        emptyMessage.style.display = cartItems.length ? "none" : "flex";
        itemsContainer.innerHTML = "";

        cartItems.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "cart-item";

            const image = item.image ? `<img src="${item.image}" alt="">` : `<div class="cart-item-placeholder"><i class="fa-solid fa-mug-hot"></i></div>`;
            row.innerHTML = `
                ${image}
                <div class="cart-item-details">
                    <h3></h3>
                    <p class="cart-item-price"></p>
                    <div class="cart-item-controls">
                        <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
                        <button type="button" class="cart-remove" data-cart-action="remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
                <strong class="cart-item-total">${formatCartPrice(item.price * item.quantity)}</strong>
            `;
            row.querySelector("h3").textContent = item.name;
            row.querySelector(".cart-item-price").textContent = formatCartPrice(item.price);
            itemsContainer.appendChild(row);
        });

        const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
        subtotalElement.textContent = formatCartPrice(subtotal);
    }

    // Render the same localStorage cart on the dedicated Shopping Cart page.
    function renderFullCartPage() {
        const pageItems = document.getElementById("cart-page-items");
        const pageEmpty = document.getElementById("cart-page-empty");
        const pageSubtotal = document.getElementById("cart-page-subtotal");
        const pageTotal = document.getElementById("cart-page-total");
        if (!pageItems || !pageEmpty || !pageSubtotal || !pageTotal) return;

        pageItems.innerHTML = "";
        pageEmpty.style.display = cartItems.length ? "none" : "flex";

        cartItems.forEach(function (item) {
            const row = document.createElement("article");
            row.className = "cart-page-item";
            const image = item.image
                ? `<img src="${item.image}" alt="">`
                : `<div class="cart-page-placeholder"><i class="fa-solid fa-mug-hot"></i></div>`;
            row.innerHTML = `
                ${image}
                <div class="cart-page-item-info">
                    <h3></h3>
                    <p class="cart-page-unit-price"></p>
                    <div class="cart-item-controls">
                        <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
                        <button type="button" class="cart-remove" data-cart-action="remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
                <strong class="cart-page-line-total">${formatCartPrice(item.price * item.quantity)}</strong>
            `;
            row.querySelector("h3").textContent = item.name;
            row.querySelector(".cart-page-unit-price").textContent = formatCartPrice(item.price) + " each";
            pageItems.appendChild(row);
        });

        const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
        pageSubtotal.textContent = formatCartPrice(subtotal);
        pageTotal.textContent = formatCartPrice(subtotal);
        updateCartCount();
    }

    function openCart() {
        renderCart();
        renderFullCartPage();
        cartDrawer.classList.add("is-open");
        cartOverlay.classList.add("is-visible");
        cartDrawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("cart-is-open");
    }

    function closeCart() {
        cartDrawer.classList.remove("is-open");
        cartOverlay.classList.remove("is-visible");
        cartDrawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("cart-is-open");
    }

    document.querySelectorAll(".cart-icon").forEach(function (icon) {
        icon.setAttribute("role", "button");
        icon.setAttribute("tabindex", "0");
        icon.setAttribute("aria-label", "Open shopping cart");
        icon.addEventListener("click", function (event) {
            event.preventDefault();
            openCart();
        });
        icon.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openCart();
            }
        });
    });

    document.getElementById("cart-close").addEventListener("click", closeCart);
    document.getElementById("cart-continue").addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeCart();
    });

    document.getElementById("cart-items").addEventListener("click", function (event) {
        const actionButton = event.target.closest("[data-cart-action]");
        if (!actionButton) return;
        const id = actionButton.dataset.id;
        const item = cartItems.find(product => product.id === id);
        if (!item) return;

        if (actionButton.dataset.cartAction === "increase") item.quantity++;
        if (actionButton.dataset.cartAction === "decrease") item.quantity--;
        if (actionButton.dataset.cartAction === "remove" || item.quantity <= 0) {
            cartItems = cartItems.filter(product => product.id !== id);
        }
        saveCart();
        renderCart();
    });

    const fullCartItems = document.getElementById("cart-page-items");
    if (fullCartItems) {
        fullCartItems.addEventListener("click", function (event) {
            const actionButton = event.target.closest("[data-cart-action]");
            if (!actionButton) return;
            const id = actionButton.dataset.id;
            const item = cartItems.find(product => product.id === id);
            if (!item) return;

            if (actionButton.dataset.cartAction === "increase") item.quantity++;
            if (actionButton.dataset.cartAction === "decrease") item.quantity--;
            if (actionButton.dataset.cartAction === "remove" || item.quantity <= 0) {
                cartItems = cartItems.filter(product => product.id !== id);
            }
            saveCart();
            renderCart();
            renderFullCartPage();
        });
    }

    // Add products to the shared cart from Coffee, Equipment and Offer pages.
    document.querySelectorAll(".add-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = this.closest(".coffee-card, .offer-card, .product-card, article, .equipment-card") || this.parentElement.parentElement;
            const name = this.dataset.name || card?.querySelector("h2, h3")?.textContent.trim() || "Product";

            // Use the price shown on the product card (USD), not the old MMK data-price value.
            const visiblePrice = card?.querySelector(".coffee-bottom > b, .offer-price b");
            const displayedPrice = visiblePrice
                ? Number(visiblePrice.textContent.replace(/[^0-9.]/g, ""))
                : NaN;
            const price = Number.isFinite(displayedPrice)
                ? displayedPrice
                : Number(this.dataset.price || 0);

            const productImage = card ? card.querySelector("img") : null;
            const image = productImage ? productImage.getAttribute("src") : "";
            const existingItem = cartItems.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cartItems.push({
                    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now(),
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            saveCart();
            this.innerText = "Added ✓";
            renderCart();

            if (window.Swal) {
                Swal.fire({
                    title: "Added to your bag!",
                    text: name + " has been added successfully.",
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

    // Initial count is restored from localStorage on every page.
    updateCartCount();

    // =========================
    // EVENT REGISTRATION
    // =========================
    const eventForm = document.getElementById("eventForm");

    if (eventForm) {
        eventForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const firstName = document.getElementById("firstName")?.value.trim() || "";
            const lastName = document.getElementById("lastName")?.value.trim() || "";
            const email = document.getElementById("email")?.value.trim() || "";
            const selectedEvents = Array.from(
                document.querySelectorAll('#eventForm input[name="events"]:checked')
            ).map(function (item) { return item.value; });

            if (!firstName || !lastName || !email) {
                if (window.Swal) {
                    Swal.fire({ icon: "warning", title: "Missing information", text: "Please enter your first name, last name and email address.", confirmButtonColor: "#674832" });
                } else { alert("Please enter your first name, last name and email address."); }
                return;
            }

            if (selectedEvents.length === 0) {
                if (window.Swal) {
                    Swal.fire({ icon: "warning", title: "Choose an event", text: "Please select at least one event.", confirmButtonColor: "#674832" });
                } else { alert("Please select at least one event."); }
                return;
            }

            const subject = "Bean Boutique Event Registration";
            const body = [
                "Bean Boutique Event Registration",
                "",
                "First Name: " + firstName,
                "Last Name: " + lastName,
                "Email: " + email,
                "",
                "Selected Events:",
                ...selectedEvents.map(function (name) { return "- " + name; })
            ].join("\\n");

            // Opens the visitor's default email application with the registration details.
            // Add the shop's real email address after it has been confirmed.
            const mailtoUrl = "mailto:?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            if (window.Swal) {
                Swal.fire({
                    icon: "success",
                    title: "Registration email prepared",
                    text: "Your email application will open with your registration details. Please add the Bean Boutique email address and send it.",
                    confirmButtonColor: "#674832"
                }).then(function () {
                    window.location.href = mailtoUrl;
                });
            } else {
                alert("Your email application will open with your registration details. Please add the Bean Boutique email address and send it.");
                window.location.href = mailtoUrl;
            }
        });
    }

    // First render for the dedicated cart page.
    renderFullCartPage();

});

