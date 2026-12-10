/* =========================================================
   NOCTECH — Catálogo de Produtos
   ========================================================= */

// Aqui estão os produtos da loja. 
// A "categoria" deve bater com o ID da página (perifericos, camisas, quadrinhos)
const produtos = [
  // --- PERIFÉRICOS ---
  { id: 1, categoria: 'perifericos', tipo: 'mouse', nome: 'Mouse Gamer NightOw-v1 3000dpi', preco: 80.00, img: 'img/perifericos/mouse1.png' },
  { id: 2, categoria: 'perifericos', tipo: 'mouse', nome: 'Mouse Sem OWffice para escritório', preco: 30.00, img: 'img/perifericos/mouse2.png' },
  { id: 3, categoria: 'perifericos', tipo: 'teclado', nome: 'Teclado Mecânico RGB NocTech modelo TKL', preco: 230.00, img: 'img/perifericos/teclado1.png' },
  { id: 4, categoria: 'perifericos', tipo: 'teclado', nome: 'Teclado Mecânico 65% portátil DarkOw gamer', preco: 115.00, img: 'img/perifericos/Teclado2.png' },
  
  // --- CAMISAS ---
  { id: 5, categoria: 'camisas', tipo: 'minimalista', nome: 'Camisa Coruja Neon', preco: 89.90, img: 'img/camisas/coruja_neon.png' },
  { id: 6, categoria: 'camisas', tipo: 'minimalista', nome: 'Camisa Code & Coffee', preco: 79.90, img: 'img/camisas/drink_coffee.png' },
  { id: 7, categoria: 'camisas', tipo: 'estampada', nome: 'Camisa Waluigi', preco: 90.35, img: 'img/camisas/waluigi.png' },
  { id: 8, categoria: 'camisas', tipo: 'estampada', nome: 'Camisa Sakana', preco: 90.35, img: 'img/camisas/Mario.png' },
  // --- QUADRINHOS ---
  { id: 9, categoria: 'quadrinhos', tipo: 'manga', nome: 'Mangá: Jiujitsu-Tá sem', preco: 35.00, img: 'img/quadrinhos/jiujitsutasem.png' },
  { id: 10, categoria: 'quadrinhos', tipo: 'hq', nome: 'HQ: Bait man', preco: 45.00, img: 'img/quadrinhos/baitman.png' }
];

// Função que desenha os produtos na tela
function renderizarProdutos(categoria, filtroTipo = 'todos') {
  const container = document.getElementById('grid-produtos');
  if (!container) return; // Se não estiver na página de produtos, para aqui

  // Limpa o container antes de desenhar
  container.innerHTML = '';

  // Filtra os produtos pela categoria da página E pelo botão que o usuário clicou
  const produtosFiltrados = produtos.filter(p => 
    p.categoria === categoria && (filtroTipo === 'todos' || p.tipo === filtroTipo)
  );

  // Se não tiver produtos, avisa
  if (produtosFiltrados.length === 0) {
    container.innerHTML = '<p class="text-center text-secondary w-100">Nenhum produto encontrado.</p>';
    return;
  }

  // Para cada produto, cria um Card do Bootstrap
  produtosFiltrados.forEach(produto => {
    const cardHTML = `
      <div class="col-md-4 col-lg-3 mb-4">
        <div class="card card-geek h-100">
          <img src="${produto.img}" class="card-img-top p-3" alt="${produto.nome}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fs-6">${produto.nome}</h5>
            <p class="card-text text-primary fw-bold mt-auto">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <button class="btn btn-outline-primary btn-sm mt-2 btn-comprar" data-id="${produto.id}">
              <i class="bi bi-cart-plus"></i> Adicionar
            </button>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += cardHTML;
  });

  // Depois de desenhar, adiciona o evento de clique em cada botão "Adicionar"
  document.querySelectorAll('.btn-comprar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      adicionarAoCarrinho(id); // Essa função está no carrinho.js
    });
  });
}