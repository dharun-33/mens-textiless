document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');
    
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            icon.style.color = 'var(--primary-color)';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            if(window.scrollY <= 50) {
                icon.style.color = 'var(--white)';
            }
        }
    });

    // Close menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuIcon.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            if(window.scrollY <= 50) {
                icon.style.color = 'var(--white)';
            }
        });
    });

    // Product Fetching and Filtering
    const productsContainer = document.getElementById('products-container');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Fetch products from the backend API
    fetch('/api/products')
        .then(response => response.json())
        .then(products => {
            // Render all products initially
            renderProducts(products);

            // Add event listeners to filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    filterBtns.forEach(b => b.classList.remove('active'));
                    // Add active class to clicked button
                    btn.classList.add('active');

                    const filterValue = btn.getAttribute('data-filter');

                    // Filter products logic
                    const productCards = document.querySelectorAll('.product-card');
                    productCards.forEach(card => {
                        if (filterValue === 'all') {
                            card.style.display = 'block';
                        } else if (card.getAttribute('data-category') === filterValue) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            if (productsContainer) {
                productsContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">Failed to load products. Please check the backend connection.</p>';
            }
        });

    function renderProducts(products) {
        if (!productsContainer) return;
        productsContainer.innerHTML = ''; // Clear container

        products.forEach(product => {
            const productHTML = `
                <div class="product-card" data-category="${product.category}">
                    <div class="product-img">
                        <img src="${product.image}" alt="${product.alt}">
                        <div class="product-action">
                            <a href="#contact"><i class="fas fa-shopping-bag"></i> Buy In Store</a>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <span class="category">${product.categoryName}</span>
                        <div class="product-price">${product.price}</div>
                    </div>
                </div>
            `;
            productsContainer.insertAdjacentHTML('beforeend', productHTML);
        });
    }

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section, header');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
