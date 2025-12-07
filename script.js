// Main application data and state
const GroceryApp = {
    // Data storage
    categories: [
        {
            id: 1,
            name: "Fresh Produce",
            description: "Highest demand",
            color: "#2ecc71",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Fruits", items: ["Seasonal fruits", "Tropical imports", "Organic options"] },
                { name: "Vegetables", items: ["Leafy greens", "Root vegetables", "Salad kits"] },
                { name: "Herbs and aromatics", items: ["Fresh herbs", "Garlic", "Ginger", "Chili"] },
                { name: "Pre cut and ready to cook", items: ["Chopped veggies", "Fruit platters", "Stir fry mixes"] }
            ]
        },
        {
            id: 2,
            name: "Dairy and Eggs",
            description: "Daily essentials",
            color: "#3498db",
            image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Milk and alternatives", items: ["Regular", "Lactose free", "Almond", "Oat", "Soy milk"] },
                { name: "Cheese", items: ["Blocks", "Shredded", "Slices", "Artisanal", "Vegan"] },
                { name: "Yogurt and curd", items: ["Greek yogurt", "Probiotic drinks", "Flavored options"] },
                { name: "Butter and cream", items: ["Cooking butter", "Spreads", "Whipping cream"] },
                { name: "Eggs", items: ["Free range", "Organic", "Omega 3", "Quail eggs"] }
            ]
        },
        {
            id: 3,
            name: "Meat and Seafood",
            description: "Premium",
            color: "#e74c3c",
            image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Chicken", items: ["Whole", "Cuts", "Boneless", "Marinated"] },
                { name: "Red meat", items: ["Beef", "Lamb", "Pork with various cuts"] },
                { name: "Seafood", items: ["Fish fillets", "Prawns", "Crabs", "Shellfish"] },
                { name: "Processed", items: ["Sausages", "Bacon", "Cold cuts", "Ready to cook kebabs"] }
            ]
        },
        {
            id: 4,
            name: "Pantry Staples",
            description: "Essential ingredients",
            color: "#f39c12",
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Grains and pulses", items: ["Rice varieties", "Lentils", "Beans", "Quinoa"] },
                { name: "Flours and baking", items: ["All purpose", "Whole wheat", "Specialty flours"] },
                { name: "Cooking oils", items: ["Olive", "Sunflower", "Mustard", "Coconut oil"] },
                { name: "Spices and seasonings", items: ["Whole spices", "Powder mixes", "Salt", "Pepper"] },
                { name: "Sugar and sweeteners", items: ["White and brown sugar", "Honey", "Jaggery", "Sweeteners"] }
            ]
        },
        {
            id: 5,
            name: "Beverages",
            description: "Drinks for all occasions",
            color: "#9b59b6",
            image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Tea and coffee", items: ["Premium teas", "Coffee beans", "Instant coffee"] },
                { name: "Soft drinks", items: ["Carbonated drinks", "Juices", "Energy drinks"] },
                { name: "Health drinks", items: ["Protein shakes", "Kombucha", "Green teas"] },
                { name: "Water", items: ["Mineral water", "Flavored water", "Soda"] }
            ]
        },
        {
            id: 6,
            name: "Snacks and Sweets",
            description: "Treats and munchies",
            color: "#1abc9c",
            image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Chips and crisps", items: ["Potato chips", "Tortilla chips", "Popcorn"] },
                { name: "Cookies and biscuits", items: ["Cream biscuits", "Digestive", "Gluten free"] },
                { name: "Chocolates and candy", items: ["Bars", "Boxes", "Sugar free options"] },
                { name: "Nuts and dry fruits", items: ["Roasted", "Salted and raw varieties"] }
            ]
        },
        {
            id: 7,
            name: "Frozen Foods",
            description: "Quick and convenient",
            color: "#34495e",
            image: "https://images.unsplash.com/photo-1572715376701-9d3ce8c20e0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Ready meals", items: ["Pizzas", "Pasta", "Indian and Asian meals"] },
                { name: "Frozen vegetables and fruits", items: ["Peas", "Corn", "Berries"] },
                { name: "Frozen meat and seafood", items: ["Fish", "Chicken", "Prawns"] },
                { name: "Desserts", items: ["Ice cream", "Frozen yogurt", "Pastries"] }
            ]
        },
        {
            id: 8,
            name: "Bakery and Bread",
            description: "Freshly baked goods",
            color: "#d35400",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Fresh bread", items: ["White", "Brown", "Multigrain", "Sourdough"] },
                { name: "Buns and rolls", items: ["Burger buns", "Dinner rolls", "Bagels"] },
                { name: "Cakes and pastries", items: ["Fresh cakes", "Muffins", "Celebration cakes"] },
                { name: "Local specialties", items: ["Regional breads and artisan items"] }
            ]
        },
        {
            id: 9,
            name: "Health and Wellness",
            description: "For a healthier you",
            color: "#27ae60",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Organic", items: ["Certified organic produce and packaged foods"] },
                { name: "Diet specific", items: ["Keto", "Vegan", "Gluten free", "Diabetic friendly"] },
                { name: "Supplements", items: ["Protein powder", "Vitamins", "Superfoods"] },
                { name: "Ayurvedic and natural", items: ["Herbal products and traditional foods"] }
            ]
        },
        {
            id: 10,
            name: "World Cuisines",
            description: "International flavors",
            color: "#8e44ad",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Italian", items: ["Pasta", "Sauces", "Olive oils", "Cheeses"] },
                { name: "Mexican", items: ["Tacos", "Salsa", "Tortillas", "Spices"] },
                { name: "Asian", items: ["Noodles", "Soy sauces", "Curry pastes", "Coconut milk"] },
                { name: "Middle Eastern", items: ["Hummus", "Tahini", "Pita bread", "Spices"] }
            ]
        },
        {
            id: 11,
            name: "Baby and Kids",
            description: "For little ones",
            color: "#e84393",
            image: "https://images.unsplash.com/photo-1584839404049-94c3cbbc5c8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Baby food", items: ["Purees", "Cereals", "Organic snacks"] },
                { name: "Kids snacks", items: ["Healthy cookies", "Juice boxes", "Lunchbox items"] },
                { name: "Formula and nutrition", items: ["Milk powders and supplements"] }
            ]
        },
        {
            id: 12,
            name: "Pet Supplies",
            description: "For your furry friends",
            color: "#00cec9",
            image: "https://images.unsplash.com/photo-1591946653351-35d68f1ffb04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            subcategories: [
                { name: "Pet food", items: ["Dry and wet food for dogs, cats and more"] },
                { name: "Treats and snacks", items: ["Training treats and dental sticks"] },
                { name: "Accessories", items: ["Litter", "Basic grooming", "Toys"] }
            ]
        }
    ],

    products: [
        // Fresh Produce
        { id: 1, name: "Organic Apples", category: "Fresh Produce", price: 3.99, image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Organic" },
        { id: 2, name: "Fresh Bananas", category: "Fresh Produce", price: 1.99, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Local" },
        { id: 3, name: "Mixed Salad Greens", category: "Fresh Produce", price: 4.49, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 4, name: "Baby Carrots", category: "Fresh Produce", price: 2.99, image: "https://images.unsplash.com/photo-1598170845058-78131a90f4bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Dairy and Eggs
        { id: 5, name: "Organic Milk", category: "Dairy and Eggs", price: 4.99, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Organic" },
        { id: 6, name: "Free Range Eggs (Dozen)", category: "Dairy and Eggs", price: 5.49, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Free Range" },
        { id: 7, name: "Greek Yogurt", category: "Dairy and Eggs", price: 3.99, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 8, name: "Cheddar Cheese", category: "Dairy and Eggs", price: 6.99, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Meat and Seafood
        { id: 9, name: "Chicken Breast", category: "Meat and Seafood", price: 8.99, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 10, name: "Salmon Fillets", category: "Meat and Seafood", price: 12.99, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Fresh" },
        { id: 11, name: "Ground Beef", category: "Meat and Seafood", price: 7.99, image: "https://images.unsplash.com/photo-1602476527208-6f741b1bc0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Pantry Staples
        { id: 12, name: "Basmati Rice", category: "Pantry Staples", price: 9.99, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 13, name: "Extra Virgin Olive Oil", category: "Pantry Staples", price: 14.99, image: "https://images.unsplash.com/photo-1533050487297-09b450131914?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Premium" },
        { id: 14, name: "Organic Honey", category: "Pantry Staples", price: 8.49, image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Organic" },
        
        // Beverages
        { id: 15, name: "Premium Coffee Beans", category: "Beverages", price: 12.99, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Premium" },
        { id: 16, name: "Green Tea", category: "Beverages", price: 5.99, image: "https://images.unsplash.com/photo-1597481499751-6d2c84cdee61?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Snacks and Sweets
        { id: 17, name: "Potato Chips", category: "Snacks and Sweets", price: 3.49, image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 18, name: "Dark Chocolate", category: "Snacks and Sweets", price: 4.99, image: "https://images.unsplash.com/photo-1575377427642-087cf684f29d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Frozen Foods
        { id: 19, name: "Vegetable Pizza", category: "Frozen Foods", price: 6.99, image: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 20, name: "Mixed Berries", category: "Frozen Foods", price: 5.49, image: "https://images.unsplash.com/photo-1572715376701-9d3ce8c20e0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Bakery and Bread
        { id: 21, name: "Fresh Sourdough Bread", category: "Bakery and Bread", price: 4.99, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Fresh" },
        { id: 22, name: "Chocolate Croissants", category: "Bakery and Bread", price: 8.99, image: "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Health and Wellness
        { id: 23, name: "Protein Powder", category: "Health and Wellness", price: 24.99, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2988d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "High Protein" },
        { id: 24, name: "Organic Granola", category: "Health and Wellness", price: 7.99, image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Organic" },
        
        // World Cuisines
        { id: 25, name: "Italian Pasta", category: "World Cuisines", price: 3.99, image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 26, name: "Soy Sauce", category: "World Cuisines", price: 4.49, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        
        // Baby and Kids
        { id: 27, name: "Baby Food Puree", category: "Baby and Kids", price: 2.99, image: "https://images.unsplash.com/photo-1584839404049-94c3cbbc5c8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", badge: "Organic" },
        
        // Pet Supplies
        { id: 28, name: "Dry Dog Food", category: "Pet Supplies", price: 19.99, image: "https://images.unsplash.com/photo-1591946653351-35d68f1ffb04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 29, name: "Cat Treats", category: "Pet Supplies", price: 5.99, image: "https://images.unsplash.com/photo-1574231164645-d6f0e8553590?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
    ],

    cart: [],
    currentPage: 'home',

    // Initialize the application
    init: function() {
        this.loadCart();
        this.setupEventListeners();
        this.renderHomeCategories();
        this.renderCategoriesPage();
        this.renderStoreProducts();
        this.updateCartCount();
        this.showPage('home');
    },

    // Setup all event listeners
    setupEventListeners: function() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                this.showPage(page);
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                e.target.classList.add('active');
            });
        });

        // Cart link
        document.getElementById('cart-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('cart');
        });

        // Shop now button
        document.getElementById('shop-now-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('store');
        });

        // Voice search
        document.getElementById('voice-search-btn').addEventListener('click', () => {
            this.toggleVoiceSearch();
        });

        // Close modals
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeAllModals();
            });
        });

        // Login/Signup buttons
        document.getElementById('login-btn').addEventListener('click', () => {
            this.showModal('login-modal');
        });

        document.getElementById('signup-btn').addEventListener('click', () => {
            this.showModal('signup-modal');
        });

        // Switch between login and signup
        document.getElementById('show-signup').addEventListener('click', (e) => {
            e.preventDefault();
            this.closeAllModals();
            this.showModal('signup-modal');
        });

        document.getElementById('show-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.closeAllModals();
            this.showModal('login-modal');
        });

        // Form submissions
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login functionality would be implemented in a real application');
            this.closeAllModals();
        });

        document.getElementById('signup-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Signup functionality would be implemented in a real application');
            this.closeAllModals();
        });

        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.filterProducts(e.target.value);
        });

        // Category filter
        document.getElementById('category-filter').addEventListener('change', (e) => {
            this.filterProductsByCategory(e.target.value);
        });

        // Sort filter
        document.getElementById('sort-filter').addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });

        // Checkout button
        document.getElementById('checkout-btn').addEventListener('click', () => {
            if (this.cart.length === 0) {
                alert('Your cart is empty. Add some items before checkout.');
                return;
            }
            alert('Checkout functionality would be implemented in a real application. Total: $' + this.getCartTotal().toFixed(2));
        });

        // Mobile menu
        document.querySelector('.mobile-menu-btn').addEventListener('click', () => {
            document.querySelector('.main-nav').classList.toggle('active');
        });

        // Click outside modals to close
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });
    },

    // Show a specific page
    showPage: function(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show the requested page
        document.getElementById(`${pageName}-page`).classList.add('active');
        this.currentPage = pageName;
        
        // Update page-specific content
        if (pageName === 'cart') {
            this.renderCart();
        }
    },

    // Render categories on home page
    renderHomeCategories: function() {
        const container = document.getElementById('home-categories');
        if (!container) return;
        
        // Show only 6 categories on home page
        const homeCategories = this.categories.slice(0, 6);
        
        let html = '';
        homeCategories.forEach(category => {
            html += `
                <div class="category-card">
                    <div class="category-image">
                        <img src="${category.image}" alt="${category.name}">
                    </div>
                    <div class="category-content">
                        <h3>${category.name} <i class="fas fa-chevron-down"></i></h3>
                        <p>${category.description}</p>
                        <div class="subcategories">
                            ${category.subcategories.map(sub => `
                                <div class="subcategory-item">
                                    <span>${sub.name}</span>
                                    <span class="item-count">${sub.items.length} items</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        
        // Add click events to category cards
        container.querySelectorAll('.category-card').forEach((card, index) => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.subcategories')) {
                    card.classList.toggle('active');
                }
            });
        });
    },

    // Render full categories page
    renderCategoriesPage: function() {
        const container = document.getElementById('categories-list');
        if (!container) return;
        
        let html = '';
        this.categories.forEach(category => {
            html += `
                <div class="category-card">
                    <div class="category-image">
                        <img src="${category.image}" alt="${category.name}">
                    </div>
                    <div class="category-content">
                        <h3>${category.name} <i class="fas fa-chevron-down"></i></h3>
                        <p>${category.description}</p>
                        <div class="subcategories">
                            ${category.subcategories.map(sub => `
                                <div class="subcategory-item">
                                    <span><strong>${sub.name}:</strong> ${sub.items.join(', ')}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        
        // Add click events to category cards
        container.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.subcategories')) {
                    card.classList.toggle('active');
                }
            });
        });
        
        // Populate category filter dropdown
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            let options = '<option value="all">All Categories</option>';
            this.categories.forEach(category => {
                options += `<option value="${category.name}">${category.name}</option>`;
            });
            categoryFilter.innerHTML = options;
        }
    },

    // Render products on store page
    renderStoreProducts: function(products = this.products) {
        const container = document.getElementById('products-list');
        if (!container) return;
        
        if (products.length === 0) {
            container.innerHTML = '<div class="no-products"><p>No products found. Try a different search.</p></div>';
            return;
        }
        
        let html = '';
        products.forEach(product => {
            const inCart = this.cart.find(item => item.id === product.id);
            const quantity = inCart ? inCart.quantity : 1;
            
            html += `
                <div class="product-card">
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-content">
                        <h3>${product.name}</h3>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-actions">
                            <div class="quantity-control">
                                <button class="quantity-btn" data-id="${product.id}" data-action="decrease">-</button>
                                <input type="text" class="quantity-input" value="${quantity}" readonly data-id="${product.id}">
                                <button class="quantity-btn" data-id="${product.id}" data-action="increase">+</button>
                            </div>
                            <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                                ${inCart ? '<i class="fas fa-check"></i> In Cart' : '<i class="fas fa-cart-plus"></i> Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        
        // Add event listeners to product buttons
        container.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-id'));
                this.addToCart(productId);
            });
        });
        
        container.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-id'));
                const action = e.target.getAttribute('data-action');
                
                if (action === 'increase') {
                    this.increaseQuantity(productId);
                } else {
                    this.decreaseQuantity(productId);
                }
            });
        });
    },

    // Add product to cart
    addToCart: function(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.renderStoreProducts();
        
        if (this.currentPage === 'cart') {
            this.renderCart();
        }
        
        // Show feedback
        this.showNotification(`${product.name} added to cart!`);
    },

    // Increase quantity of a product
    increaseQuantity: function(productId) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity += 1;
            this.saveCart();
            this.updateCartCount();
            this.renderStoreProducts();
            
            if (this.currentPage === 'cart') {
                this.renderCart();
            }
        }
    },

    // Decrease quantity of a product
    decreaseQuantity: function(productId) {
        const itemIndex = this.cart.findIndex(item => item.id === productId);
        if (itemIndex !== -1) {
            if (this.cart[itemIndex].quantity > 1) {
                this.cart[itemIndex].quantity -= 1;
            } else {
                this.cart.splice(itemIndex, 1);
            }
            
            this.saveCart();
            this.updateCartCount();
            this.renderStoreProducts();
            
            if (this.currentPage === 'cart') {
                this.renderCart();
            }
        }
    },

    // Remove item from cart
    removeFromCart: function(productId) {
        const itemIndex = this.cart.findIndex(item => item.id === productId);
        if (itemIndex !== -1) {
            this.cart.splice(itemIndex, 1);
            this.saveCart();
            this.updateCartCount();
            this.renderStoreProducts();
            this.renderCart();
            
            this.showNotification('Item removed from cart');
        }
    },

    // Render cart page
    renderCart: function() {
        const container = document.getElementById('cart-items-container');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        
        if (this.cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            container.innerHTML = '';
            document.getElementById('subtotal').textContent = '$0.00';
            document.getElementById('total-price').textContent = '$2.99';
            return;
        }
        
        emptyCartMessage.style.display = 'none';
        
        let html = '';
        let subtotal = 0;
        
        this.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            html += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                            <input type="text" class="quantity-input" value="${item.quantity}" readonly data-id="${item.id}">
                            <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        </div>
                        <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                        <button class="remove-item" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        
        // Update totals
        const deliveryFee = 2.99;
        const total = subtotal + deliveryFee;
        
        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('total-price').textContent = `$${total.toFixed(2)}`;
        
        // Add event listeners to cart buttons
        container.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-id'));
                const action = e.target.getAttribute('data-action');
                
                if (action === 'increase') {
                    this.increaseQuantity(productId);
                } else {
                    this.decreaseQuantity(productId);
                }
            });
        });
        
        container.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-id'));
                this.removeFromCart(productId);
            });
        });
    },

    // Get cart total
    getCartTotal: function() {
        const subtotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        return subtotal + 2.99; // Add delivery fee
    },

    // Update cart count in header
    updateCartCount: function() {
        const count = this.cart.reduce((total, item) => total + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
    },

    // Filter products by search term
    filterProducts: function(searchTerm) {
        if (!searchTerm.trim()) {
            this.renderStoreProducts();
            return;
        }
        
        const filtered = this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        this.renderStoreProducts(filtered);
    },

    // Filter products by category
    filterProductsByCategory: function(category) {
        if (category === 'all') {
            this.renderStoreProducts();
            return;
        }
        
        const filtered = this.products.filter(product => product.category === category);
        this.renderStoreProducts(filtered);
    },

    // Sort products
    sortProducts: function(sortBy) {
        let sortedProducts = [...this.products];
        
        switch(sortBy) {
            case 'price-low':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                // Default sorting
                break;
        }
        
        this.renderStoreProducts(sortedProducts);
    },

    // Voice search functionality
    toggleVoiceSearch: function() {
        this.showModal('voice-modal');
        
        // Check if browser supports speech recognition
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            document.getElementById('voice-status').textContent = 'Voice search is not supported in your browser.';
            return;
        }
        
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        
        document.getElementById('voice-status').textContent = 'Listening... Speak now!';
        document.querySelector('.voice-icon').classList.add('listening');
        
        recognition.start();
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('voice-result').textContent = `You said: "${transcript}"`;
            document.getElementById('voice-status').textContent = 'Processing your request...';
            
            // Close modal after 1.5 seconds
            setTimeout(() => {
                this.closeAllModals();
                
                // Set search input and filter products
                document.getElementById('search-input').value = transcript;
                this.filterProducts(transcript);
                this.showPage('store');
            }, 1500);
        };
        
        recognition.onerror = (event) => {
            document.getElementById('voice-status').textContent = 'Error occurred in recognition: ' + event.error;
            document.querySelector('.voice-icon').classList.remove('listening');
        };
        
        recognition.onend = () => {
            document.querySelector('.voice-icon').classList.remove('listening');
        };
    },

    // Show modal
    showModal: function(modalId) {
        document.getElementById(modalId).classList.add('active');
    },

    // Close all modals
    closeAllModals: function() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    },

    // Show notification
    showNotification: function(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--primary);
            color: white;
            padding: 15px 20px;
            border-radius: var(--radius);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 3000;
            transform: translateX(120%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    },

    // Save cart to localStorage
    saveCart: function() {
        localStorage.setItem('groceryCart', JSON.stringify(this.cart));
    },

    // Load cart from localStorage
    loadCart: function() {
        const savedCart = localStorage.getItem('groceryCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    GroceryApp.init();
});