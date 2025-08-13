document.querySelector(".nav-btn").onclick = function () {
    document.querySelector(".nav-content").classList.toggle("hide")
}

let cart = [];

// Add product to cart
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCartCount();
    updateCartUI(); // Refresh cart items list
}

// Update the cart count badge
function updateCartCount() {
    const countElement = document.getElementById("cart-count");
    if (countElement) {
        countElement.textContent = cart.length;
    }
}

// Refresh the cart items and total
function updateCartUI() {
    const cartList = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!cartList || !totalElement) return; // Stop if elements not found

    cartList.innerHTML = ""; // Clear old items
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - \u20B9${item.price}`;
        cartList.appendChild(li);
        total += item.price;
    });

    totalElement.textContent = `Total: \u20B9${total}`;
}

// Show the cart popup
function showCart() {
    updateCartUI(); // Ensure latest data before showing
    const popup = document.getElementById("cart-popup");
    if (popup) {
        popup.style.display = "block";
    }
}

// Close the cart popup
function closeCart() {
    const popup = document.getElementById("cart-popup");
    if (popup) {
        popup.style.display = "none";
    }
}

// FORM

const form = document.getElementById("myform");
const message = document.getElementById("message");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const pwd = document.getElementById("pwd").value.trim();

    if (name === "") {
        message.style.color = "red";
        message.textContent = "Name is required";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.textContent = "Enter a valid email";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters";
        return;
    }

    if (pwd !== password) {
        message.style.color = "red";
        message.textContent = "Passwords do not match";
        return;
    }

    const userData = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(userData));

    message.style.color = "green";
    message.textContent = "Registered successfully";

    form.reset();
});