const pokemons = [
            { id: 1, nome: "Charmander", tipo: "fogo", preco: 89.90, descricao: "Pequeno lagarto de fogo, muito leal.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png" },
            { id: 2, nome: "Squirtle", tipo: "água", preco: 79.90, descricao: "Tartaruguinha jato d'água.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png" },
            { id: 3, nome: "Pikachu", tipo: "elétrico", preco: 99.90, descricao: "O mais famoso, eletrizante!", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" },
            { id: 4, nome: "Bulbasaur", tipo: "planta", preco: 74.90, descricao: "Planta nas costas e muita doçura.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png" },
            { id: 5, nome: "Mewtwo", tipo: "lendário", preco: 499.90, descricao: "Pokémon lendário supremo.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png" },
            { id: 6, nome: "Gyarados", tipo: "água", preco: 259.90, descricao: "Terrível e imponente serpente.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png" },
            { id: 7, nome: "Arcanine", tipo: "fogo", preco: 219.90, descricao: "Lendário pela velocidade e nobreza.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png" },
            { id: 8, nome: "Zapdos", tipo: "elétrico", preco: 389.90, descricao: "Ave lendária dos trovões.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/145.png" },
            { id: 9, nome: "Venusaur", tipo: "planta", preco: 189.90, descricao: "Evolução final com flor gigante.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png" },
            { id: 10, nome: "Ho-Oh", tipo: "lendário", preco: 599.90, descricao: "Ave arco-íris, traz felicidade.", imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png" }
        ];

        let cart = [];


        function saveCart() {
            localStorage.setItem("pokemonCart", JSON.stringify(cart));
        }

        function loadCart() {
            const stored = localStorage.getItem("pokemonCart");
            if (stored) {
                try {
                    cart = JSON.parse(stored);
                } catch (e) { cart = []; }
            } else {
                cart = [];
            }
            updateCartUI();
            updateCartCount();
        }

        function addToCart(pokemonId) {
            const existing = cart.find(item => item.id === pokemonId);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ id: pokemonId, quantity: 1 });
            }
            saveCart();
            updateCartUI();
            updateCartCount();

            const btn = document.querySelector(`.add-to-cart[data-id='${pokemonId}']`);
            if (btn) {
                const originalHtml = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Capturado!';
                setTimeout(() => {
                    btn.innerHTML = originalHtml;
                }, 800);
            }
        }

        function removeFromCart(pokemonId) {
            const index = cart.findIndex(item => item.id === pokemonId);
            if (index !== -1) {
                cart.splice(index, 1);
                saveCart();
                updateCartUI();
                updateCartCount();
            }
        }

        function updateQuantity(pokemonId, newQty) {
            if (newQty <= 0) {
                removeFromCart(pokemonId);
                return;
            }
            const item = cart.find(i => i.id === pokemonId);
            if (item) {
                item.quantity = newQty;
                saveCart();
                updateCartUI();
                updateCartCount();
            }
        }

        function getPokemonById(id) {
            return pokemons.find(p => p.id === id);
        }

        function updateCartCount() {
            const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
            document.getElementById("cartCount").innerText = totalItems;
        }

        function updateCartUI() {
            const cartList = document.getElementById("cartItemsList");
            const totalSpan = document.getElementById("cartTotalAmount");
            if (!cartList) return;

            if (cart.length === 0) {
                cartList.innerHTML = '<li class="empty-cart">🎒 Nenhum Pokémon no time... Que tal adotar um?</li>';
                totalSpan.innerText = "R$ 0,00";
                return;
            }

            let total = 0;
            let html = "";
            for (let item of cart) {
                const pokemon = getPokemonById(item.id);
                if (!pokemon) continue;
                const subtotal = pokemon.preco * item.quantity;
                total += subtotal;
                html += `
        <li class="cart-item">
          <div class="cart-item-img">
            <img src="${pokemon.imagem}" alt="${pokemon.nome}">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-name">${pokemon.nome} ${pokemon.tipo === 'lendário' ? '⭐' : ''}</div>
            <div class="cart-item-price">R$ ${pokemon.preco.toFixed(2)}</div>
            <div class="cart-item-qty">
              <button class="qty-decr" data-id="${pokemon.id}">-</button>
              <span>${item.quantity}</span>
              <button class="qty-incr" data-id="${pokemon.id}">+</button>
              <button class="remove-item" data-id="${pokemon.id}"><i class="fas fa-trash-alt"></i></button>
            </div>
          </div>
          <div>R$ ${subtotal.toFixed(2)}</div>
        </li>
      `;
            }
            cartList.innerHTML = html;
            totalSpan.innerText = `R$ ${total.toFixed(2)}`;


            document.querySelectorAll('.qty-decr').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(btn.dataset.id);
                    const item = cart.find(i => i.id === id);
                    if (item && item.quantity > 1) updateQuantity(id, item.quantity - 1);
                    else if (item) removeFromCart(id);
                });
            });
            document.querySelectorAll('.qty-incr').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(btn.dataset.id);
                    const item = cart.find(i => i.id === id);
                    if (item) updateQuantity(id, item.quantity + 1);
                });
            });
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(btn.dataset.id);
                    removeFromCart(id);
                });
            });
        }

        let activeFilter = "todos";

        function renderPokemons() {
            const grid = document.getElementById("pokemonGrid");
            let filtered = [...pokemons];
            if (activeFilter !== "todos") {
                filtered = pokemons.filter(p => p.tipo === activeFilter);
            }
            if (filtered.length === 0) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:50px;">⚠️ Nenhum Pokémon desse tipo disponível no momento. Escolha outro filtro!</div>`;
                return;
            }

            grid.innerHTML = filtered.map(poke => `
      <div class="pokemon-card" data-tipo="${poke.tipo}">
        <div class="pokemon-img">
          <img src="${poke.imagem}" alt="${poke.nome}" loading="lazy">
        </div>
        <div class="pokemon-info">
          <div class="pokemon-name">
            ${poke.nome}
            <span class="pokemon-type">${poke.tipo.toUpperCase()}</span>
          </div>
          <div class="pokemon-description">${poke.descricao}</div>
          <div class="pokemon-price">R$ ${poke.preco.toFixed(2)}</div>
          <button class="add-to-cart" data-id="${poke.id}"><i class="fas fa-pokeball"></i> Capturar</button>
        </div>
      </div>
    `).join('');


            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(btn.dataset.id);
                    addToCart(id);
                });
            });
        }

        function setupFilters() {
            const btns = document.querySelectorAll('.filter-btn');
            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    btns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    activeFilter = btn.dataset.filter;
                    renderPokemons();
                });
            });
        }


        function setupCartModal() {
            const modal = document.getElementById("cartModal");
            const cartIcon = document.getElementById("cartIcon");
            const closeBtn = document.getElementById("closeCartBtn");
            const checkoutBtn = document.getElementById("checkoutBtn");

            function openModal() {
                modal.style.display = "flex";
                updateCartUI();
            }
            function closeModal() {
                modal.style.display = "none";
            }
            cartIcon.addEventListener("click", openModal);
            closeBtn.addEventListener("click", closeModal);
            modal.addEventListener("click", (e) => {
                if (e.target === modal) closeModal();
            });
            checkoutBtn.addEventListener("click", () => {
                if (cart.length === 0) {
                    alert("Você ainda não capturou nenhum Pokémon! Adicione ao carrinho.");
                    return;
                }
                const totalSpan = document.getElementById("cartTotalAmount").innerText;
                alert(`🏆 Compra realizada com sucesso! Total: ${totalSpan}\nObrigado por escolher o PokéMarket! Seu time está mais forte.`);
                cart = [];
                saveCart();
                updateCartUI();
                updateCartCount();
                renderPokemons();
                closeModal();
            });
        }

        function setupHeroExplore() {
            const exploreBtn = document.getElementById("exploreBtn");
            if (exploreBtn) {
                exploreBtn.addEventListener("click", () => {
                    const gridSection = document.getElementById("pokemonGrid");
                    if (gridSection) {
                        gridSection.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                });
            }
        }

        function init() {
            loadCart();
            renderPokemons();
            setupFilters();
            setupCartModal();
            setupHeroExplore();
        }

        init();
