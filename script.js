let total = 0;
let items = 0;

// Add products to cart
let buttons = document.querySelectorAll(".add");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        let price = Number(button.dataset.price);

        total = total + price;
        items = items + 1;

        document.getElementById("cartItems").textContent =
            "Total Items: " + items;

        document.getElementById("cartTotal").textContent =
            "Total: ₹" + total;

        button.textContent = "Added!";
    });
});

// Contact Form
let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("response").textContent =
        "Thank you " + name + "! Your message has been received.";

    form.reset();
});