# Noctech — Loja Geek

## 1. Identificação do Projeto
**Nome do Negócio:** Noctech  
**Slogan:** "Tecnologia para quem vive depois da meia-noite."  
**Descrição:** A Noctech é uma loja virtual fictícia voltada para o público geek, gamer e otaku. O e-commerce conta com três categorias principais de produtos: Periféricos (mouses e teclados), Camisas (minimalistas e estampadas) e Quadrinhos & Mangás (HQs e mangás). O site oferece uma experiência de compra fluida e imersiva, com sistema de filtros por categoria e um carrinho de compras funcional.

## 2. Justificativa do Tema
O tema "loja geek" foi escolhido por sua forte apelo visual e proximidade com o público jovem e entusiasta de tecnologia. A identidade visual foi construída em torno de uma coruja (mascote), que simboliza sabedoria, mistério e hábitos noturnos, combinando perfeitamente com o conceito da loja. O uso de uma paleta escura (Dark Mode) com detalhes em neon (roxo e ciano) remete ao universo gamer e cyberpunk. A finalidade do site é simular um e-commerce real, aplicando conceitos de usabilidade, design responsivo, manipulação de dados no navegador e interatividade.

## 3. Fluxo de Desenvolvimento
O projeto foi planejado e desenvolvido seguindo as seguintes etapas:
1. **Planejamento e Identidade Visual:** Definição do nome (Noctech), paleta de cores, tipografia (Orbitron e Inter) e escolha da coruja como símbolo.
2. **Estruturação HTML5:** Criação das páginas (Home, Periféricos, Camisas, Quadrinhos e Contato), dividindo o conteúdo de forma semântica com tags como `<nav>`, `<header>`, `<main>` e `<footer>`.
3. **Estilização com CSS3:** Aplicação da identidade visual, sobrescrevendo os padrões do Bootstrap, criando animações de *hover* (brilho neon) nos cards e garantindo a legibilidade no modo escuro.
4. **Implementação de Funcionalidades com JavaScript:**
   - Criação de um catálogo baseado em um *array* de objetos para facilitar a manutenção.
   - Desenvolvimento de um sistema de filtros dinâmico para separar os produtos por tipo.
   - Implementação do carrinho de compras utilizando `localStorage` para persistência dos dados (os itens não somem ao atualizar a página).
   - Validação do formulário de contato.
5. **Responsividade com Bootstrap:** Utilização do sistema de Grid (colunas) e componentes nativos (Navbar responsiva, Modais, Cards) para garantir que o site funcione em celulares, tablets e desktops.

## 4. Ferramentas e Tecnologias Utilizadas
- **HTML5:** Estruturação e organização do conteúdo.
- **CSS3:** Estilização personalizada, criação de variáveis de cor, animações e transições.
- **JavaScript (ES6):** Lógica de programação, manipulação do DOM, criação dos filtros e lógica do carrinho.
- **Bootstrap 5 (via CDN):** Utilização de componentes (Navbar, Cards, Modal, Botões) e sistema de Grid para responsividade.
- **Bootstrap Icons:** Ícones utilizados na interface (carrinho, lixeira, etc.).
- **Google Fonts:** Tipografias Orbitron (títulos) e Inter (textos).
- **Git e GitHub:** Versionamento de código e armazenamento do repositório.
- **Vercel:** Hospedagem do site.
- **Inteligência Artificial (Gemini / ChatGPT):** A IA foi utilizada como uma assistente de programação para tirar dúvidas sobre a sintaxe do Bootstrap 5, auxiliar na estruturação da lógica do carrinho de compras com `localStorage` e revisar o código. O design, a identidade visual e a lógica de negócio foram definidos pelo autor.

## 5. Links do Projeto
- **Link do Site (Vercel):** https://lojanoctech.vercel.app
- **Link do Repositório (GitHub):** https://github.com/Ariel-rodrigo11/projeto_pw1_loja_artigos_geek_Noctech