document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('product-grid');
    const brandFiltersContainer = document.getElementById('brand-filters');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    let allProducts = [];
    let cart = [];

    // WhatsApp Configuration
    const whatsappNumber = "5588921919768";

    // Mapeamento de marcas comuns baseado no texto
    const knownBrands = ["New Balance", "Nike", "Adidas", "Puma", "Vans", "Asics", "Mizuno", "Jordan"];

    async function loadProducts() {
        try {
            const response = await fetch('produtos.json');
            const data = await response.json();
            allProducts = data;
            
            generateBrandFilters(data);
            renderProducts(data);
        } catch (error) {
            console.error('Erro ao carregar os produtos:', error);
            gridContainer.innerHTML = '<p style="text-align:center; width:100%;">Não foi possível carregar o catálogo no momento.</p>';
        }
    }

    function generateBrandFilters(products) {
        let brands = new Set();
        
        products.forEach(p => {
            let titleUpper = p.title.toUpperCase();
            let found = false;
            for (let b of knownBrands) {
                if (titleUpper.includes(b.toUpperCase())) {
                    brands.add(b);
                    p.brand = b; // Atribui marca ao produto
                    found = true;
                    break;
                }
            }
            if (!found) p.brand = "Outros";
        });

        // Adiciona as abas na tela
        brands.add("Outros");
        brands.forEach(brand => {
            const btn = document.createElement('button');
            btn.className = 'filter-tab';
            btn.setAttribute('data-brand', brand);
            btn.innerText = brand;
            btn.addEventListener('click', () => filterByBrand(brand, btn));
            brandFiltersContainer.appendChild(btn);
        });

        // Evento para aba "Todos" (que já está no HTML)
        const allBtn = document.querySelector('.filter-tab[data-brand="all"]');
        if(allBtn) {
            allBtn.addEventListener('click', (e) => filterByBrand('all', e.target));
        }
    }

    function filterByBrand(brand, activeBtn) {
        // Atualiza botões ativos
        document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        activeBtn.classList.add('active');

        if (brand === 'all') {
            renderProducts(allProducts);
        } else {
            const filtered = allProducts.filter(p => p.brand === brand);
            renderProducts(filtered);
        }
    }

    function parsePrice(priceStr) {
        let clean = priceStr.replace('R$', '').trim().replace(/\./g, '').replace(',', '.');
        return parseFloat(clean) || 0;
    }

    function renderProducts(products) {
        gridContainer.innerHTML = ''; 
        
        if (products.length === 0) {
            gridContainer.innerHTML = '<p style="text-align:center; width:100%;">Nenhum produto encontrado nesta categoria.</p>';
            return;
        }

        products.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';

            card.innerHTML = `
                <div class="img-container">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="card-info">
                    <h3>${product.title}</h3>
                    <div class="price">${product.price}</div>
                    
                    <select class="size-selector" id="size-${index}">
                        <option value="" disabled selected>Escolha o Tamanho</option>
                        <option value="34">34</option>
                        <option value="35">35</option>
                        <option value="36">36</option>
                        <option value="37">37</option>
                        <option value="38">38</option>
                        <option value="39">39</option>
                        <option value="40">40</option>
                        <option value="41">41</option>
                        <option value="42">42</option>
                        <option value="43">43</option>
                        <option value="44">44</option>
                    </select>

                    <button class="buy-btn" data-id="${index}">
                        Adicionar ao Carrinho
                    </button>
                </div>
            `;
            
            gridContainer.appendChild(card);
            
            // Adicionar ao carrinho evento
            card.querySelector('.buy-btn').addEventListener('click', () => {
                const sizeSelect = document.getElementById(`size-${index}`);
                const size = sizeSelect.value;
                
                if (!size) {
                    alert('Por favor, selecione um tamanho antes de adicionar ao carrinho!');
                    return;
                }

                addToCart({
                    title: product.title,
                    priceStr: product.price,
                    priceVal: parsePrice(product.price),
                    image: product.image,
                    size: size,
                    id: Date.now() // id unico
                });
            });
        });
    }

    // -- LÓGICA DO CARRINHO --
    
    function addToCart(item) {
        cart.push(item);
        updateCartUI();
        openCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    function updateCartUI() {
        cartCountEl.innerText = cart.length;
        cartItemsContainer.innerHTML = '';
        
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; color:#94a3b8; margin-top: 20px;">Seu carrinho está vazio.</p>';
        } else {
            cart.forEach(item => {
                total += item.priceVal;
                const el = document.createElement('div');
                el.className = 'cart-item';
                el.innerHTML = `
                    <img src="${item.image}" alt="">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-size">Tamanho: ${item.size}</div>
                        <div class="cart-item-price">${item.priceStr}</div>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">&times;</button>
                `;
                cartItemsContainer.appendChild(el);
                
                el.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id));
            });
        }

        cartTotalPriceEl.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    }

    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    document.getElementById('cart-open-btn').addEventListener('click', openCart);
    document.getElementById('cart-close-btn').addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Finalizar no WhatsApp
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Adicione produtos ao carrinho antes de finalizar!');
            return;
        }

        let text = "*NOVO PEDIDO - JP SNEAKERS*%0A%0A";
        text += "*Itens escolhidos:*%0A";
        
        let total = 0;
        cart.forEach((item, i) => {
            text += `${i+1}. ${item.title}%0A`;
            text += `   Tamanho: ${item.size}%0A`;
            text += `   Valor: ${item.priceStr}%0A%0A`;
            total += item.priceVal;
        });

        text += `*TOTAL DA COMPRA: R$ ${total.toFixed(2).replace('.', ',')}*%0A%0A`;
        text += "Gostaria de saber como realizar o pagamento e detalhes sobre o envio!";

        const waUrl = `https://wa.me/${whatsappNumber}?text=${text}`;
        window.open(waUrl, '_blank');
    });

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

    // Inicia a loja
    loadProducts();
});
