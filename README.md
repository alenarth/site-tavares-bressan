<div align="center">

<img src="assets/img/og-image.jpg" alt="Tavares Bressan Advocacia Previdenciária" width="720">

# Tavares Bressan · Advocacia Previdenciária

**Site institucional multipáginas para um escritório de Direito Previdenciário em Curitiba/PR**

[![Site no ar](https://img.shields.io/badge/site-tavaresbressan.offstagealen.com-1F3A34?style=for-the-badge)](https://tavaresbressan.offstagealen.com)

![HTML5](https://img.shields.io/badge/HTML5-estático-B08D57?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-CDN-1F3A34?style=flat-square&logo=tailwindcss&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3.14-B08D57?style=flat-square&logo=alpinedotjs&logoColor=white)
![Mobile first](https://img.shields.io/badge/mobile-first-1F3A34?style=flat-square)
![LGPD](https://img.shields.io/badge/LGPD-Consent_Mode_v2-B08D57?style=flat-square)

</div>

---

> [!NOTE]
> **Projeto de portfólio.** O escritório Tavares Bressan, os advogados, os números de OAB, o CNPJ e o telefone são **fictícios**. O site é publicado com `noindex` para não aparecer nos buscadores.

## Sobre o projeto

Site para um escritório com atuação exclusiva em INSS: aposentadoria, BPC/LOAS, auxílio por incapacidade, pensão por morte, revisão e planejamento previdenciário. O objetivo é levar o visitante a uma conversa pelo **WhatsApp**, sem formulários.

O conteúdo segue o **Provimento 205/2021 da OAB**:

- sem depoimentos de clientes;
- sem resultados de processos;
- sem preços;
- sem promessas ou superlativos;
- nomes e números de OAB dos advogados visíveis.

## Páginas

| Página | URL |
|---|---|
| Início | `/` |
| Sobre o escritório e equipe | `/sobre` |
| Áreas de atuação | `/servicos` + 7 páginas em `/servicos/...` |
| Blog | `/blog` + 3 artigos em `/blog/...` |
| Perguntas frequentes | `/faq` |
| Contato (WhatsApp, endereço e mapa) | `/contato` |
| Política de Privacidade | `/privacidade` |
| Página não encontrada | `404.html` |

## Destaques

**📱 Mobile first**
- Menu hambúrguer.
- Texto corrido com 16px no celular.
- Áreas de toque com pelo menos 44×44px.
- Sem rolagem lateral, testado em telas de 320, 375 e 414px.

**🔎 SEO técnico**
- Título e descrição únicos em cada página.
- Canonical em todas as páginas.
- Open Graph e Twitter Cards.
- Hierarquia de títulos H1 → H2 → H3.
- `sitemap.xml` com datas de atualização e `robots.txt`.
- RSS em `feed.xml`.

**🧩 Dados estruturados**
- Um bloco JSON-LD (`@graph`) por página.
- Tipos usados: `LegalService`, `Organization`, `WebSite`, `BreadcrumbList`, `Service`, `BlogPosting`, `FAQPage`, `Person` e `ContactPage`.

**🍪 LGPD**
- Barra de cookies com Google Consent Mode v2: tudo começa negado.
- A escolha fica salva no navegador e vale para todas as páginas.
- O mapa do Google só carrega com permissão.

**🔗 URLs limpas**
- Endereços como `/sobre` e `/servicos/bpc-loas`, sem `.html`.
- As regras ficam no `.htaccess`.

**⚡ Leve**
- Imagens em WebP com `width`, `height` e `loading="lazy"`.
- Compressão GZIP e cache curto.

## Estrutura

```
.
├── index.html, sobre.html, servicos.html, blog.html, faq.html,
│   contato.html, privacidade.html, 404.html
├── servicos/          # 7 páginas de áreas de atuação
├── blog/              # 3 artigos
├── assets/
│   ├── css/style.css  # estilos complementares ao Tailwind
│   ├── js/script.js   # consentimento LGPD e mapa sob demanda
│   └── img/           # imagens WebP, logo, favicon e imagem de compartilhamento
├── sitemap.xml, robots.txt, feed.xml
└── .htaccess          # HTTPS, sem www, URLs limpas, 404, GZIP e cache
```

## Rodar localmente

As URLs limpas precisam de um servidor que entenda `/sobre` como `sobre.html`. O jeito mais simples:

```bash
npx serve .
```

Depois abra `http://localhost:3000`.

## Publicação

Feito para **Apache 2.4** (hospedagem compartilhada). O `.htaccess` já cuida de:

1. Forçar **HTTPS** (301).
2. Remover o **www** (301).
3. **URLs limpas**: `/pagina.html` redireciona para `/pagina`, que entrega o arquivo `.html` sem mudar o endereço.
4. Página **404** personalizada.
5. Compressão **GZIP**.
6. **Cache curto**: o HTML é sempre revalidado; CSS, JS e imagens ficam 1 hora em cache.

> [!TIP]
> Para ativar o Google Analytics, troque `G-XXXXXXXXXX` pelo ID real no bloco comentado do `<head>` de cada página. Ele só coleta dados depois que o visitante clica em **Aceitar**.

## Créditos

- **Design e desenvolvimento:** Duplo A Studio
- **Fotos:** [Pexels](https://www.pexels.com) (banco de imagens gratuito)
- **Fonte:** [Outfit](https://fonts.google.com/specimen/Outfit), via Google Fonts

<div align="center">
<sub>Duplo A Studio · 2026</sub>
</div>
