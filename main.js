let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let compareList = JSON.parse(localStorage.getItem('compareList')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateWishlistCount();
    updateCompareCount();
    updateRecentlyViewed();
    initScrollEffects();
    initNavigation();
});

// Navigation and smooth scrolling
function initNavigation() {
    // Smooth scrolling for navigation links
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

    // Back to top button
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Scroll effects and animations
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Search functionality
function toggleSearchOverlay() {
    const overlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    
    if (overlay.style.display === 'flex') {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
        searchInput.value = '';
        searchProducts(''); // Reset search
    } else {
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 100);
    }
}

// Cart functionality
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    // Add to recently viewed
    addToRecentlyViewed(product);
    
    saveCartToStorage();
    updateCartCount();
    updateCartSidebar();
    
    showNotification(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    updateCartSidebar();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCartToStorage();
            updateCartSidebar();
        }
    }
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const isOpen = sidebar.classList.contains('open');
    
    if (isOpen) {
        sidebar.classList.remove('open');
        document.body.style.overflow = 'auto';
    } else {
        sidebar.classList.add('open');
        document.body.style.overflow = 'hidden';
        updateCartSidebar();
    }
}

function updateCartSidebar() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price}</p>
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Wishlist functionality
function toggleWishlistItem(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist!`, 'info');
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`, 'success');
    }

    saveWishlistToStorage();
    updateWishlistCount();
    updateWishlistSidebar();
    updateWishlistUI();
}

function saveWishlistToStorage() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

function updateWishlistUI() {
    wishlist.forEach(item => {
        const btn = document.getElementById(`wishlist-${item.id}`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

function toggleWishlist() {
    const sidebar = document.getElementById('wishlistSidebar');
    const isOpen = sidebar.classList.contains('open');
    
    if (isOpen) {
        sidebar.classList.remove('open');
        document.body.style.overflow = 'auto';
    } else {
        sidebar.classList.add('open');
        document.body.style.overflow = 'hidden';
        updateWishlistSidebar();
    }
}

function updateWishlistSidebar() {
    const wishlistItems = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart"></i>
                <p>Your wishlist is empty</p>
            </div>
        `;
        return;
    }

    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="wishlist-item-details">
                <h4>${item.name}</h4>
                <p class="wishlist-item-price">$${item.price}</p>
                <button class="btn btn-small" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
            <button class="remove-item" onclick="toggleWishlistItem(${item.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function addAllWishlistToCart() {
    wishlist.forEach(item => {
        addToCart(item.id);
    });
    wishlist = [];
    saveWishlistToStorage();
    updateWishlistCount();
    updateWishlistSidebar();
    showNotification('All items added to cart!', 'success');
}

// Compare functionality
function toggleCompareItem(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const existingIndex = compareList.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        compareList.splice(existingIndex, 1);
        showNotification(`${product.name} removed from compare!`, 'info');
    } else {
        if (compareList.length >= 4) {
            showNotification('You can only compare up to 4 products!', 'warning');
            return;
        }
        compareList.push(product);
        showNotification(`${product.name} added to compare!`, 'success');
    }

    saveCompareToStorage();
    updateCompareCount();
    updateCompareSidebar();
    updateCompareUI();
}

function saveCompareToStorage() {
    localStorage.setItem('compareList', JSON.stringify(compareList));
}

function updateCompareCount() {
    document.getElementById('compareCount').textContent = compareList.length;
}

function updateCompareUI() {
    compareList.forEach(item => {
        const btn = document.getElementById(`compare-${item.id}`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

function toggleCompare() {
    const sidebar = document.getElementById('compareSidebar');
    const isOpen = sidebar.classList.contains('open');
    
    if (isOpen) {
        sidebar.classList.remove('open');
        document.body.style.overflow = 'auto';
    } else {
        sidebar.classList.add('open');
        document.body.style.overflow = 'hidden';
        updateCompareSidebar();
    }
}

function updateCompareSidebar() {
    const compareItems = document.getElementById('compareItems');
    
    if (compareList.length === 0) {
        compareItems.innerHTML = `
            <div class="empty-compare">
                <i class="fas fa-balance-scale"></i>
                <p>No products to compare</p>
            </div>
        `;
        return;
    }

    compareItems.innerHTML = compareList.map(item => `
        <div class="compare-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="compare-item-details">
                <h4>${item.name}</h4>
                <p class="compare-item-price">$${item.price}</p>
                <div class="compare-rating">
                    <div class="stars">${generateStars(item.rating)}</div>
                    <span>${item.rating}</span>
                </div>
            </div>
            <button class="remove-item" onclick="toggleCompareItem(${item.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function clearCompare() {
    compareList = [];
    saveCompareToStorage();
    updateCompareCount();
    updateCompareSidebar();
    updateCompareUI();
    showNotification('Compare list cleared!', 'info');
}

// Recently viewed functionality
function addToRecentlyViewed(product) {
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(item => item.id !== product.id);
    
    // Add to beginning
    recentlyViewed.unshift(product);
    
    // Keep only last 6 items
    if (recentlyViewed.length > 6) {
        recentlyViewed = recentlyViewed.slice(0, 6);
    }
    
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
    updateRecentlyViewed();
}

function updateRecentlyViewed() {
    const section = document.getElementById('recentlyViewed');
    const grid = document.getElementById('recentlyViewedGrid');
    
    if (recentlyViewed.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    grid.innerHTML = recentlyViewed.map(product => `
        <div class="recently-viewed-item" onclick="openProductModal(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p>$${product.price}</p>
        </div>
    `).join('');
}

// Product modal functionality
function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    addToRecentlyViewed(product);
    
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <div class="product-modal-content">
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-modal-details">
                <div class="product-category">${product.category}</div>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button onclick="changeQuantity(-1)">-</button>
                        <input type="number" id="modalQuantity" value="1" min="1">
                        <button onclick="changeQuantity(1)">+</button>
                    </div>
                    <button class="btn btn-primary" onclick="addToCartFromModal(${product.id})">
                        Add to Cart
                    </button>
                </div>
                <div class="product-meta-actions">
                    <button class="meta-btn" onclick="toggleWishlistItem(${product.id})">
                        <i class="fas fa-heart"></i> Add to Wishlist
                    </button>
                    <button class="meta-btn" onclick="toggleCompareItem(${product.id})">
                        <i class="fas fa-balance-scale"></i> Add to Compare
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('modalQuantity');
    const currentValue = parseInt(quantityInput.value);
    const newValue = Math.max(1, currentValue + change);
    quantityInput.value = newValue;
}

function addToCartFromModal(productId) {
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    addToCart(productId, quantity);
    closeProductModal();
}

// Checkout functionality
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    toggleCart();
    openCheckoutModal();
}

let currentCheckoutStep = 1;

function openCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    currentCheckoutStep = 1;
    updateCheckoutStep();
    updateCheckoutSummary();
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateCheckoutStep() {
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentCheckoutStep);
        step.classList.toggle('completed', index + 1 < currentCheckoutStep);
    });
    
    // Update step content
    const stepContent = document.getElementById('checkoutStepContent');
    const prevBtn = document.getElementById('checkoutPrev');
    const nextBtn = document.getElementById('checkoutNext');
    
    switch (currentCheckoutStep) {
        case 1:
            stepContent.innerHTML = getShippingStepHTML();
            prevBtn.style.display = 'none';
            nextBtn.textContent = 'Next';
            break;
        case 2:
            stepContent.innerHTML = getPaymentStepHTML();
            prevBtn.style.display = 'block';
            nextBtn.textContent = 'Next';
            break;
        case 3:
            stepContent.innerHTML = getReviewStepHTML();
            prevBtn.style.display = 'block';
            nextBtn.textContent = 'Place Order';
            break;
    }
}

function getShippingStepHTML() {
    return `
        <div class="checkout-step">
            <h3>Shipping Information</h3>
            <form class="checkout-form">
                <div class="form-row">
                    <input type="text" placeholder="First Name" required>
                    <input type="text" placeholder="Last Name" required>
                </div>
                <input type="email" placeholder="Email Address" required>
                <input type="text" placeholder="Street Address" required>
                <div class="form-row">
                    <input type="text" placeholder="City" required>
                    <input type="text" placeholder="State" required>
                    <input type="text" placeholder="ZIP Code" required>
                </div>
                <select required>
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                </select>
            </form>
        </div>
    `;
}

function getPaymentStepHTML() {
    return `
        <div class="checkout-step">
            <h3>Payment Information</h3>
            <form class="checkout-form">
                <input type="text" placeholder="Cardholder Name" required>
                <input type="text" placeholder="Card Number" required>
                <div class="form-row">
                    <input type="text" placeholder="MM/YY" required>
                    <input type="text" placeholder="CVV" required>
                </div>
                <div class="payment-methods">
                    <label>
                        <input type="radio" name="payment" value="credit" checked>
                        <span>Credit Card</span>
                    </label>
                    <label>
                        <input type="radio" name="payment" value="paypal">
                        <span>PayPal</span>
                    </label>
                    <label>
                        <input type="radio" name="payment" value="apple">
                        <span>Apple Pay</span>
                    </label>
                </div>
            </form>
        </div>
    `;
}

function getReviewStepHTML() {
    return `
        <div class="checkout-step">
            <h3>Review Your Order</h3>
            <div class="order-review">
                <h4>Order Items</h4>
                <div class="review-items">
                    ${cart.map(item => `
                        <div class="review-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="review-item-details">
                                <h5>${item.name}</h5>
                                <p>Quantity: ${item.quantity}</p>
                                <p class="item-total">$${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function updateCheckoutSummary() {
    const summaryItems = document.getElementById('checkoutSummaryItems');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutShipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

function nextCheckoutStep() {
    if (currentCheckoutStep < 3) {
        currentCheckoutStep++;
        updateCheckoutStep();
    } else {
        completeOrder();
    }
}

function prevCheckoutStep() {
    if (currentCheckoutStep > 1) {
        currentCheckoutStep--;
        updateCheckoutStep();
    }
}

function completeOrder() {
    const orderNumber = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
    
    // Close checkout modal
    closeCheckoutModal();
    
    // Show success modal
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('successModal').style.display = 'flex';
    
    showNotification('Order placed successfully!', 'success');
}

function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Form submissions
function submitContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    // Simulate form submission
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        document.getElementById('contactForm').reset();
    }, 2000);
}

function subscribeNewsletter(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        showNotification('Successfully subscribed to newsletter!', 'success');
        event.target.reset();
    }, 1500);
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    // Close search overlay
    if (event.target.id === 'searchOverlay') {
        toggleSearchOverlay();
    }
    
    // Close product modal
    if (event.target.id === 'productModal') {
        closeProductModal();
    }
    
    // Close checkout modal
    if (event.target.id === 'checkoutModal') {
        closeCheckoutModal();
    }
    
    // Close success modal
    if (event.target.id === 'successModal') {
        closeSuccessModal();
    }
    
    // Close sidebars
    if (event.target.classList.contains('cart-sidebar') || 
        event.target.classList.contains('wishlist-sidebar') || 
        event.target.classList.contains('compare-sidebar')) {
        
        if (event.target === event.currentTarget) {
            event.target.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    // Escape key closes modals
    if (event.key === 'Escape') {
        if (document.getElementById('searchOverlay').style.display === 'flex') {
            toggleSearchOverlay();
        }
        if (document.getElementById('productModal').style.display === 'flex') {
            closeProductModal();
        }
        if (document.getElementById('checkoutModal').style.display === 'flex') {
            closeCheckoutModal();
        }
        if (document.getElementById('successModal').style.display === 'flex') {
            closeSuccessModal();
        }
        
        // Close sidebars
        document.querySelectorAll('.cart-sidebar.open, .wishlist-sidebar.open, .compare-sidebar.open').forEach(sidebar => {
            sidebar.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    }
});