let slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(showSlide, 4000);


let filterButtons = document.querySelectorAll(".filter-btn");
let products = document.querySelectorAll(".coffee-card");
let searchInput = document.getElementById("searchCoffee");

let cartCount = 0;

// Category Filter

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterProducts();

    });

});

function filterByTag (){
    const data_category = document.querySelectorAll(".data_category")
    // console.log(data_category);
       products.forEach(product => {

        let productText = product.innerText.toLowerCase();

        let data =
            data_category === "all" || product.dataset.category === category;

        let matchSearch = productText.includes(search);

        if (matchCategory && matchSearch) {
            product.style.display = "block";
            found++;
        } else {
            product.style.display = "none";
        }

    });

    document.getElementById("noResult").style.display =
        found === 0 ? "block" : "none";

}



// Search Coffee

searchInput.addEventListener("input", filterProducts);

function filterProducts() {

    let category = document.querySelector(".filter-btn.active").dataset.category;
    let search = searchInput.value.toLowerCase();

    let found = 0;

    products.forEach(product => {

        let productText = product.innerText.toLowerCase();

        let matchCategory =
            category === "all" || product.dataset.category === category;

        let matchSearch = productText.includes(search);

        if (matchCategory && matchSearch) {
            product.style.display = "block";
            found++;
        } else {
            product.style.display = "none";
        }

    });

    document.getElementById("noResult").style.display =
        found === 0 ? "block" : "none";

}


// Add to Bag

let addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", function() {

        cartCount++;

        this.innerText = "Added ";

        // Update cart count
        let cart = document.querySelector(".cart-count");

        if (cart) {
            cart.innerText = cartCount;
        }

    });

});
