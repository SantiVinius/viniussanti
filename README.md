# Vínius Santi — Sites e automações sob medida

Site comercial: serviços, projetos, como funciona, quem faz, dúvidas e contato (WhatsApp e e-mail).

Feito com HTML, Tailwind CSS (via CDN) e JavaScript puro — sem build, sem dependências.

## Estrutura

| Arquivo | O que tem |
|---|---|
| `content.js` | **Todo o conteúdo**: textos, links, WhatsApp, serviços, projetos e dúvidas |
| `index.html` | Estrutura e visual da página |
| `main.js` | Tema (sistema/claro/escuro), relógio, animações, links de contato e botão flutuante |
| `assets/` | Foto e imagem de prévia (`og.jpg`) |

Para atualizar o site, normalmente basta editar o `content.js`.

## Rodar localmente

```bash
npx serve .
```

Depois abra http://localhost:3000.
