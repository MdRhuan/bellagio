/* ============================================================
   Bellagio — clone (HTML/CSS/JS)
   As fotos são representadas por quadrados azuis (.ph) para
   serem substituídas depois.
============================================================ */

/* ---------- Dados dos produtos ----------
   Fonte única para o card (index) e para a página de produto (produto.html?modelo=<id>).
   Cada cor tem: a FOTO DE FRENTE (front, usada no card) e a galeria (photos, usada na página).
   Sem photos, a página usa só a foto de frente.                                        */
const PRODUCTS = {
  oculos: [
    {
      /* Combo casal — bundle de 2 óculos por preço único.
         Não tem cores próprias: usa as cores do primeiro modelo (comboSource).
         As 2 cores são escolhidas na página do produto. */
      id: 'combo-casal',
      name: 'Combo Casal — 2 Óculos de Sol', vendor: 'Bellagio',
      combo: true, comboQty: 2,
      price: 119.90,
      old: 150.00,              // preço "de" (âncora fixa definida pela loja)
      badge: 'Frete grátis',
      description: 'Dois óculos de sol por um preço único. Você escolhe a cor da lente de cada um — iguais ou diferentes. Cada óculos acompanha case e flanela de microfibra.',
      box: [
        '2 óculos de sol (cor da lente à sua escolha)',
        '2 cases em couro sintético personalizadas, com acabamento em relevo e logo da marca',
        '2 flanelas de microfibra para limpeza',
      ],
    },
    {
      id: 'st-marseille',
      name: 'Óculos de Sol Marseille', vendor: 'Bellagio',
      price: 75.90, old: 299.99, rating: 4.7, badge: 'Últimas unidades',
      colors: [
        { name: 'Azul',     hex: '#2f6bff', front: 'assets/produto/st-marseille-01.webp',
          photos: ['assets/produto/st-marseille-01.webp','assets/produto/st-marseille-09.webp','assets/produto/st-marseille-10.webp','assets/produto/st-marseille-11.webp'] },
        { name: 'Preto',    hex: '#1c1c1c', front: 'assets/produto/st-versailles-01.webp',
          photos: ['assets/produto/st-versailles-01.webp','assets/produto/st-versailles-08.webp','assets/produto/st-versailles-09.webp','assets/produto/st-versailles-10.webp'] },
        { name: 'Vermelho', hex: '#d62828', front: 'assets/produto/vermelho-01.webp',
          photos: ['assets/produto/vermelho-01.webp','assets/produto/vermelho-02.webp','assets/produto/vermelho-03.webp'] },
        { name: 'Amarelo',  hex: '#f6dc52', front: 'assets/produto/st-nantes-01.webp',
          photos: ['assets/produto/st-nantes-01.webp','assets/produto/st-nantes-09.webp','assets/produto/st-nantes-10.webp','assets/produto/st-nantes-11.webp'] },
      ],
      specs: [
        { l: 'Formato', v: 'Redonda' },
        { l: 'Material', v: 'Polipropileno' },
        { l: 'Cor da haste', v: 'Preto' },
        { l: 'Dobradiça a dobradiça', v: '135 mm' },
        { l: 'Altura da lente', v: '38 mm' },
        { l: 'Largura da ponte', v: '43,20 mm' },
        { l: 'Comprimento da haste', v: '140 mm' },
        { l: 'Proteção', v: 'UV400' },
      ],
      description: 'Óculos de sol de armação redonda em polipropileno, com proteção UV400 e hastes na cor preta. Escolha a cor da lente. Acompanha case e flanela de microfibra.',
      box: ['Case em couro sintético personalizado, com acabamento em relevo e logo da marca', 'Flanela de microfibra para limpeza'],
    },
    {
      id: 'mistral',
      name: 'Óculos de Sol Mistral', vendor: 'Bellagio',
      price: 75.90, old: 299.99, rating: 5.0, badge: 'Últimas unidades',
      soldOut: true,   // esgotado — desativa a compra no card e na página
      // Variante da página: armação leopardo + lente azul (preto a chegar).
      colors: [
        { name: 'Azul', hex: '#2f6bff', front: 'assets/produto/mistral-01.webp' },
      ],
      specs: [
        { l: 'Formato', v: 'Quadrado arredondado' },
        { l: 'Material', v: 'Polipropileno/Metal' },
        { l: 'Armação', v: 'Leopardo' },
        { l: 'Dobradiça a dobradiça', v: '140 mm' },
        { l: 'Altura da lente', v: '38 mm' },
        { l: 'Largura da ponte', v: '45,20 mm' },
        { l: 'Comprimento da haste', v: '142 mm' },
        { l: 'Proteção', v: 'UVA e UV400' },
      ],
      description: 'Óculos de sol de armação quadrada arredondada, em polipropileno e metal, com proteção UVA e UV400. Armação na estampa leopardo. Acompanha case personalizada e paninho de microfibra.',
      box: ['Case em couro sintético personalizado, com acabamento em relevo e logo da marca', 'Paninho de microfibra para limpeza'],
    },
    {
      id: 'st-lyon',
      name: 'Óculos de Sol Lyon', vendor: 'Bellagio',
      price: 75.90, old: 299.99, badge: 'Últimas unidades',
      soldOut: true,   // esgotado — desativa a compra no card e na página
      colors: [
        { name: 'Verde Escura', hex: '#234d36', front: 'assets/produto/st-lyon-01.webp' },
      ],
      specs: [
        { l: 'Formato', v: 'Redonda' },
        { l: 'Material', v: 'Polipropileno' },
        { l: 'Armação', v: 'Leopardo' },
        { l: 'Cor da haste', v: 'Leopardo' },
        { l: 'Dobradiça a dobradiça', v: '135 mm' },
        { l: 'Altura da lente', v: '38 mm' },
        { l: 'Largura da ponte', v: '43,20 mm' },
        { l: 'Comprimento da haste', v: '140 mm' },
        { l: 'Proteção', v: 'UV400' },
      ],
      description: 'Óculos de sol de armação redonda em polipropileno, com proteção UV400. Armação e hastes na estampa leopardo. Acompanha case personalizada e paninho de microfibra.',
      box: ['Case em couro sintético personalizado, com acabamento em relevo e logo da marca', 'Paninho de microfibra para limpeza'],
    },
  ],
};

/* Procura um produto pelo id (usado pela página de produto). */
function findProduct(id) {
  for (const list of Object.values(PRODUCTS)) {
    const hit = list.find((p) => p.id === id);
    if (hit) return hit;
  }
  return null;
}

/* Modelo-base de um combo: o primeiro modelo (não-combo) com várias cores.
   É dele que saem as cores, specs e fotos usadas pelo combo. */
function comboSource() {
  const models = PRODUCTS.oculos.filter((p) => !p.combo && p.colors && p.colors.length);
  return models.find((p) => p.colors.length > 1) || models[0] || null;
}

/* ---------- Helpers ---------- */
const BRL = (n) => 'R$ ' + n.toFixed(2).replace('.', ',');
const stars = (r) => {
  const full = Math.round(r);
  return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
};

/* ---------- Monta um card de produto ---------- */
function productCard(p) {
  const el = document.createElement('article');
  el.className = p.soldOut ? 'card card--sold' : 'card';

  const rating = p.rating
    ? `<div class="card__rating"><span class="stars">${stars(p.rating)}</span> ${p.rating.toFixed(1)}</div>`
    : '';
  const badge = p.soldOut
    ? `<span class="card__badge card__badge--sold">Esgotado</span>`
    : (p.badge ? `<span class="card__badge">${p.badge}</span>` : '');
  // Preço "de": usa o old explícito do produto; no combo sem old, cai para 2× o preço do modelo-base.
  const oldPrice = p.old || (p.combo && comboSource() ? comboSource().price * (p.comboQty || 2) : undefined);
  const old = oldPrice ? `<span class="card__old">${BRL(oldPrice)}</span>` : '';
  const installment = (p.price / 2);
  const link = p.id ? 'produto.html?modelo=' + p.id : 'produto.html';   // página própria de cada modelo
  let colorIdx = 0;   // cor mostrada no card; sincroniza com os pontos de cor e vai para o carrinho

  // Mídia: combo mostra 2 óculos numa foto; com cores, mostra a FRENTE e deixa trocar a cor;
  // sem cores, mantém o placeholder azul.
  let media;
  if (p.combo && comboSource()) {
    const cs = comboSource();
    const a = cs.colors[0];
    const b = cs.colors[1] || cs.colors[0];   // 2ª cor só para ilustrar — a escolha real é na página
    media = `
      <a class="card__media" href="${link}" aria-label="${p.name}">
        ${badge}
        <div class="card__combo">
          <img src="${a.front}" alt="${p.name} — óculos 1" loading="lazy">
          <img src="${b.front}" alt="${p.name} — óculos 2" loading="lazy">
        </div>
      </a>`;
  } else if (p.colors && p.colors.length) {
    const dots = p.colors
      .map((c, i) => `<span class="${i === 0 ? 'on' : ''}" style="--sw:${c.hex}" title="Lente ${c.name}"></span>`)
      .join('');
    media = `
      <a class="card__media" href="${link}" aria-label="${p.name}">
        ${badge}
        <img class="card__img" src="${p.colors[0].front}" alt="${p.name} — frente, lente ${p.colors[0].name}" loading="lazy">
        <div class="card__dots card__dots--colors">${dots}</div>
      </a>`;
  } else {
    media = `
      <a class="card__media" href="${link}" aria-label="${p.name}">
        ${badge}
        <div class="ph" data-ph="Foto produto · 600×800"></div>
      </a>`;
  }

  el.innerHTML = `
    ${media}
    <h3 class="card__name"><a href="${link}">${p.name}</a></h3>
    ${rating}
    <span class="card__pricelabel">Preço promocional</span>
    <div class="card__prices">${old}<span class="card__price">${BRL(p.price)}</span></div>
    <div class="card__installments">2x ${BRL(installment)} sem juros</div>
    <button class="btn btn--dark card__btn"${p.soldOut ? ' disabled' : ''}>${p.soldOut ? 'Esgotado' : (p.combo ? 'Montar combo' : (p.badge ? 'Adicionar ao carrinho' : 'Escolher opções'))}</button>
  `;

  el.querySelector('.card__btn').addEventListener('click', () => {
    if (p.soldOut) return;
    if (p.combo) { window.location.href = link; return; }   // escolhe as 2 cores na página
    if (p.badge) {
      // Inclui a cor escolhida no card no nome (igual à página de produto), para ir na mensagem.
      const nome = (p.colors && p.colors.length > 1)
        ? `${p.name} — Lente ${p.colors[colorIdx].name}`
        : p.name;
      addToCart({ name: nome, price: p.price }, el.querySelector('.card__img')?.src || null);
    } else {
      window.location.href = link;
    }
  });

  // Troca a cor da FRENTE do óculos ao passar (desktop) ou arrastar (mobile)
  if (p.colors && p.colors.length) {
    const media = el.querySelector('.card__media');
    const img = el.querySelector('.card__img');
    const dots = [...el.querySelectorAll('.card__dots span')];

    const show = (i) => {
      i = Math.max(0, Math.min(p.colors.length - 1, i));
      if (i === colorIdx) return;
      colorIdx = i;
      const c = p.colors[i];
      img.src = c.front;
      img.alt = `${p.name} — frente, lente ${c.name}`;
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    // mapeia a posição horizontal (0→largura) para a cor correspondente
    const scrub = (clientX) => {
      const r = media.getBoundingClientRect();
      show(Math.floor(((clientX - r.left) / r.width) * p.colors.length));
    };

    // Desktop: o cursor varre as cores; ao sair, volta para a principal
    media.addEventListener('mousemove', (e) => scrub(e.clientX));
    media.addEventListener('mouseleave', () => show(0));

    // Clicar num ponto escolhe a cor, sem abrir a página do produto
    dots.forEach((d, i) => {
      d.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); show(i); });
    });

    // Mobile: arrastar para o lado troca a cor; o toque simples ainda abre o produto
    let x0 = null, y0 = null, moved = false;
    media.addEventListener('touchstart', (e) => {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; moved = false;
    }, { passive: true });
    media.addEventListener('touchmove', (e) => {
      if (x0 === null) return;
      const dx = e.touches[0].clientX - x0;
      const dy = e.touches[0].clientY - y0;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
        moved = true;
        scrub(e.touches[0].clientX);
      }
    }, { passive: true });
    media.addEventListener('click', (e) => { if (moved) e.preventDefault(); });
  }

  return el;
}

/* ---------- Renderiza as grades ----------
   Na página de produto é o produto.js que monta o "você também pode gostar" (filtrado). */
const isProductPage = !!document.querySelector('.product-page');
Object.entries(PRODUCTS).forEach(([key, list]) => {
  const grid = document.getElementById('grid-' + key);
  if (grid && !isProductPage) list.forEach((p) => grid.appendChild(productCard(p)));
});

/* ---------- Carrinho (persistido no navegador) ---------- */
const CART_KEY = 'bellagio_cart';
const loadCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } };
const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
const cart = loadCart();   // sobrevive à troca de página e ao refresh
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

function addToCart(p, img) {
  const found = cart.find((i) => i.name === p.name);
  if (found) found.qty += 1;
  else cart.push({ name: p.name, price: p.price, qty: 1, units: p.units || 1, img: img || null });
  saveCart();
  renderCart();
  openDrawer('cartDrawer');
}

function removeFromCart(name) {
  const i = cart.findIndex((x) => x.name === name);
  if (i > -1) cart.splice(i, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
  cartCountEl.textContent = count;
  cartTotalEl.textContent = BRL(total);

  if (!cart.length) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio</p>';
    return;
  }
  cartItemsEl.innerHTML = '';
  cart.forEach((i) => {
    const line = document.createElement('div');
    line.className = 'cart-line';
    const media = i.img
      ? `<img class="cart-line__img" src="${i.img}" alt="${i.name}">`
      : '<div class="ph" data-ph="Foto"></div>';
    line.innerHTML = `
      ${media}
      <div class="cart-line__info">
        <span class="cart-line__name">${i.name}</span>
        <span class="cart-line__price">${i.qty} × ${BRL(i.price)}</span>
        <button class="cart-line__remove">Remover</button>
      </div>`;
    line.querySelector('.cart-line__remove').addEventListener('click', () => removeFromCart(i.name));
    cartItemsEl.appendChild(line);
  });
}

/* ---------- Drawers (menu + carrinho) ---------- */
function openDrawer(id) {
  const d = document.getElementById(id);
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeDrawer(id) {
  const d = document.getElementById(id);
  d.classList.remove('open');
  d.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
document.querySelectorAll('[data-close-cart]').forEach((b) => b.addEventListener('click', () => closeDrawer('cartDrawer')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer('cartDrawer');
    closeSearch();
    if (window.closeCheckout) window.closeCheckout();
  }
});

/* ---------- Busca ---------- */
const searchBar = document.getElementById('searchBar');
const searchInput = searchBar.querySelector('input');
const searchResults = document.getElementById('searchResults');
const allProducts = Object.values(PRODUCTS).flat();   // todos os produtos, de todas as categorias

// Filtra pelo nome e lista os resultados como links para a página de cada produto.
function renderSearchResults() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.hidden = true; searchResults.innerHTML = ''; return; }

  const hits = allProducts.filter((p) => p.name.toLowerCase().includes(q));
  if (!hits.length) {
    searchResults.innerHTML = '';
    const empty = document.createElement('p');
    empty.className = 'search-bar__empty';
    empty.textContent = `Nenhum resultado para "${searchInput.value.trim()}".`;   // textContent evita injeção
    searchResults.appendChild(empty);
  } else {
    searchResults.innerHTML = hits.map((p) => {
      const link = p.id ? 'produto.html?modelo=' + p.id : 'produto.html';
      const img = (p.colors && p.colors[0] && p.colors[0].front)
        || (p.combo && comboSource() && comboSource().colors[0].front)
        || '';
      const media = img ? `<img src="${img}" alt="">` : '';
      const tag = p.soldOut ? ' (esgotado)' : '';
      return `<a class="search-bar__result" href="${link}">${media}<span>` +
             `<span class="search-bar__result-name">${p.name}${tag}</span> ` +
             `<span class="search-bar__result-price">${BRL(p.price)}</span></span></a>`;
    }).join('');
  }
  searchResults.hidden = false;
}

function closeSearch() {
  searchBar.classList.remove('open');
  searchBar.setAttribute('aria-hidden', 'true');
}
document.getElementById('searchBtn').addEventListener('click', () => {
  searchBar.classList.add('open');
  searchBar.setAttribute('aria-hidden', 'false');
  searchInput.focus();
});
searchInput.addEventListener('input', renderSearchResults);
document.getElementById('searchClose').addEventListener('click', closeSearch);

/* ---------- Checkout (pop-up) ---------- */
const CUPOM = {
  desconto: 10, // cada cupom dá -R$10
  codigos: [
    'VILELA10', 'THIAGO10', 'DGK10', 'BICALHO10', 'BONFIOLI10', 'BELA10', 'VICTOR10',
    'PORFIRIO10', 'MAR10', 'JHONATAN10', 'KIM10', 'SAMUEL10', 'MARCELA10', 'PEDRO10',
    'PAULINHA10', 'SORIANI10', 'FABI10', 'RIO10', 'PAULISTA10', 'MOTA10',
  ],
};
let cupomAplicado = false;
let cupomCodigo = '';
const WHATSAPP = '5531989605556'; // 55 (Brasil) + 31 + número

const checkoutModal = document.getElementById('checkoutModal');
if (checkoutModal) {
  const coSummary = document.getElementById('checkoutSummary');
  const coSubtotal = document.getElementById('checkoutSubtotal');
  const coDiscountRow = document.getElementById('checkoutDiscountRow');
  const coDiscount = document.getElementById('checkoutDiscount');
  const coTotal = document.getElementById('checkoutTotal');
  const coFreight = document.getElementById('checkoutFreight');
  const couponInput = document.getElementById('couponInput');
  const couponMsg = document.getElementById('couponMsg');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutDone = document.getElementById('checkoutDone');

  const subtotal = () => cart.reduce((s, i) => s + i.qty * i.price, 0);

  function renderCheckoutSummary() {
    if (!cart.length) {
      coSummary.innerHTML = '<p class="checkout__empty">Seu carrinho está vazio.</p>';
    } else {
      coSummary.innerHTML = cart.map((i) =>
        `<div class="checkout__line"><span>${i.qty}× ${i.name}</span><span>${BRL(i.qty * i.price)}</span></div>`
      ).join('');
    }
    updateCheckoutTotal();
  }

  function updateCheckoutTotal() {
    const sub = subtotal();
    const desc = cupomAplicado ? Math.min(CUPOM.desconto, sub) : 0;
    coSubtotal.textContent = BRL(sub);
    coDiscountRow.style.display = cupomAplicado ? '' : 'none';   // .checkout__row tem display:flex → [hidden] não funciona
    coDiscount.textContent = '- ' + BRL(desc);
    coFreight.textContent = cart.reduce((s, i) => s + i.qty * (i.units || 1), 0) >= 2 ? 'Grátis' : 'A combinar';
    coTotal.textContent = BRL(Math.max(0, sub - desc));
  }

  function openCheckout() {
    cupomAplicado = false;
    cupomCodigo = '';
    couponInput.value = '';
    couponMsg.hidden = true;
    checkoutDone.hidden = true;
    checkoutForm.style.display = '';   // .checkout__form tem display:flex → usar style.display
    renderCheckoutSummary();
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCheckout() {
    checkoutModal.classList.remove('open');
    checkoutModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  window.closeCheckout = closeCheckout;
  window.openCheckout = openCheckout;   // usado pelo "Comprar agora" da página de produto

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) return;
    closeDrawer('cartDrawer');
    openCheckout();
  });
  document.querySelectorAll('[data-close-checkout]').forEach((b) =>
    b.addEventListener('click', closeCheckout)
  );

  // Valida e aplica o código; devolve true se for válido. Partilhada pelo botão e pelo submit.
  function aplicarCupom(code) {
    code = (code || '').trim().toUpperCase();
    if (CUPOM.codigos.includes(code)) {
      cupomAplicado = true;
      cupomCodigo = code;
      return true;
    }
    cupomAplicado = false;
    cupomCodigo = '';
    return false;
  }

  document.getElementById('couponBtn').addEventListener('click', () => {
    if (aplicarCupom(couponInput.value)) {
      couponMsg.textContent = 'Cupom aplicado: -' + BRL(CUPOM.desconto);
      couponMsg.className = 'checkout__coupon-msg is-ok';
    } else {
      couponMsg.textContent = 'Cupom inválido.';
      couponMsg.className = 'checkout__coupon-msg is-err';
    }
    couponMsg.hidden = false;
    updateCheckoutTotal();
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('coNome').value.trim();
    const endereco = document.getElementById('coEndereco').value.trim();
    const bairro = document.getElementById('coBairro').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const tel = document.getElementById('coTel').value.trim();

    // Se o cliente escreveu o cupom mas não clicou "Aplicar", aproveita-o aqui para não o perder na mensagem.
    if (!cupomAplicado && couponInput.value.trim()) aplicarCupom(couponInput.value);

    const sub = subtotal();
    const desc = cupomAplicado ? Math.min(CUPOM.desconto, sub) : 0;
    const total = Math.max(0, sub - desc);
    const qtdTotal = cart.reduce((s, i) => s + i.qty * (i.units || 1), 0);
    const frete = qtdTotal >= 2 ? 'Grátis (2+ unidades)' : 'A combinar';   // sem valor inventado para 1 unidade

    const linhas = ['*NOVO PEDIDO — BELLAGIO*', '', '*Itens:*'];
    cart.forEach((i) => linhas.push(`• ${i.qty}x ${i.name} — ${BRL(i.qty * i.price)}`));
    linhas.push('');
    linhas.push(`*Subtotal:* ${BRL(sub)}`);
    if (cupomAplicado) linhas.push(`*Cupom:* ${cupomCodigo} (-${BRL(desc)})`);
    linhas.push(`*Total a pagar:* ${BRL(total)}`);
    linhas.push(`*Frete:* ${frete}`);
    linhas.push('', '*Dados do cliente:*');
    linhas.push(`Nome: ${nome}`);
    linhas.push(`Telefone: ${tel}`);
    linhas.push(`E-mail: ${email}`);
    linhas.push(`Endereço: ${endereco}`);
    linhas.push(`Bairro: ${bairro}`);

    const url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(linhas.join('\n'));
    window.open(url, '_blank');

    checkoutForm.style.display = 'none';
    checkoutDone.hidden = false;
  });
}

renderCart();

/* ---------- Barra de benefícios rotativa (1 a cada 3s) ---------- */
(() => {
  const items = [...document.querySelectorAll('.benefits__item')];
  if (items.length < 2) return;
  let i = 0;
  setInterval(() => {
    items[i].classList.remove('is-active');
    i = (i + 1) % items.length;
    items[i].classList.add('is-active');
  }, 3000);
})();
