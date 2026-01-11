let cart = [];

function addToCart(product) {
    cart.push(product);
    renderCart();
}

function renderCart() {
    let list = document.getElementById("cartItems");
    if (!list) return;

    list.innerHTML = "";
    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

function buyNow(product, price) {
    localStorage.setItem("product", product);
    localStorage.setItem("price", price);
    window.location.href = "checkout.html";
}

function completePayment() {
    alert("✅ تم إرسال طلبك بنجاح\nسيتم التواصل معك لإتمام الدفع");
}