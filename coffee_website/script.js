
document.addEventListener("DOMContentLoaded", function() {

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

                alert("Please fill in your name and email address.");

                return;
            }

            if (selectedEvents.length === 0) {

                alert("Please select at least one event.");

                return;
            }

            const eventNames = Array.from(selectedEvents).map(function(item) {
                return item.value;
            });

            alert(
                "Thank you, " + fullName + "!\n\n" +
                "Your registration is successful.\n\n" +
                "Selected Events:\n" +
                eventNames.join("\n")
            );

            eventForm.reset();

        });

    }

});
