const products = [
    {
        id: 1,
        name: "Remera Oversized Black",
        price: "180.000 Gs",
        category: "Remeras",
        image: "catalogo/Screenshot 2026-03-10 195933.png"
    },
    {
        id: 2,
        name: "Hoodie Graphic White",
        price: "250.000 Gs",
        category: "Hoodies",
        image: "catalogo/Screenshot 2026-03-10 200002.png"
    },
    {
        id: 3,
        name: "Pantalón Urban Cargo",
        price: "220.000 Gs",
        category: "Urban",
        image: "catalogo/Screenshot 2026-03-10 200022.png"
    },
    {
        id: 4,
        name: "Remera Acid Wash",
        price: "190.000 Gs",
        category: "Remeras",
        image: "catalogo/Screenshot 2026-03-10 200041.png"
    },
    {
        id: 5,
        name: "Hoodie Essential Black",
        price: "260.000 Gs",
        category: "Hoodies",
        image: "catalogo/Screenshot 2026-03-10 200012.png"
    },
    {
        id: 6,
        name: "Bermuda Streetwear",
        price: "170.000 Gs",
        category: "Urban",
        image: "catalogo/Screenshot 2026-03-10 200017.png"
    },
    {
        id: 7,
        name: "Remera Vintage Look",
        price: "185.000 Gs",
        category: "Remeras",
        image: "catalogo/Screenshot 2026-03-10 200035.png"
    },
    {
        id: 8,
        name: "Chaqueta Cortaviento",
        price: "320.000 Gs",
        category: "Urban",
        image: "catalogo/Screenshot 2026-03-10 200047.png"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Mobile Menu Toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
                navLinks.style.padding = '40px';
                navLinks.style.textAlign = 'center';
            }
        });
    }

    // Load Products
    function displayProducts(filter = 'all') {
        productGrid.innerHTML = '';
        
        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(p => p.category === filter);

        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">${product.price}</span>
                    <a href="https://wa.me/595971431919?text=Hola!%20Me%20interesa%20el%20producto:%20${encodeURIComponent(product.name)}" 
                       target="_blank" class="btn-wa-compact">
                        Consultar por WhatsApp
                    </a>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            displayProducts(btn.dataset.filter);
        });
    });

    // Initial Load
    displayProducts();

    // Preloader Removal
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                document.body.classList.remove('loading');
            }, 1000);
        }, 500);
    });

    // Reveal on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .product-card, .category-card').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });
});
