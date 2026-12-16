# SanMarine Ambiental — site e blog

Site estático em **Jekyll**, publicado pelo GitHub Pages a partir do branch `main`.
Endereço atual: https://mauriciosant-ia-go.github.io/sanmarine_ambiental/

## Estrutura

| Onde | O quê |
|---|---|
| `_config.yml` | Contatos, parceiros, ID do AdSense e dados do site |
| `index.html` | Página inicial |
| `_posts/` | Artigos do blog (um arquivo por artigo; a data no nome define a ordem) |
| `_includes/svg/` | Ilustrações grandes reutilizáveis |
| `assets/img/capas/` | Capas dos artigos (SVG 480×300) |
| `privacidade.md`, `termos.md`, `cookies.md` | Páginas legais (LGPD) |
| `assets/js/site.js` | Menu, banner de cookies, AdSense e ilustrações interativas |

### Novo artigo

Copie um arquivo de `_posts/`, mude a data no nome (`AAAA-MM-DD-titulo.html`) e o cabeçalho
(`title`, `description`, `categoria`, `leitura`, `image`). Use `{% raw %}{% include anuncio.html %}{% endraw %}`
para marcar onde entra um anúncio no meio do texto. Não use data no futuro: o Jekyll não publica.

### Testar no computador

```
gem install jekyll -v 3.10.0 jekyll-sitemap jekyll-seo-tag kramdown-parser-gfm webrick
jekyll serve
```
Abra http://127.0.0.1:4000/sanmarine_ambiental/

## Ativar o AdSense

1. **Domínio próprio (recomendado antes de pedir aprovação).** O AdSense aprova sites pelo domínio e
   exige o arquivo `ads.txt` na raiz do domínio. Num endereço como `usuario.github.io/pasta/` não dá para
   colocar o `ads.txt` na raiz. Registre um domínio (ex.: `sanmarineambiental.com.br` no Registro.br),
   configure-o em *Settings → Pages → Custom domain* e mude `url` e `baseurl` (para `""`) no `_config.yml`.
2. Crie a conta em https://adsense.google.com e adicione o site.
3. Cole o ID do editor (`ca-pub-...`) em `adsense_client` no `_config.yml`.
4. Crie o arquivo `ads.txt` na raiz com a linha que o AdSense mostrar
   (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
5. Para visitantes da Europa, ative a mensagem de consentimento do próprio Google em
   *AdSense → Privacidade e mensagens* (CMP certificada, exigida lá). Para o Brasil, o banner do site
   cobre a LGPD.

Enquanto `adsense_client` estiver vazio, nenhum script do Google Ads é carregado e os espaços de anúncio não aparecem.
