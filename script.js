const cars = [
    { id: 1, name: "Stellar GT", price: 120000, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=500" },
    { id: 2, name: "Neon Drift", price: 85000, img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=500" },
    { id: 3, name: "Midnight Rover", price: 95000, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=500" },
    // Logic to repeat/generate 20 items for demo
];

// Fill the array to 20 products
for(let i = 4; i <= 20; i++) {
    cars.push({
        id: i,
        name: `Model ${String.fromCharCode(64 + i)} Series`,
        price: 50000 + (i * 5000),
        img: `https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=500`
    });
}

let cart = [];

// Initialize Page
function init() {
    const grid = document.getElementById('car-grid');
    cars.forEach(car => {
        grid.innerHTML += `
            <div class="car-card">
                <img src="${car.img}" alt="${car.name}">
                <h3>${car.name}</h3>
                <p class="price">$${car.price.toLocaleString()}</p>
                <button class="add-btn" onclick="addToCart(${car.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const car = cars.find(c => c.id === id);
    cart.push(car);
    updateCartUI();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartCount.innerText = cart.length;
    cartItems.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        // Apply 50% discount logic
        const discountedPrice = item.price * 0.5;
        total += discountedPrice;
        
        cartItems.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:1rem; border-bottom:1px solid #333; padding-bottom:5px;">
                <span>${item.name}</span>
                <span>$${discountedPrice.toLocaleString()} (50% OFF)</span>
            </div>
        `;
    });
    
    cartTotal.innerText = `$${total.toLocaleString()}`;
}

window.onload = init;