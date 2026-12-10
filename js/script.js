/* =========================================================
   NOCTECH — Script principal
   Responsável por:
   - Atualizar o ano no footer
   - Mostrar/esconder o botão "voltar ao topo"
   - Scroll suave para âncoras (se usarmos)
   ========================================================= */

// Espera o DOM carregar antes de executar (boa prática)
document.addEventListener('DOMContentLoaded', () => {

  // ---------- 1. Ano dinâmico no footer ----------
  const anoEl = document.getElementById('ano');
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // ---------- 2. Botão "voltar ao topo" ----------
  const btnTopo = document.getElementById('btn-topo');

  // Escuta o evento de scroll na janela
  window.addEventListener('scroll', () => {
    // Se o usuário rolou mais de 300px, mostra o botão
    if (window.scrollY > 300) {
      btnTopo.classList.remove('d-none'); // 'd-none' é classe Bootstrap que esconde
    } else {
      btnTopo.classList.add('d-none');
    }
  });

  // Ao clicar, rola suavemente para o topo
  if (btnTopo) {
    btnTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});