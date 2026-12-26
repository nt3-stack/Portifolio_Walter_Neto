# Walter Neto — redesenho do portfólio

Este diretório é uma cópia local do repositório GitHub, vinculada ao mesmo remoto, na branch `redesign-nextjs`. A branch principal e o site publicado não foram alterados.

## Estrutura

- `src/app`: layout, metadados, estilos globais e composição da página.
- `src/components/navigation`: navegação fixa e menu mobile.
- `src/components/sections`: Home, Sobre, Tecnologias, Projetos, Formação e Contato.
- `src/lib/animations`: configuração GSAP/ScrollTrigger e animações reutilizáveis.
- `public/images`: imagens já versionadas do portfólio original.

## Rodar localmente

No terminal desta pasta:

```powershell
npm.cmd install
npm.cmd run dev
```

Depois, abra http://localhost:3000.

A página atual do GitHub permanece como `index.html` nesta branch; a rota Next.js estará em `src/app`. Para publicar qualquer atualização no GitHub, revise as alterações e faça commit/push da branch conscientemente.
