// E-commerce functionality for Unisun Solar

// Shopping cart state
let cart = [];
let cartTotal = 0;

// DOM elements
const cartIcon = document.querySelector('.cart-icon');
const cartCount = document.querySelector('.cart-count');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartOverlay = document.querySelector('.cart-overlay');
const cartItems = document.querySelector('.cart-items');
const cartTotalElement = document.querySelector('.cart-total');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartClose = document.querySelector('.cart-close');
const checkoutBtn = document.querySelector('.checkout-btn');
const continueShoppingBtn = document.querySelector('.continue-shopping');

// Modal elements
const checkoutModal = document.querySelector('.checkout-modal');
const checkoutOverlay = document.querySelector('.checkout-overlay');
const checkoutClose = document.querySelector('.checkout-close');
const confirmationModal = document.querySelector('.confirmation-modal');
const loginModal = document.querySelector('.login-modal');
const loginClose = document.querySelector('.login-close');
const loginBtn = document.querySelector('.login-btn');

// Initialize e-commerce functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeEcommerce();
    initializeHeroSlideshow();
});

// Hero slideshow functionality
function initializeHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlide = 0;
    
    if (slides.length === 0) return;
    
    function showNextSlide() {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add active class to new slide
        slides[currentSlide].classList.add('active');
    }
    
    // Change slide every 4 seconds
    setInterval(showNextSlide, 4000);
}

function initializeEcommerce() {
    // Load cart from localStorage
    loadCartFromStorage();
    
    // Add event listeners
    addEventListeners();
    
    // Update cart display
    updateCartDisplay();
    
    // Initialize login tabs
    initializeLoginTabs();
}

function addEventListeners() {
    // Add to cart buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
    
    // Cart icon click
    cartIcon.addEventListener('click', toggleCart);
    
    // Cart close button
    cartClose.addEventListener('click', closeCart);
    
    // Cart overlay click
    cartOverlay.addEventListener('click', closeCart);
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckout);
    }
    
    // Continue shopping button
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', closeCart);
    }
    
    // Checkout modal close
    if (checkoutClose) {
        checkoutClose.addEventListener('click', closeCheckout);
    }
    
    // Checkout overlay click
    if (checkoutOverlay) {
        checkoutOverlay.addEventListener('click', closeCheckout);
    }
    
    // Login button
    if (loginBtn) {
        loginBtn.addEventListener('click', openLogin);
    }
    
    // Login modal close
    if (loginClose) {
        loginClose.addEventListener('click', closeLogin);
    }
    
    // Checkout form submission
    const checkoutForm = document.querySelector('.checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    // Login form submissions
    const loginForm = document.querySelector('#loginForm');
    const registerForm = document.querySelector('#registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function handleAddToCart(event) {
    const button = event.target;
    const productCard = button.closest('.product-card');
    
    // Extract product information
    const product = {
        id: Date.now() + Math.random(), // Simple ID generation
        name: productCard.querySelector('h3').textContent,
        price: parseFloat(productCard.querySelector('.product-price').textContent.replace('$', '').replace(',', '')),
        image: productCard.querySelector('.product-image img').src,
        quantity: 1
    };
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.name === product.name);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }
    
    // Update cart display
    updateCartDisplay();
    
    // Save to localStorage
    saveCartToStorage();
    
    // Show success feedback
    showAddToCartFeedback(button);
    
    // Auto-open cart for first item
    if (cart.length === 1 && cart[0].quantity === 1) {
        setTimeout(() => {
            toggleCart();
        }, 500);
    }
}

function showAddToCartFeedback(button) {
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1000);
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartTotalElement) {
        cartTotalElement.innerHTML = `<strong>Total: $${cartTotal.toFixed(2)}</strong>`;
    }
    
    // Update cart items display
    updateCartItems();
}

function updateCartItems() {
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn decrease" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id == itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
            saveCartToStorage();
        }
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id != itemId);
    updateCartDisplay();
    saveCartToStorage();
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    closeCart();
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Update order summary
    updateOrderSummary();
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateOrderSummary() {
    const orderSummary = document.querySelector('.order-summary');
    if (!orderSummary) return;
    
    const itemsHtml = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const tax = cartTotal * 0.08; // 8% tax
    const shipping = cartTotal > 500 ? 0 : 50; // Free shipping over $500
    const finalTotal = cartTotal + tax + shipping;
    
    orderSummary.innerHTML = `
        ${itemsHtml}
        <div class="order-item">
            <span>Subtotal</span>
            <span>$${cartTotal.toFixed(2)}</span>
        </div>
        <div class="order-item">
            <span>Tax</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="order-item">
            <span>Shipping</span>
            <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
        </div>
    `;
    
    const orderTotal = document.querySelector('.order-total');
    if (orderTotal) {
        orderTotal.innerHTML = `<strong>Total: $${finalTotal.toFixed(2)}</strong>`;
    }
}

function handleCheckout(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const paymentMethod = formData.get('payment');
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        shipping: {
            address: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            zipCode: formData.get('zipCode')
        },
        payment: {
            method: paymentMethod
        },
        items: cart,
        total: cartTotal + (cartTotal * 0.08) + (cartTotal > 500 ? 0 : 50)
    };
    
    // Handle different payment methods
    if (paymentMethod === 'paystack') {
        processPaystackPayment(orderData);
    } else {
        processOrder(orderData);
    }
}

function processPaystackPayment(orderData) {
    // Show loading state
    const submitBtn = document.querySelector('.checkout-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Initialize Paystack payment
    const handler = PaystackPop.setup({
        key: window.PAYSTACK_CONFIG.publicKey,
        email: orderData.customer.email,
        amount: Math.round(orderData.total * 100), // Amount in kobo (multiply by 100)
        currency: window.PAYSTACK_CONFIG.currency,
        ref: 'UN' + Date.now().toString(), // Generate unique reference
        metadata: {
            custom_fields: [
                {
                    display_name: "Customer Name",
                    variable_name: "customer_name",
                    value: `${orderData.customer.firstName} ${orderData.customer.lastName}`
                },
                {
                    display_name: "Phone Number",
                    variable_name: "phone_number",
                    value: orderData.customer.phone
                }
            ]
        },
        callback: function(response) {
            // Payment successful
            console.log('Payment successful:', response);
            
            // Verify payment on your server here
            // For demo purposes, we'll proceed with order completion
            completeOrder(orderData, response.reference);
        },
        onClose: function() {
            // Payment cancelled
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            alert('Payment cancelled');
        }
    });
    
    handler.openIframe();
}

function processOrder(orderData) {
    // Show loading state
    const submitBtn = document.querySelector('.checkout-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate order number
        const orderNumber = 'UN' + Date.now().toString().slice(-6);
        
        completeOrder(orderData, orderNumber);
        
        // Reset form
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function completeOrder(orderData, reference) {
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartDisplay();
    
    // Close checkout modal
    closeCheckout();
    
    // Show confirmation
    showOrderConfirmation(reference, orderData.total);
}

function showOrderConfirmation(orderNumber, total) {
    const confirmationModal = document.querySelector('.confirmation-modal');
    const orderDetails = document.querySelector('.order-details');
    
    if (orderDetails) {
        orderDetails.innerHTML = `
            <p><strong>Order Number:</strong> ${orderNumber}</p>
            <p><strong>Total:</strong> $${total.toFixed(2)}</p>
            <p><strong>Estimated Delivery:</strong> 5-7 business days</p>
        `;
    }
    
    confirmationModal.classList.add('active');
    
    // Auto-close after 5 seconds
    setTimeout(() => {
        confirmationModal.classList.remove('active');
    }, 5000);
}

function openLogin() {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLogin() {
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
}

function initializeLoginTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
}

function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Simulate login
    setTimeout(() => {
        alert('Login successful! (This is a demo)');
        closeLogin();
    }, 1000);
}

function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Simulate registration
    setTimeout(() => {
        alert('Registration successful! (This is a demo)');
        closeLogin();
    }, 1000);
}

function saveCartToStorage() {
    localStorage.setItem('unisun_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('unisun_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Close modals on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCart();
        closeCheckout();
        closeLogin();
        
        // Close confirmation modal
        const confirmationModal = document.querySelector('.confirmation-modal');
        if (confirmationModal) {
            confirmationModal.classList.remove('active');
        }
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Export functions for global access
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;