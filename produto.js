/* ============================================================
   Bellagio — página de produto (genérica)
   Lê ?modelo=<id> da URL e monta a página a partir de PRODUCTS (script.js).
   Reaproveita BRL, stars, addToCart, drawers e checkout do script.js.

   Dois modos:
   - normal: 1 modelo, escolhe 1 cor de lente, galeria por cor.
   - combo:  bundle de 2 óculos por preço único. Usa as cores do modelo-base
             (comboSource) e deixa escolher a cor de cada um dos 2 óculos.
============================================================ */

const params = new URLSearchParams(location.search);
const PRODUCT = findProduct(params.get('modelo')) || PRODUCTS.oculos.find((p) => !p.combo) || PRODUCTS.oculos[0];
const IS_COMBO = !!PRODUCT.combo;
const SRC = IS_COMBO ? comboSource() : PRODUCT;   // modelo-base: cores, specs e fotos saem daqui no combo
const COMBO_QTY = PRODUCT.comboQty || 2;

/* ---------- Cabeçalho / infos ---------- */
document.title = PRODUCT.name + ' — Bellagio';

/* Atualiza meta tags por produto (para o Google, que executa JS). Os leitores de
   link sociais não correm JS — por isso a pré-visualização partilhada continua genérica. */
(function updateMeta() {
  const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
  set('meta[name="description"]', `${PRODUCT.name} por ${BRL(PRODUCT.price)}. ${PRODUCT.description || ''}`.trim());
  set('meta[property="og:title"]', PRODUCT.name + ' — Bellagio');
  set('meta[name="twitter:title"]', PRODUCT.name + ' — Bellagio');
  if (PRODUCT.description) {
    set('meta[property="og:description"]', PRODUCT.description);
    set('meta[name="twitter:description"]', PRODUCT.description);
  }
})();

document.getElementById('breadcrumbName').textContent = PRODUCT.name;
document.getElementById('pVendor').textContent = PRODUCT.vendor || 'Bellagio';
document.getElementById('pTitle').textContent = PRODUCT.name;

const ratingEl = document.getElementById('pRating');
if (PRODUCT.rating) {
  ratingEl.innerHTML = `<span class="stars">${stars(PRODUCT.rating)}</span> ${PRODUCT.rating.toFixed(1)}`;
} else {
  ratingEl.style.display = 'none';   // sem avaliação na origem → não inventa estrelas
}

/* ---------- Preço ---------- */
(function renderPrice() {
  const now = PRODUCT.price;
  // Preço "de": old explícito do produto; no combo sem old, cai para 2× o preço do modelo-base.
  const old = PRODUCT.old || (IS_COMBO ? SRC.price * COMBO_QTY : undefined);
  document.getElementById('pNow').textContent = BRL(now);
  const oldEl = document.getElementById('pOld');
  const badgeEl = document.getElementById('pBadge');
  const saveEl = document.getElementById('pSave');
  if (old && old > now) {
    oldEl.textContent = BRL(old);
    badgeEl.textContent = Math.round((1 - now / old) * 100) + '% OFF';
    saveEl.textContent = 'Economize ' + BRL(old - now);
  } else {
    oldEl.style.display = 'none'; badgeEl.style.display = 'none'; saveEl.style.display = 'none';
  }
  document.getElementById('pInstallments').textContent = '2x de ' + BRL(now / 2) + ' sem juros';
})();

/* ---------- Descrição + caixa (iguais nos dois modos) ---------- */
document.getElementById('pDescription').textContent = PRODUCT.description || '';
document.getElementById('pBox').innerHTML = (PRODUCT.box || []).map((x) => `<li>${x}</li>`).join('');

/* ---------- Quantidade (nº de unidades no modo normal; nº de combos no combo) ---------- */
const qtyInput = document.getElementById('qtyInput');
const readQty = () => Math.max(1, parseInt(qtyInput.value, 10) || 1);
document.getElementById('qtyMinus').addEventListener('click', () => { qtyInput.value = Math.max(1, readQty() - 1); });
document.getElementById('qtyPlus').addEventListener('click', () => { qtyInput.value = readQty() + 1; });
qtyInput.addEventListener('change', () => { qtyInput.value = readQty(); });

/* ---------- Elementos de galeria / specs (partilhados) ---------- */
const galMain = document.getElementById('galleryMain');
const galThumbs = document.getElementById('galleryThumbs');
const galCounter = document.getElementById('galCounter');
const galPrev = document.getElementById('galPrev');
const galNext = document.getElementById('galNext');
const specsEl = document.getElementById('pSpecs');

let addCurrent;   // cada modo define a sua versão (usada pelo "adicionar" e "comprar agora")

if (!IS_COMBO) {
  /* ===================== Modo normal ===================== */
  let colorIdx = 0;
  const color = () => PRODUCT.colors[colorIdx];
  const colorPhotos = () => (color().photos && color().photos.length) ? color().photos : [color().front];
  let galIndex = 1;

  function buildThumbs() {
    galThumbs.innerHTML = '';
    const photos = colorPhotos();
    galThumbs.style.display = photos.length < 2 ? 'none' : '';   // uma só foto não precisa de miniaturas
    photos.forEach((src, i) => {
      const t = document.createElement('button');
      t.className = 'gallery__thumb';
      t.setAttribute('aria-label', 'Foto ' + (i + 1));
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${PRODUCT.name} — foto ${i + 1}, lente ${color().name}`;
      t.appendChild(img);
      t.addEventListener('click', () => setPhoto(i + 1));
      galThumbs.appendChild(t);
    });
  }
  function setPhoto(n) {
    const photos = colorPhotos();
    const total = photos.length;
    galIndex = ((n - 1 + total) % total) + 1;
    galMain.innerHTML = `<img src="${photos[galIndex - 1]}" alt="${PRODUCT.name} — foto ${galIndex}, lente ${color().name}">`;
    galCounter.textContent = galIndex + ' / ' + total;
    const solo = total < 2;
    galCounter.style.display = solo ? 'none' : '';
    galPrev.style.display = solo ? 'none' : '';
    galNext.style.display = solo ? 'none' : '';
    [...galThumbs.children].forEach((t, i) => t.classList.toggle('is-active', i === galIndex - 1));
  }
  galPrev.addEventListener('click', () => setPhoto(galIndex - 1));
  galNext.addEventListener('click', () => setPhoto(galIndex + 1));

  const lensValue = document.getElementById('lensValue');
  const lensOpts = document.getElementById('lensOpts');
  function buildSwatches() {
    lensOpts.innerHTML = '';
    PRODUCT.colors.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'swatch' + (i === colorIdx ? ' is-active' : '');
      b.type = 'button';
      b.style.setProperty('--sw', c.hex);
      b.setAttribute('aria-label', c.name);
      b.addEventListener('click', () => setColor(i));
      lensOpts.appendChild(b);
    });
    lensValue.textContent = color().name;
  }
  function setColor(i) {
    colorIdx = i;
    [...lensOpts.children].forEach((b, k) => b.classList.toggle('is-active', k === i));
    lensValue.textContent = color().name;
    buildThumbs();
    setPhoto(1);
    renderSpecs();
  }
  function renderSpecs() {
    const rows = (PRODUCT.specs || []).map((s) => `<div class="spec__row"><span>${s.l}</span><span>${s.v}</span></div>`);
    rows.push(`<div class="spec__row"><span>Cor da lente</span><span>${color().name}</span></div>`);
    specsEl.innerHTML = rows.join('');
  }

  addCurrent = function () {
    const qty = readQty();
    const name = PRODUCT.colors.length > 1 ? `${PRODUCT.name} — Lente ${color().name}` : PRODUCT.name;
    const img = colorPhotos()[galIndex - 1] || color().front;
    for (let i = 0; i < qty; i++) addToCart({ name, price: PRODUCT.price }, img);
  };

  buildSwatches();
  buildThumbs();
  setPhoto(1);
  renderSpecs();

} else {
  /* ===================== Modo combo ===================== */
  const colors = SRC.colors;
  let a = 0;
  let b = colors.length > 1 ? 1 : 0;   // começa com 2 cores diferentes para ilustrar a escolha

  const shortName = SRC.name.replace('Óculos de Sol ', '');

  // Galeria: mostra os 2 óculos escolhidos, lado a lado. Sem setas/contador/miniaturas.
  galPrev.style.display = 'none';
  galNext.style.display = 'none';
  galCounter.style.display = 'none';
  galThumbs.style.display = 'none';
  galMain.style.aspectRatio = 'auto';   // o par define a própria altura
  function renderGallery() {
    galMain.innerHTML = `
      <div class="combo-pair">
        <img src="${colors[a].front}" alt="${PRODUCT.name} — óculos 1, lente ${colors[a].name}">
        <img src="${colors[b].front}" alt="${PRODUCT.name} — óculos 2, lente ${colors[b].name}">
      </div>`;
  }

  // Dois seletores de cor, reaproveitando o bloco .variant da "cor da lente".
  const variantBlock = document.getElementById('lensOpts').closest('.variant');
  variantBlock.innerHTML = `
    <div class="variant__label">Óculos 1 — cor da lente: <span id="lensValueA"></span></div>
    <div class="variant__opts" id="lensOptsA"></div>
    <div class="variant__label variant__label--spaced">Óculos 2 — cor da lente: <span id="lensValueB"></span></div>
    <div class="variant__opts" id="lensOptsB"></div>`;
  const lensValueA = document.getElementById('lensValueA');
  const lensValueB = document.getElementById('lensValueB');
  const lensOptsA = document.getElementById('lensOptsA');
  const lensOptsB = document.getElementById('lensOptsB');

  function buildGroup(container, selected, onPick) {
    container.innerHTML = '';
    colors.forEach((c, i) => {
      const btn = document.createElement('button');
      btn.className = 'swatch' + (i === selected ? ' is-active' : '');
      btn.type = 'button';
      btn.style.setProperty('--sw', c.hex);
      btn.setAttribute('aria-label', c.name);
      btn.addEventListener('click', () => onPick(i));
      container.appendChild(btn);
    });
  }
  function syncActive(container, selected) {
    [...container.children].forEach((btn, i) => btn.classList.toggle('is-active', i === selected));
  }
  function renderSpecs() {
    const rows = (SRC.specs || []).map((s) => `<div class="spec__row"><span>${s.l}</span><span>${s.v}</span></div>`);
    rows.push(`<div class="spec__row"><span>Óculos</span><span>${shortName}</span></div>`);
    rows.push(`<div class="spec__row"><span>Cores escolhidas</span><span>${colors[a].name} + ${colors[b].name}</span></div>`);
    specsEl.innerHTML = rows.join('');
  }
  function render() {
    lensValueA.textContent = colors[a].name;
    lensValueB.textContent = colors[b].name;
    syncActive(lensOptsA, a);
    syncActive(lensOptsB, b);
    renderGallery();
    renderSpecs();
  }

  buildGroup(lensOptsA, a, (i) => { a = i; render(); });
  buildGroup(lensOptsB, b, (i) => { b = i; render(); });

  addCurrent = function () {
    const qty = readQty();
    const name = `Combo Casal — ${shortName} (${colors[a].name} + ${colors[b].name})`;
    // units: cada combo conta como 2 unidades (p/ o frete grátis de 2+).
    for (let i = 0; i < qty; i++) addToCart({ name, price: PRODUCT.price, units: COMBO_QTY }, colors[a].front);
  };

  render();
}

/* ---------- Ações (partilhadas) ---------- */
document.getElementById('addBtn').addEventListener('click', addCurrent);

// "Comprar agora": adiciona e salta direto para a finalização, sem parar na gaveta.
document.getElementById('buyBtn').addEventListener('click', () => {
  addCurrent();
  closeDrawer('cartDrawer');
  if (window.openCheckout) window.openCheckout();
});

/* ---------- Esgotado (só no modo normal) ---------- */
if (PRODUCT.soldOut) {
  const addBtn = document.getElementById('addBtn');
  addBtn.textContent = 'ESGOTADO';
  addBtn.disabled = true;
  document.getElementById('buyBtn').style.display = 'none';   // não dá para comprar
}

/* ---------- "Você também pode gostar" (exclui o produto atual e os esgotados) ---------- */
(function renderRelated() {
  const grid = document.getElementById('grid-oculos');
  if (!grid) return;
  const related = PRODUCTS.oculos.filter((p) => p.id !== PRODUCT.id && !p.soldOut);
  if (!related.length) {
    const section = grid.closest('.section');
    if (section) section.style.display = 'none';   // sem alternativas em stock → esconde a secção vazia
    return;
  }
  related.forEach((p) => grid.appendChild(productCard(p)));
})();
