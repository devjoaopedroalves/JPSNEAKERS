document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('product-grid');

    // Função para buscar os produtos no JSON local
    async function loadProducts() {
        try {
            const response = await fetch('produtos.json');
            const products = await response.json();
            renderProducts(products);
        } catch (error) {
            console.error('Erro ao carregar os produtos:', error);
            gridContainer.innerHTML = '<p style="text-align:center; width:100%;">Não foi possível carregar o catálogo no momento.</p>';
        }
    }

    // Função para renderizar cada produto no HTML
    function renderProducts(products) {
        gridContainer.innerHTML = ''; // Limpa o grid

        products.forEach(product => {
            // Cria o elemento do card
            const card = document.createElement('div');
            card.className = 'product-card';

            // Cria o conteúdo interno
            card.innerHTML = `
                <div class="img-container">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="card-info">
                    <h3>${product.title}</h3>
                    <div class="price">${product.price}</div>
                    <button class="buy-btn" data-title="${product.title}" data-price="${product.price}">
                        Comprar Agora
                    </button>
                </div>
            `;
            
            gridContainer.appendChild(card);
        });

        // Adiciona evento aos botões de comprar
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const title = e.target.getAttribute('data-title');
                const price = e.target.getAttribute('data-price');
                
                // Mensagem formatada para o WhatsApp
                const msg = `Olá! Tenho interesse no tênis: *${title}* por ${price}.`;
                const phone = "5511999999999"; // Substitua pelo número real da loja
                
                // Redireciona para o WhatsApp
                window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
            });
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.6)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Inicia o carregamento
    loadProducts();
});
