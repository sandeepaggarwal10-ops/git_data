document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            name: 'Sleek Gadget',
            price: '$99.99',
            description: 'A very sleek and modern gadget for your daily needs.',
            imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=580&auto=format&fit=crop'
        },
        {
            name: 'Vintage Camera',
            price: '$249.99',
            description: 'Capture moments in style with this vintage camera.',
            imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=764&auto=format&fit=crop'
        },
        {
            name: 'Wireless Headphones',
            price: '$129.99',
            description: 'Immerse yourself in music with these wireless headphones.',
            imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=870&auto=format&fit=crop'
        },
        {
            name: 'Smart Watch',
            price: '$199.99',
            description: 'Stay connected and track your fitness with this smart watch.',
            imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=764&auto=format&fit=crop'
        },
        {
            name: 'Modern Backpack',
            price: '$79.99',
            description: 'A stylish and functional backpack for your adventures.',
            imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb6e0e5c8?q=80&w=687&auto=format&fit=crop'
        },
        {
            name: 'Minimalist Plant Pot',
            price: '$29.99',
            description: 'Add a touch of green to your space with this pot.',
            imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=872&auto=format&fit=crop'
        },
        {
            name: 'Desk Lamp',
            price: '$49.99',
            description: 'Brighten up your workspace with this modern desk lamp.',
            imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=870&auto=format&fit=crop'
        },
        {
            name: 'Cozy Mug',
            price: '$19.99',
            description: 'Enjoy your favorite beverage in this cozy mug.',
            imageUrl: 'https://images.unsplash.com/photo-1514432324626-a42372d54557?q=80&w=774&auto=format&fit=crop'
        }
    ];

    const productGrid = document.getElementById('products');

    function renderProducts() {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                    <p>${product.description}</p>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

    // Set initial theme based on system preference
    if (prefersDarkScheme.matches) {
        body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
    });

    renderProducts();
});