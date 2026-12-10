/* =========================================================
   NOCTECH — Lógica do Carrinho de Compras
   ========================================================= */

// Pega o carrinho do localStorage, ou cria um array vazio se não existir
let carrinho = JSON.parse(localStorage.getItem('noctech-carrinho')) || [];

// Atualiza a tela sempre que o script carrega
document.addEventListener('DOMContentLoaded', () => {
  atualizarCarrinho();
});

// Adicionar produto
function adicionarAoCarrinho(id) {
  // Acha o produto no nosso "banco de dados" (produtos.js)
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;

  // Verifica se o item já está no carrinho
  const itemExistente = carrinho.find(item => item.id === id);

  if (itemExistente) {
    itemExistente.quantidade += 1; // Se já existe, só aumenta a quantidade
  } else {
    carrinho.push({ ...produto, quantidade: 1 }); // Se não, adiciona com qtd 1
  }

  salvarEAtualizar();
  
  // Feedback visual rápido (opcional)
  alert(`${produto.nome} adicionado ao carrinho!`);
}

// Remover produto
function removerDoCarrinho(id) {
  carrinho = carrinho.filter(item => item.id !== id);
  salvarEAtualizar();
}

// Salva no localStorage e atualiza a tela
function salvarEAtualizar() {
  localStorage.setItem('noctech-carrinho', JSON.stringify(carrinho));
  atualizarCarrinho();
}

// Atualiza o badge (bolinha no topo) e o conteúdo do Modal
function atualizarCarrinho() {
  const countEl = document.getElementById('carrinho-count');
  const itensEl = document.getElementById('carrinho-itens');
  const totalEl = document.getElementById('carrinho-total');

  // 1. Atualiza a bolinha com a quantidade total de itens
  if (countEl) {
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    countEl.textContent = totalItens;
  }

  // Se não estiver na página com o modal, para aqui
  if (!itensEl) return;

  // 2. Atualiza a lista dentro do modal
  if (carrinho.length === 0) {
    itensEl.innerHTML = '<p class="text-secondary">Seu carrinho está vazio.</p>';
    if (totalEl) totalEl.textContent = '0,00';
    return;
  }

  itensEl.innerHTML = ''; // Limpa
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    itensEl.innerHTML += `
      <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
        <div>
          <h6 class="mb-0">${item.nome}</h6>
          <small class="text-secondary">Qtd: ${item.quantidade} x R$ ${item.preco.toFixed(2)}</small>
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="removerDoCarrinho(${item.id})">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;
  });

  // 3. Atualiza o total geral
  if (totalEl) totalEl.textContent = total.toFixed(2).replace('.', ',');
}