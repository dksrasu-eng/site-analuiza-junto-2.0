# JUNTO · Analuiza Junto

Site 2.0 da psicóloga Analuiza Junto — JUNTO. Psicóloga clínica, CRP 03/27799. Projeto independente, com psicoterapia online e presencial e canais oficiais de contato.

- Repositório: https://github.com/dksrasu-eng/site-analuiza-junto-2.0
- Domínio: https://xn--psiclogaanaluiza-8ub.sued.site (psicólogaanaluiza.sued.site)
- Hospedagem: Cloudflare Pages, projeto `site-analuiza-junto-2-0`
- Instagram: https://www.instagram.com/psicologanaluiza/
- Threads: https://www.threads.com/@psicologanaluiza
- WhatsApp oficial: https://wa.me/5571982987474

A composição, animações GSAP/Motion/Lenis, cartões, livro interativo e breakpoints da base foram preservados. O livro apresenta a JUNTO, sem anunciar produtos digitais. Os formulários apenas preparam uma mensagem; a pessoa escolhe continuar no WhatsApp. Não existe backend de agendamento.

## Desenvolvimento

```sh
npx --yes bun install --frozen-lockfile
npm run dev
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 3002 --strictPort
```

Desenvolvimento: http://127.0.0.1:3001/. Preview do build: http://127.0.0.1:3002/. Execute os dois servidores em terminais separados se precisar de ambos. React, TypeScript e Vite, com fotografias WebP responsivas e fontes locais. Nenhuma variável de ambiente é necessária; o mapa não é carregado sem endereço confirmado.

## Conteúdo e fontes

Veja `notes/SOURCES.json` para separar os dados consultados no perfil oficial das informações enviadas pela profissional através do cliente. Endereço, horários, valores, formação acadêmica e abordagem específica não foram inventados. As duas fotos usadas na apresentação são um retrato de blazer/óculos e uma capa de publicação em evento profissional. As fotos casuais foram descartadas.

O repositório-base foi clonado em 09/12/2026 a partir de https://github.com/dksrasu-eng/doutora-leilane, commit `f46af39d775d59592a12dcf7ba58452e6dc8e233`. O novo repositório tem histórico independente na branch `main`. A referência original continua apenas no arquivo local `notes/original-base`, excluído do Git e do build. O repositório, projeto e domínio da pediatra não são destinos desta publicação.

## Revisão

`npm run lint` e `npm run build` passaram. O Vite informa um aviso de bundle principal acima de 500 kB (aproximadamente 528 kB, 151 kB gzip); não impede a compilação. A instalação Bun bloqueou dois postinstalls, sem impedir geração de imagens, TypeScript e build. Revisão visual e funcional registrada em `notes/verification.json`.

Informações ainda não confirmadas, como endereço presencial, horários, valores e formação, só devem ser adicionadas após confirmação. A publicação foi autorizada pelo cliente em 09/12/2026; os metadados e o sitemap usam o domínio próprio. Veja `DEPLOY.md`.

## Identidade visual recebida em 09/12/2026

Os PDFs fornecidos pelo cliente indicam New Astro para títulos e Montserrat Medium para texto. A amostra incorporada no PDF identifica New Astro Soft Regular. Montserrat foi obtida da distribuição oficial Google Fonts, convertida para WOFF2 e hospedada localmente com licença SIL OFL. O corpo usa peso 500.

O arquivo completo da New Astro ainda precisa ser fornecido. `src/fonts.css` reconhece uma instalação local de New Astro Soft Regular e os títulos usam Montserrat como fallback explícito; não se extraiu nem reutilizou a fonte parcial do PDF. Ao receber o arquivo WOFF2, adicionar sua URL ao `@font-face` de New Astro Soft e atualizar a pré-carga em `index.html`. Não há requisição a arquivo inexistente.

Paleta oficial pelos códigos HEX do documento: oliva `#5F6251`, azul `#659EBA`, areia `#D8C9B4`, off-white `#F6F2E9`, dourado `#D1904A` e terracota `#B9775D`. Oliva/off-white são a base; as demais cores aparecem em detalhes, superfícies e medallhões. Tons derivados mantêm profundidade e contraste. Veja `notes/brand/palette-mapping.json`. Layout, fotografias e animações mantidos.
