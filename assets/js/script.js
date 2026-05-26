// Cole aqui o Client ID do PayPal.
// Use Sandbox para teste sem dinheiro real ou Live para usar sua conta real.
// Nunca coloque Secret Key no front-end.
const PAYPAL_CLIENT_ID = "AfxYQIHkTSoPxAKqzBJ-CdsZ9OK55_egSI0VUyoKalnnyPi3Vbpd_yzkJitBdB1-kKiUkMWwcaGZF7gx";
const PAYPAL_CLIENT_ID_PADRAO = "COLE_SEU_CLIENT_ID_AQUI";

const STORAGE_CARRINHO = "copaBrasilStoreCarrinho";
const IMAGEM_FALLBACK = "assets/img/fallback.svg";
const PRODUTOS_POR_PAGINA = 8;

const produtos = [
  {
    id: 1,
    nome: "Conjunto Brasil Treino 2026",
    categoria: "Camisas",
    descricao: "Conjunto verde e amarelo com jaqueta e calça, perfeito para torcida e uso casual.",
    preco: 289.9,
    tamanho: "P ao GG",
    cor: "Verde e amarelo",
    imagem: "assets/img/conjunto_brasil.jpg",
    quantidadeDisponivel: 24
  },
  {
    id: 2,
    nome: "Camisa Brasil Oficial Copa 2026",
    categoria: "Camisas",
    descricao: "Camisa azul do Brasil com escudo CBF, detalhes neon e visual premium para a Copa 2026.",
    preco: 199.9,
    tamanho: "P ao XG",
    cor: "Azul, verde e amarelo",
    imagem: "assets/img/blusa_brasil.jpg",
    quantidadeDisponivel: 32
  },
  {
    id: 3,
    nome: "Camisa Alemanha Copa 2026",
    categoria: "Camisas",
    descricao: "Camisa alternativa de seleção internacional para colecionadores da Copa.",
    preco: 189.9,
    tamanho: "P ao GG",
    cor: "Branco e preto",
    imagem: "assets/img/blusa_alemanha.jpg",
    quantidadeDisponivel: 18
  },
  {
    id: 4,
    nome: "Camisa Argentina Copa 2026",
    categoria: "Camisas",
    descricao: "Camisa temática de seleção sul-americana para quem coleciona produtos da Copa.",
    preco: 189.9,
    tamanho: "P ao GG",
    cor: "Azul claro e branco",
    imagem: "assets/img/blusa argentina.jpg",
    quantidadeDisponivel: 16
  },
  {
    id: 5,
    nome: "Cachecol Brasil Arquibancada",
    categoria: "Acessórios",
    descricao: "Cachecol amarelo do Brasil para usar em jogos, festas e eventos de torcida.",
    preco: 79.9,
    tamanho: "Único",
    cor: "Amarelo e verde",
    imagem: "assets/img/brasil_cachecol.jpg",
    quantidadeDisponivel: 40
  },
  {
    id: 6,
    nome: "Bandeira Brasil Copa",
    categoria: "Acessórios",
    descricao: "Bandeira para decorar ambientes e torcer pelo Brasil durante a Copa.",
    preco: 59.9,
    tamanho: "150 x 90 cm",
    cor: "Verde, amarelo e azul",
    imagem: "assets/img/bandeira.jpg",
    quantidadeDisponivel: 36
  },
  {
    id: 7,
    nome: "Corneta Brasil Torcida",
    categoria: "Acessórios",
    descricao: "Corneta verde e amarela para criar clima de estádio nos jogos do Brasil.",
    preco: 29.9,
    tamanho: "Único",
    cor: "Verde e amarelo",
    imagem: "assets/img/corneta_brasil.jpg",
    quantidadeDisponivel: 55
  },
  {
    id: 8,
    nome: "Corrente Brasil Fan",
    categoria: "Acessórios",
    descricao: "Acessório estilizado com elementos do Brasil para completar o visual da torcida.",
    preco: 69.9,
    tamanho: "Único",
    cor: "Verde, amarelo e azul",
    imagem: "assets/img/corrente_brasil_cintura.jpg",
    quantidadeDisponivel: 22
  },
 
  {
    id: 11,
    nome: "Chuteira Brasil Futsal",
    categoria: "Chuteiras",
    descricao: "Chuteira com cores do Brasil, ideal para quadra e futebol society.",
    preco: 299.9,
    tamanho: "36 ao 43",
    cor: "Branco, verde, azul e amarelo",
    imagem: "assets/img/chuteira_tematica_brasil.jpg",
    quantidadeDisponivel: 14
  },
  {
    id: 12,
    nome: "Chuteira Campo Copa",
    categoria: "Chuteiras",
    descricao: "Chuteira esportiva para campo, com visual moderno e solado resistente.",
    preco: 349.9,
    tamanho: "37 ao 44",
    cor: "Amarelo e preto",
    imagem: "assets/img/chuteira.jpg",
    quantidadeDisponivel: 12
  },
  {
    id: 13,
    nome: "Álbum Copa 2026",
    categoria: "Outros",
    descricao: "Álbum ilustrado da Copa 2026 para colecionar figurinhas das seleções.",
    preco: 44.9,
    tamanho: "Grande",
    cor: "Colorido",
    imagem: "assets/img/album_copa.jpg",
    quantidadeDisponivel: 45
  },
  {
    id: 14,
    nome: "Pacote de Figurinhas Copa",
    categoria: "Outros",
    descricao: "Pacote de figurinhas da Copa 2026 para completar o álbum oficial.",
    preco: 12.9,
    tamanho: "Pacote",
    cor: "Colorido",
    imagem: "assets/img/pacote_figurinha.jpg",
    quantidadeDisponivel: 100
  },
  {
    id: 15,
    nome: "Bola Temática Copa",
    categoria: "Outros",
    descricao: "Bola temática para treino, lazer e decoração de ambiente esportivo.",
    preco: 139.9,
    tamanho: "5",
    cor: "Branco, preto e laranja",
    imagem: "assets/img/bola_futebol_tematica.jpg",
    quantidadeDisponivel: 30
  },
  {
    id: 16,
    nome: "Kit Copa Brasil Completo",
    categoria: "Outros",
    descricao: "Combo com itens de torcida para entrar no clima da Copa do Mundo 2026.",
    preco: 249.9,
    tamanho: "Kit",
    cor: "Verde, amarelo e azul",
    imagem: "assets/img/conjunto_brasil.jpg",
    quantidadeDisponivel: 20
  }
];

let carrinho = [];
let categoriaSelecionada = "Todos";
let termoPesquisa = "";
let paginaAtual = 1;
let paypalRenderKey = "";

function formatarMoeda(valor) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor || 0);
}

function salvarCarrinhoLocalStorage() {
  localStorage.setItem(STORAGE_CARRINHO, JSON.stringify(carrinho));
}

function carregarCarrinhoLocalStorage() {
  try {
    carrinho = JSON.parse(localStorage.getItem(STORAGE_CARRINHO)) || [];
  } catch (erro) {
    carrinho = [];
  }
}

function buscarProdutoPorId(id) {
  return produtos.find((produto) => produto.id === Number(id));
}

function atualizarContadorCarrinho() {
  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
  document.querySelectorAll("[data-cart-count]").forEach((contador) => {
    contador.textContent = totalItens;
  });
}

function criarCardProduto(produto) {
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.onerror=null;this.src='${IMAGEM_FALLBACK}';">
        <span class="product-ribbon">${produto.categoria}</span>
      </div>
      <div class="product-body">
        <span class="category-badge">${produto.categoria}</span>
        <h3>${produto.nome}</h3>
        <p class="product-description">${produto.descricao}</p>
        <div class="product-meta">
          <span class="meta-pill">Tamanho: ${produto.tamanho}</span>
          <span class="meta-pill">Cor: ${produto.cor}</span>
          <span class="meta-pill">Estoque: ${produto.quantidadeDisponivel}</span>
          <span class="meta-pill">Copa 2026</span>
        </div>
        <div class="price-line">
          <strong>${formatarMoeda(produto.preco)}</strong>
        </div>
        <div class="card-actions">
          <button class="btn btn-outline-light" type="button" onclick="abrirDetalhesProduto(${produto.id})">
            <i class="bi bi-eye"></i>
            Detalhes
          </button>
          <button class="btn btn-brazil" type="button" onclick="adicionarAoCarrinho(${produto.id})">
            <i class="bi bi-cart-plus"></i>
            Adicionar
          </button>
        </div>
      </div>
    </article>
  `;
}

function produtosFiltrados() {
  return produtos.filter((produto) => {
    const passaCategoria = categoriaSelecionada === "Todos" || produto.categoria === categoriaSelecionada;
    const conteudo = `${produto.nome} ${produto.descricao} ${produto.categoria} ${produto.cor}`.toLowerCase();
    const passaPesquisa = !termoPesquisa || conteudo.includes(termoPesquisa.toLowerCase());
    return passaCategoria && passaPesquisa;
  });
}

function renderizarProdutos() {
  const lista = document.getElementById("listaProdutos");
  const resumo = document.getElementById("resumoProdutos");
  const paginaTexto = document.getElementById("paginaAtualTexto");
  const btnAnterior = document.getElementById("btnPaginaAnterior");
  const btnProxima = document.getElementById("btnProximaPagina");
  if (!lista) return;

  const filtrados = produtosFiltrados();
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / PRODUTOS_POR_PAGINA));
  if (paginaAtual > totalPaginas) paginaAtual = totalPaginas;

  const inicio = (paginaAtual - 1) * PRODUTOS_POR_PAGINA;
  const pagina = filtrados.slice(inicio, inicio + PRODUTOS_POR_PAGINA);

  lista.innerHTML = pagina.length
    ? pagina.map(criarCardProduto).join("")
    : `<div class="empty-box">Nenhum produto encontrado para essa busca.</div>`;

  if (resumo) resumo.textContent = `${filtrados.length} produto${filtrados.length === 1 ? "" : "s"} encontrado${filtrados.length === 1 ? "" : "s"}.`;
  if (paginaTexto) paginaTexto.textContent = `${paginaAtual} de ${totalPaginas}`;
  if (btnAnterior) btnAnterior.disabled = paginaAtual === 1;
  if (btnProxima) btnProxima.disabled = paginaAtual === totalPaginas;
}

function filtrarPorCategoria(categoria) {
  categoriaSelecionada = categoria;
  paginaAtual = 1;
  renderizarProdutos();
}

function pesquisarProdutos() {
  const campo = document.getElementById("campoPesquisa");
  termoPesquisa = campo ? campo.value.trim() : "";
  paginaAtual = 1;
  renderizarProdutos();
}

function abrirDetalhesProduto(id) {
  const produto = buscarProdutoPorId(id);
  const conteudo = document.getElementById("conteudoModalProduto");
  const modal = document.getElementById("modalProduto");
  if (!produto || !conteudo || !modal || !window.bootstrap) return;

  conteudo.innerHTML = `
    <div class="modal-product-grid">
      <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.onerror=null;this.src='${IMAGEM_FALLBACK}';">
      <div class="modal-product-copy">
        <span class="category-badge">${produto.categoria}</span>
        <h2 id="modalProdutoTitulo" class="mt-3">${produto.nome}</h2>
        <p class="text-white-75">${produto.descricao}</p>
        <div class="product-meta mb-3">
          <span class="meta-pill">Preço: ${formatarMoeda(produto.preco)}</span>
          <span class="meta-pill">Tamanho: ${produto.tamanho}</span>
          <span class="meta-pill">Cor: ${produto.cor}</span>
          <span class="meta-pill">Quantidade: ${produto.quantidadeDisponivel}</span>
        </div>
        <button class="btn btn-brazil btn-lg w-100" type="button" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="bi bi-cart-plus"></i>
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  `;

  bootstrap.Modal.getOrCreateInstance(modal).show();
}

function adicionarAoCarrinho(id) {
  const produto = buscarProdutoPorId(id);
  if (!produto) return;

  const itemExistente = carrinho.find((item) => item.id === Number(id));
  if (itemExistente) {
    itemExistente.quantidade = Math.min(itemExistente.quantidade + 1, produto.quantidadeDisponivel);
  } else {
    carrinho.push({ id: produto.id, quantidade: 1 });
  }

  salvarCarrinhoLocalStorage();
  atualizarContadorCarrinho();
  mostrarToastCarrinho(`${produto.nome} foi adicionado ao carrinho.`);
}

function renderizarCarrinho() {
  const container = document.getElementById("itensCarrinho");
  const subtotalElemento = document.getElementById("subtotalCarrinho");
  const totalElemento = document.getElementById("totalCarrinho");
  if (!container) return;

  if (!carrinho.length) {
    container.innerHTML = `
      <div class="empty-box">
        <h2>Seu carrinho está vazio.</h2>
        <p>Adicione produtos do catálogo para continuar.</p>
        <a class="btn btn-brazil" href="cadastro.html">Ver produtos</a>
      </div>
    `;
  } else {
    container.innerHTML = carrinho.map((item) => {
      const produto = buscarProdutoPorId(item.id);
      if (!produto) return "";
      const subtotal = produto.preco * item.quantidade;
      return `
        <article class="cart-item">
          <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.onerror=null;this.src='${IMAGEM_FALLBACK}';">
          <div>
            <h3>${produto.nome}</h3>
            <p class="text-white-75 mb-1">${produto.categoria} • ${produto.tamanho} • ${produto.cor}</p>
            <p class="mb-1">Preço: <strong>${formatarMoeda(produto.preco)}</strong></p>
            <p class="mb-0">Subtotal: <strong>${formatarMoeda(subtotal)}</strong></p>
            <div class="cart-item-actions">
              <button class="btn btn-outline-light" type="button" onclick="alterarQuantidade(${produto.id}, -1)">
                <i class="bi bi-dash-lg"></i>
              </button>
              <span class="qty-box">${item.quantidade}</span>
              <button class="btn btn-outline-light" type="button" onclick="alterarQuantidade(${produto.id}, 1)">
                <i class="bi bi-plus-lg"></i>
              </button>
              <button class="btn btn-outline-warning" type="button" onclick="removerDoCarrinho(${produto.id})">
                <i class="bi bi-trash"></i>
                Remover
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  const total = calcularTotal();
  if (subtotalElemento) subtotalElemento.textContent = formatarMoeda(total);
  if (totalElemento) totalElemento.textContent = formatarMoeda(total);
  atualizarContadorCarrinho();
  inicializarPayPal();
}

function alterarQuantidade(id, delta) {
  const produto = buscarProdutoPorId(id);
  const item = carrinho.find((produtoCarrinho) => produtoCarrinho.id === Number(id));
  if (!produto || !item) return;

  item.quantidade += delta;
  if (item.quantidade <= 0) {
    removerDoCarrinho(id);
    return;
  }
  item.quantidade = Math.min(item.quantidade, produto.quantidadeDisponivel);

  salvarCarrinhoLocalStorage();
  renderizarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter((item) => item.id !== Number(id));
  salvarCarrinhoLocalStorage();
  renderizarCarrinho();
}

function calcularTotal() {
  return carrinho.reduce((total, item) => {
    const produto = buscarProdutoPorId(item.id);
    return produto ? total + produto.preco * item.quantidade : total;
  }, 0);
}

function carregarPayPalSDK() {
  return new Promise((resolve, reject) => {
    if (window.paypal) {
      resolve();
      return;
    }

    const scriptExistente = document.querySelector("script[data-paypal-sdk]");
    if (scriptExistente) {
      scriptExistente.addEventListener("load", resolve);
      scriptExistente.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.dataset.paypalSdk = "true";
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(PAYPAL_CLIENT_ID.trim())}&currency=BRL&intent=capture`;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

function inicializarPayPal() {
  const container = document.getElementById("paypal-buttons");
  const mensagem = document.getElementById("mensagemPayPal");
  if (!container) return;

  const total = calcularTotal();
  const clientIdPayPal = PAYPAL_CLIENT_ID.trim();
  const renderKey = `${clientIdPayPal}-${total.toFixed(2)}-${carrinho.length}`;

  if (paypalRenderKey === renderKey && window.paypal && container.children.length > 0) return;

  container.innerHTML = "";
  if (mensagem) mensagem.textContent = "";

  if (!carrinho.length || total <= 0) {
    if (mensagem) mensagem.textContent = "Adicione produtos ao carrinho para liberar o pagamento.";
    paypalRenderKey = "";
    return;
  }

  if (!clientIdPayPal || clientIdPayPal === PAYPAL_CLIENT_ID_PADRAO) {
    if (mensagem) {
      mensagem.textContent = "Cole seu Client ID do PayPal na constante PAYPAL_CLIENT_ID em assets/js/script.js.";
    }
    paypalRenderKey = "";
    return;
  }

  paypalRenderKey = renderKey;

  carregarPayPalSDK()
    .then(() => {
      container.innerHTML = "";
      window.paypal.Buttons({
        style: {
          layout: "vertical",
          color: "blue",
          shape: "rect",
          label: "pay"
        },
        createOrder: (data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                description: "Compra Copa Brasil Store 2026",
                amount: {
                  currency_code: "BRL",
                  value: calcularTotal().toFixed(2)
                }
              }
            ]
          });
        },
        onApprove: (data, actions) => {
          return actions.order.capture().then(() => {
            if (mensagem) mensagem.textContent = "Pagamento aprovado com sucesso. Obrigado pela compra!";
            carrinho = [];
            salvarCarrinhoLocalStorage();
            renderizarCarrinho();
          });
        },
        onError: () => {
          if (mensagem) mensagem.textContent = "Não foi possível concluir o pagamento. Verifique o Client ID sandbox.";
        }
      }).render("#paypal-buttons");
    })
    .catch(() => {
      if (mensagem) mensagem.textContent = "Não foi possível carregar o SDK do PayPal. Verifique sua conexão e o Client ID.";
    });
}

function mostrarToastCarrinho(mensagem) {
  const toast = document.getElementById("toastCarrinho");
  const texto = document.getElementById("toastCarrinhoTexto");
  if (!toast || !texto || !window.bootstrap) return;
  texto.textContent = mensagem;
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 2200 }).show();
}

function renderizarDestaques() {
  const container = document.getElementById("produtosDestaque");
  if (!container) return;
  container.innerHTML = produtos.slice(0, 4).map(criarCardProduto).join("");
}

function configurarCatalogo() {
  const campoPesquisa = document.getElementById("campoPesquisa");
  const filtroCategoria = document.getElementById("filtroCategoria");
  const btnAnterior = document.getElementById("btnPaginaAnterior");
  const btnProxima = document.getElementById("btnProximaPagina");

  if (campoPesquisa) campoPesquisa.addEventListener("input", pesquisarProdutos);
  if (filtroCategoria) filtroCategoria.addEventListener("change", () => filtrarPorCategoria(filtroCategoria.value));
  if (btnAnterior) btnAnterior.addEventListener("click", () => {
    paginaAtual = Math.max(1, paginaAtual - 1);
    renderizarProdutos();
  });
  if (btnProxima) btnProxima.addEventListener("click", () => {
    paginaAtual += 1;
    renderizarProdutos();
  });

  renderizarProdutos();
}

function configurarPaginaCategoria() {
  const lista = document.getElementById("listaCategoria");
  if (!lista) return;

  const categoria = document.body.dataset.category || "Todos";
  const produtosDaCategoria = produtos.filter((produto) => produto.categoria === categoria);
  const totalCategoria = document.getElementById("totalCategoria");

  lista.innerHTML = produtosDaCategoria.map(criarCardProduto).join("");
  if (totalCategoria) {
    totalCategoria.textContent = `${produtosDaCategoria.length} produto${produtosDaCategoria.length === 1 ? "" : "s"} nesta categoria`;
  }
}

function configurarContato() {
  const form = document.getElementById("formContato");
  const retorno = document.getElementById("retornoContato");
  if (!form) return;

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      if (retorno) retorno.textContent = "Preencha todos os campos corretamente.";
      return;
    }
    form.reset();
    form.classList.remove("was-validated");
    if (retorno) retorno.textContent = "Mensagem enviada com sucesso. Em breve entraremos em contato.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  carregarCarrinhoLocalStorage();
  atualizarContadorCarrinho();
  renderizarDestaques();
  configurarCatalogo();
  configurarPaginaCategoria();
  renderizarCarrinho();
  configurarContato();
});
