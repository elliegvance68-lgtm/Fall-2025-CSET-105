const cart = {};
let total = 0;

function addToCart(name, price) {
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.textContent = '';

    if (cart[name]) {
        errorMsg.textContent = 'Item already in cart!';
        return;
    }

    cart[name] = { price, quantity: 1 };
    updateCart();
}

function updateCart() {
    const cartlist = document.getElementById('cartlist');
    cartlist.innerHTML = '';
    total = 0;

    for (const [name, item] of Object.entries(cart)) {
        total += item.price * item.quantity;
        const li = document.createElement('li');
        li.innerHTML = `
        ${name} - $${item.price} x
        <input type="number" value="${item.quantity}" min="1" onchange="adjustQuantity('${name}', this.value)" />
        <button onclick="removeItem('${name}')">Remove</button>
        `;
        cartlist.appendChild(li);
    }

    document.getElementById('totalPrice').textContent = total.toFixed(2);
}

function adjustQuantity(name, qty) {
    cart[name].quantity = parseInt(qty);
    updateCart();
}

function removeItem(name) {
    delete cart[name];
    updateCart();
}

function purchase() {
    for (const name in cart) delete cart[name];
    updateCart();
    alert('Purchase Complete!');
}
