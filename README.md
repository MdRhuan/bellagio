# Bellagio — Loja de Óculos de Sol

Storefront de uma loja de óculos de sol, em HTML, CSS e JavaScript puro (sem frameworks). Catálogo central único, página de produto dinâmica e checkout por WhatsApp.

## Estrutura

| Ficheiro | O que faz |
|---|---|
| `index.html` | Página inicial: hero, grade de produtos, selos de confiança, rodapé |
| `produto.html` | Página de produto **genérica**, montada por `?modelo=<id>` |
| `script.js` | Catálogo (`PRODUCTS`), montagem dos cards, carrinho (persistido em `localStorage`) e checkout |
| `produto.js` | Monta a página de produto a partir do catálogo |
| `styles.css` | Estilos |
| `assets/` | Hero e lifestyle; fotos de produto em `assets/produto/` (WebP) |

## Ver localmente

Abre o `index.html` no navegador, ou serve a pasta:

```bash
npx serve .
```

## Adicionar / editar produtos

Tudo vive no array `PRODUCTS` em `script.js`. Um produto tem `id`, `name`, `price`, `old`,
`colors` (cada cor com `front` e, opcional, `photos`), `specs`, `description` e `box`.

- **Esgotar um modelo:** adiciona `soldOut: true` ao produto.
- **Página própria:** cada produto é servido em `produto.html?modelo=<id>` automaticamente.

## Checkout

O pedido é montado e aberto no WhatsApp. Não há processamento de pagamento no próprio site.
