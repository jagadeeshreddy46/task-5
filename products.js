const productsData = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones Pro",
        category: "electronics",
        price: 99.99,
        originalPrice: 129.99,
        image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.5,
        reviews: 128,
        description: "Premium wireless headphones with active noise cancellation, superior sound quality, and 30-hour battery life. Perfect for audiophiles and professionals."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "electronics",
        price: 299.99,
        originalPrice: 399.99,
        image: "https://www.smartwatchspex.com/wp-content/uploads/2019/11/Apple-Watch-Series-5-44mm.jpg",
        rating: 4.8,
        reviews: 256,
        description: "Advanced smartwatch with health monitoring, GPS tracking, water resistance, and extended battery life. Track your fitness goals effortlessly."
    },
    {
        id: 3,
        name: "Designer Leather Jacket",
        category: "fashion",
        price: 189.99,
        originalPrice: 249.99,
        image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.3,
        reviews: 89,
        description: "Premium genuine leather jacket with modern design, superior craftsmanship, and timeless style. A wardrobe essential for any fashion enthusiast."
    },
    {
        id: 4,
        name: "Modern Coffee Maker Deluxe",
        category: "home",
        price: 149.99,
        originalPrice: 199.99,
        image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.6,
        reviews: 175,
        description: "Programmable coffee maker with built-in grinder, thermal carafe, and multiple brewing options. Start your day with the perfect cup of coffee."
    },
    {
        id: 5,
        name: "Professional Camera Lens 85mm",
        category: "electronics",
        price: 499.99,
        originalPrice: 649.99,
        image: "https://images.pexels.com/photos/606541/pexels-photo-606541.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.9,
        reviews: 312,
        description: "High-quality 85mm portrait lens for professional photography with superior optics, fast autofocus, and exceptional image stabilization."
    },
    {
        id: 6,
        name: "Casual Summer Dress",
        category: "fashion",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.2,
        reviews: 67,
        description: "Comfortable and stylish summer dress made from breathable fabric. Perfect for casual occasions, beach trips, and warm weather."
    },
    {
        id: 7,
        name: "Ergonomic Office Chair Pro",
        category: "home",
        price: 249.99,
        originalPrice: 329.99,
        image: "https://images.pexels.com/photos/586958/pexels-photo-586958.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.7,
        reviews: 203,
        description: "Premium ergonomic office chair with lumbar support, adjustable height, breathable mesh, and 360-degree swivel for maximum comfort."
    },
    {
        id: 8,
        name: "Smartphone Case Premium Shield",
        category: "electronics",
        price: 29.99,
        originalPrice: 39.99,
        image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.1,
        reviews: 94,
        description: "Durable smartphone case with military-grade protection, wireless charging compatibility, and precision cutouts for all ports."
    },
    {
        id: 9,
        name: "Minimalist Travel Backpack",
        category: "fashion",
        price: 69.99,
        originalPrice: 89.99,
        image: "https://images.pexels.com/photos/1545558/pexels-photo-1545558.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.4,
        reviews: 156,
        description: "Stylish minimalist backpack perfect for work, travel, and daily use. Features multiple compartments, laptop sleeve, and water-resistant material."
    },
    {
        id: 10,
        name: "Smart Home Hub Assistant",
        category: "electronics",
        price: 129.99,
        originalPrice: 159.99,
        image: "https://images.pexels.com/photos/699459/pexels-photo-699459.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.5,
        reviews: 187,
        description: "Voice-controlled smart home hub with built-in speakers, home automation features, and compatibility with major smart home devices."
    },
    {
        id: 11,
        name: "Decorative Plant Collection",
        category: "home",
        price: 45.99,
        originalPrice: 59.99,
        image: "https://images.pexels.com/photos/1005644/pexels-photo-1005644.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.3,
        reviews: 78,
        description: "Beautiful set of three decorative plants perfect for modern home and office spaces. Low maintenance and air-purifying properties."
    },
    {
        id: 12,
        name: "Athletic Running Shoes Pro",
        category: "fashion",
        price: 119.99,
        originalPrice: 149.99,
        image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.6,
        reviews: 234,
        description: "High-performance running shoes with advanced cushioning, breathable design, and superior grip for all terrains and weather conditions."
    },
    {
        id: 13,
        name: "Wireless Charging Pad",
        category: "electronics",
        price: 39.99,
        originalPrice: 49.99,
        image: "https://images.pexels.com/photos/6190326/pexels-photo-6190326.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.4,
        reviews: 112,
        description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and overheating protection."
    },
    {
        id: 14,
        name: "Designer Sunglasses Classic",
        category: "fashion",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.2,
        reviews: 95,
        description: "Classic designer sunglasses with UV protection, polarized lenses, and lightweight frame. Perfect for any outdoor activity."
    },
    {
        id: 15,
        name: "Stethescope Professional Set",
        category: "home",
        price: 159.99,
        originalPrice: 199.99,
        image: "https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.8,
        reviews: 167,
        description: "Professional chef's stethesscope set with high-carbon steel blades, ergonomic handles, and magnetic attract block for safe storage."
    },
    {
        id: 16,
        name: "Bluetooth Speaker Portable",
        category: "electronics",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.5,
        reviews: 143,
        description: "Portable Bluetooth speaker with 360-degree sound, waterproof design, and 12-hour battery life. Perfect for outdoor adventures."
    }
];

// Global state variables
let currentProducts = [...productsData];
let filteredProducts = [...productsData];
let displayedProducts = 8;
let currentFilter = 'all';
let currentSort = 'default';

// Core product rendering functions
function renderProducts(reset = false) {
    if (reset) {
        displayedProducts = 8;
    }
    
    const productsGrid = document.getElementById('productsGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (!productsGrid) return;
    
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    if (reset) {
        productsGrid.innerHTML = '';
    }
    
    // Add fade-in animation delay
    productsToShow.forEach((product, index) => {
        if (index >= displayedProducts - 8 || reset) {
            const productCard = createProductCard(product);
            productCard.style.animationDelay = `${(index % 8) * 0.1}s`;
            productsGrid.appendChild(productCard);
        }
    });
    
    // Show/hide load more button
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredProducts.length > displayedProducts ? 'block' : 'none';
    }
    
    // Trigger animation for new cards
    setTimeout(() => {
        document.querySelectorAll('.product-card:not(.animate-in)').forEach(card => {
            card.classList.add('animate-in');
        });
    }, 50);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    card.onclick = () => openProductModal(product.id);
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-actions">
                <button class="action-btn ${isInWishlist(product.id) ? 'active' : ''}" 
                        onclick="event.stopPropagation(); toggleWishlistItem(${product.id})" 
                        title="Add to Wishlist" id="wishlist-${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="action-btn ${isInCompare(product.id) ? 'active' : ''}" 
                        onclick="event.stopPropagation(); toggleCompareItem(${product.id})" 
                        title="Add to Compare" id="compare-${product.id}">
                    <i class="fas fa-balance-scale"></i>
                </button>
                <button class="action-btn" onclick="event.stopPropagation(); openProductModal(${product.id})" 
                        title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
            ${discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">
                <span class="current-price">$${product.price}</span>
                ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
            </div>
            <div class="product-rating">
                <div class="stars">${generateStars(product.rating)}</div>
                <span class="rating-text">${product.rating} (${product.reviews})</span>
            </div>
            <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i>
                Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star star"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt star"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star star empty"></i>';
    }
    
    return starsHTML;
}

// Filter and sort functions
function filterProducts(category) {
    currentFilter = category;
    
    // Update filter button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`)?.classList.add('active');
    
    // Apply filter
    if (category === 'all') {
        filteredProducts = [...currentProducts];
    } else {
        filteredProducts = currentProducts.filter(product => product.category === category);
    }
    
    // Re-apply current sort
    if (currentSort !== 'default') {
        applySorting(currentSort);
    }
    
    renderProducts(true);
}

function sortProducts(sortType) {
    currentSort = sortType;
    applySorting(sortType);
    renderProducts(true);
}

function applySorting(sortType) {
    switch (sortType) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Reset to original order based on current filter
            if (currentFilter === 'all') {
                filteredProducts = [...productsData];
            } else {
                filteredProducts = productsData.filter(product => product.category === currentFilter);
            }
    }
}

function searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        // Reset to current filter
        if (currentFilter === 'all') {
            filteredProducts = [...productsData];
        } else {
            filteredProducts = productsData.filter(product => product.category === currentFilter);
        }
    } else {
        filteredProducts = productsData.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Re-apply current sort if not default
    if (currentSort !== 'default') {
        applySorting(currentSort);
    }
    
    renderProducts(true);
}

function performSearch(query) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = query;
        searchProducts(query);
    }
    toggleSearchOverlay();
}

function loadMoreProducts() {
    displayedProducts += 8;
    renderProducts();
}

// Utility functions
function getProductById(id) {
    return productsData.find(product => product.id === id);
}

function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

function isInCompare(productId) {
    return compareList.some(item => item.id === productId);
}

function updateWishlistUI() {
    wishlist.forEach(item => {
        const btn = document.getElementById(`wishlist-${item.id}`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

function updateCompareUI() {
    compareList.forEach(item => {
        const btn = document.getElementById(`compare-${item.id}`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (navMenu && mobileToggle) {
        navMenu.classList.toggle('mobile-active');
        mobileToggle.classList.toggle('active');
    }
}

// Initialize products
function initProducts() {
    renderProducts(true);
    updateWishlistUI();
    updateCompareUI();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initProducts);