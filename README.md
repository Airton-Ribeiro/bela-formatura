# Convite · Colação de Grau

Convite online da colação de grau de Maria Isabela (UFPE, 22/02/2027, 19h).
Página estática, sem build: HTML, CSS e JavaScript puros, hospedada no GitHub Pages.

Endereço: https://airton-ribeiro.github.io/bela-formatura/

## Estrutura

```
index.html      página do convite
css/style.css   estilos
js/main.js      formulário de confirmação pelo WhatsApp
img/            fotos (foto, UFPE, brasão, Brazzettus, rota)
.nojekyll       faz o GitHub Pages servir os arquivos como estão
```

## Configuração

- **Número que recebe as confirmações:** variável `WHATSAPP` no topo de `js/main.js`.
  Use só dígitos: 55 + DDD + número (ex.: `5581999999999`).
- **Prévia do link no WhatsApp:** tags `og:*` no `<head>` do `index.html`.
  Se o repositório ou o usuário mudar, ajuste `og:url` e `og:image`: elas precisam de URL absoluta.

## Publicar no GitHub Pages

1. Envie os arquivos para a branch `main` do repositório `bela-formatura`:
   ```
   git add index.html css js img .nojekyll README.md
   git commit -m "Convite da colação de grau"
   git push -u origin HEAD:main
   ```
2. No GitHub: **Settings → Pages → Build and deployment**.
   Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
3. Em 1 ou 2 minutos o site fica no ar no endereço acima.

Em conta gratuita, o GitHub Pages exige repositório público: as fotos e o número de WhatsApp ficam visíveis para quem tiver o link.

## Testar localmente

```
python -m http.server 8000
```

Abra http://localhost:8000.
