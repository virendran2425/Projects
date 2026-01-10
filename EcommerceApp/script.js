document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Wire Clipper', price: 999.99 },
        { id: 2, name: 'Piller', price: 499.99 },
        { id: 3, name: 'Rubber Gloves', price: 199.99 }
    ];

    let cart = []; // Fixed: Initialize properly

    const productList = document.getElementById('product-list');
    const cartItems = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart');
    const cartTotalMessage = document.getElementById('cart-total');
    const totalPriceDisplay = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Render products
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button data-id="${product.id}">Add to Cart</button>
        `;
        productList.appendChild(productDiv);
    });

    // Single delegated event handler for entire document
    document.addEventListener('click', (e) => {
        // Add to cart
        if (e.target.tagName === 'BUTTON' && e.target.getAttribute('data-id')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            addToCart(product);
        }
        // Remove from cart  
        else if (e.target.classList.contains('remove-btn')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            removeFromCart(index);
        }
        // Checkout
        else if (e.target.id === 'checkout-btn') {
            cart.length = 0;
            saveCartToStorage();
            alert('Thank you for your purchase!');
            renderCart();
        }
    });

    function addToCart(product) {
        cart.push(product);
        saveCartToStorage();
        renderCart();
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCartToStorage();
        renderCart();
    }

    function renderCart() {
        cartItems.innerHTML = '';
        let totalPrice = 0;

        if (cart.length > 0) {
            emptyCartMessage.classList.add('hidden');
            cartTotalMessage.classList.remove('hidden');

            cart.forEach((item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item'); // Added class for styling
                cartItem.innerHTML = `
                    ${item.name} - $${item.price.toFixed(2)}
                    <button class="remove-btn" data-index="${index}">Remove</button>
                `;
                cartItems.appendChild(cartItem);
            });

            totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
        } else {
            cartTotalMessage.classList.add('hidden');
            emptyCartMessage.classList.remove('hidden');
            totalPriceDisplay.textContent = '$0.00';
        }
    }

    // localStorage helpers
    function saveCartToStorage() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function loadCartFromStorage() {
        const stored = localStorage.getItem('cart');
        const parsed = stored ? JSON.parse(stored) : [];
        // Filter out products not in current products list
        return parsed.filter(item => products.some(p => p.id === item.id));
    }

    // Initial load and render
    cart = loadCartFromStorage();
    renderCart();
});

