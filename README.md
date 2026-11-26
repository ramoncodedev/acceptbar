# Accept Bar — novo site

React (JSX) + Three.js + Framer Motion + Lenis (scroll suave) · fonte Outfit.

```
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
```

## Pastas
- `img/` originais (fotos + vídeo). `public/img` e `public/video` = versões otimizadas usadas no site.
- `src/content.js` — todos os textos, links e imagens. Edite aqui.

## Pendências (em `src/content.js`)
- `WHATSAPP_NUMBER`: sem o número, "Fale conosco" abre bio.site/acceptbar (como no site antigo).
- `FORM_ENDPOINT`: destino do formulário (ex.: Formspree). Vazio = abre o WhatsApp com a mensagem pronta.
- `testimonials`: textos resumidos; trocar pelos depoimentos originais.
- Textos dos 5 sentidos (`senses`) são sugestão de copy; aprovar com o cliente.
