// Products Page - Search and Filter Functionality

document.addEventListener('DOMContentLoaded', function () {
    const productSearch = document.getElementById('productSearch');
    const productSort = document.getElementById('productSort');
    const productGrid = document.getElementById('productGrid');
    const noResults = document.getElementById('noResults');
    const productCount = document.getElementById('productCount');
    const sidebarCategoryButtons = document.querySelectorAll('.sidebar-category-btn');

    if (!productGrid) return; // Not on products page

    let currentCategory = 'all';
    let currentSearchTerm = '';
    let currentSort = 'default';

    // Product data array
    const products = [
        // Tablets (15 products)
        { name: 'Antibiotic Tablets', category: 'tablets', badge: 'New', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Paracetamol Tablets', category: 'tablets', badge: 'Popular', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Ibuprofen Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Aspirin Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Multivitamin Tablets', category: 'tablets', badge: 'New', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Calcium Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Iron Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Zinc Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Vitamin D Tablets', category: 'tablets', badge: 'Popular', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Folic Acid Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Antacid Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Antihistamine Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Blood Pressure Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Diabetes Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Cholesterol Tablets', category: 'tablets', badge: '', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

        // Capsules (12 products)
        { name: 'Omega-3 Capsules', category: 'capsules', badge: 'Popular', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Vitamin E Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Probiotic Capsules', category: 'capsules', badge: 'New', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Antibiotic Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Pain Relief Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Vitamin B Complex Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Ginseng Capsules', category: 'capsules', badge: 'New', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Turmeric Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Garlic Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Green Tea Capsules', category: 'capsules', badge: 'Popular', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Biotin Capsules', category: 'capsules', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Collagen Capsules', category: 'capsules', badge: 'New', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

        // Syrups (10 products)
        { name: 'Cough Syrup', category: 'syrups', badge: 'Popular', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Multivitamin Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Iron Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Calcium Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Digestive Syrup', category: 'syrups', badge: 'New', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Appetite Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Fever Syrup', category: 'syrups', badge: 'Popular', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Antacid Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Liver Tonic Syrup', category: 'syrups', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Energy Syrup', category: 'syrups', badge: 'New', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

        // Injections (8 products)
        { name: 'Vitamin B12 Injection', category: 'injections', badge: '', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Antibiotic Injection', category: 'injections', badge: 'Popular', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Pain Relief Injection', category: 'injections', badge: '', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Insulin Injection', category: 'injections', badge: '', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Iron Injection', category: 'injections', badge: 'New', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Vitamin C Injection', category: 'injections', badge: '', image: 'https://images.unsplash.com/photo-1550572017-4a6e8d5f8e8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Steroid Injection', category: 'injections', badge: '', image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
        { name: 'Vaccine Injection', category: 'injections', badge: 'Popular', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    ];

    // Create product card element
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card loading';
        card.dataset.category = product.category;
        card.dataset.name = product.name;

        const badgeHTML = product.badge ?
            `<span class="absolute top-2 left-2 bg-${product.badge === 'New' ? 'green' : 'blue'}-500 text-white text-xs px-2 py-1 rounded-full z-10">${product.badge}</span>`
            : '';

        card.innerHTML = `
            <div class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div class="relative overflow-hidden">
                    ${badgeHTML}
                    <img src="${product.image}" alt="${product.name}"
                        class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300">
                </div>
                <div class="p-4">
                    <p class="text-xs text-blue-600 font-semibold uppercase mb-1">${product.category}</p>
                    <h3 class="text-base font-bold text-gray-800 mb-2 line-clamp-2">${product.name}</h3>
                    <div class="flex items-center mb-3">
                        <div class="text-yellow-400 text-sm">★★★★★</div>
                        <span class="text-xs text-gray-500 ml-2">(GMP Certified)</span>
                    </div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-lg font-bold text-blue-600">Contact</span>
                        <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">In Stock</span>
                    </div>
                    <button class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-sm">
                        <i class="fas fa-phone mr-2"></i>Enquire Now
                    </button>
                </div>
            </div>
        `;

        return card;
    }

    // Generate product cards
    function generateProductCards() {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const card = createProductCard(product);
            productGrid.appendChild(card);
        });
    }

    // Category Filter (Sidebar)
    sidebarCategoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            sidebarCategoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            filterAndSortProducts();
        });
    });

    // Search Functionality with debounce
    if (productSearch) {
        let searchTimeout;
        productSearch.addEventListener('input', function () {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentSearchTerm = this.value.toLowerCase();
                filterAndSortProducts();
            }, 300);
        });
    }

    // Sort Functionality
    if (productSort) {
        productSort.addEventListener('change', function () {
            currentSort = this.value;
            filterAndSortProducts();
        });
    }

    // Filter and Sort Products
    function filterAndSortProducts() {
        let visibleCount = 0;
        const productCards = document.querySelectorAll('.product-card');
        const productsArray = Array.from(productCards);

        // Filter products
        productsArray.forEach(card => {
            const category = card.dataset.category;
            const name = card.dataset.name.toLowerCase();
            const matchesCategory = currentCategory === 'all' || category === currentCategory;
            const matchesSearch = currentSearchTerm === '' || name.includes(currentSearchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Sort visible products
        const visibleProducts = productsArray.filter(card => card.style.display !== 'none');

        if (currentSort === 'name-asc') {
            visibleProducts.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
        } else if (currentSort === 'name-desc') {
            visibleProducts.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));
        } else if (currentSort === 'category') {
            visibleProducts.sort((a, b) => a.dataset.category.localeCompare(b.dataset.category));
        }

        // Reorder products in DOM
        visibleProducts.forEach(card => productGrid.appendChild(card));

        // Update product count
        if (productCount) {
            productCount.textContent = visibleCount;
        }

        // Show/hide no results message
        if (noResults) {
            if (visibleCount === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
        }

        // Animate visible products
        visibleProducts.forEach((card, index) => {
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = `fadeInUp 0.6s ease ${index * 0.05}s forwards`;
                card.classList.add('loaded');
            }, 10);
        });
    }

    // Initialize
    generateProductCards();
    setTimeout(() => {
        filterAndSortProducts();
        console.log('Products page initialized with', products.length, 'products');
    }, 100);
});
