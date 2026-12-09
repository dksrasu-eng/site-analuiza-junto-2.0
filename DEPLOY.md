# Publicação — Site Analuiza Junto 2.0

Publicação autorizada pelo cliente em 09/12/2026, em destinos novos e independentes.

- Repositório: https://github.com/dksrasu-eng/site-analuiza-junto-2.0
- Branch de produção: `main`.
- Cloudflare Pages: `site-analuiza-junto-2-0`.
- URL Pages: https://site-analuiza-junto-2-0.pages.dev
- Domínio solicitado: `psicólogaanaluiza.sued.site`.
- Representação DNS/HTTPS (IDN): `xn--psiclogaanaluiza-8ub.sued.site`.
- Zona existente: `sued.site`; criar somente o CNAME do novo subdomínio.
- Conta Cloudflare autenticada: a mesma que administra a zona `sued.site`.

## Atualizar

```powershell
npx --yes bun install --frozen-lockfile
npm run lint
npm run build
npx --yes wrangler@4.172.1 pages deploy dist --project-name site-analuiza-junto-2-0 --branch main --commit-hash (git rev-parse HEAD)
```

O projeto usa upload direto do build, sem publicação automática ao fazer push no GitHub. A primeira criação do projeto usou `pages project create site-analuiza-junto-2-0 --production-branch main --force` para selecionar Cloudflare Pages, conforme o CLI 4.172.1. O projeto já existe; não usar `--force` nas publicações.

Nenhuma variável é obrigatória. Os formulários preparam a mensagem para o WhatsApp oficial; não confirmam consultas. Endereço e formação não confirmados continuam omitidos. O arquivo da New Astro ainda está pendente, com Montserrat como fallback explícito.

## Verificar e recuperar

Verificar homepage, CSS/JS, fontes, fotografias, formulário e FAQ em HTTPS. Conferir o domínio customizado na aba Custom domains e o CNAME correspondente, sem alterar os demais registros. Para recuperar uma versão anterior, selecionar o deployment anteriormente validado deste projeto ou reconstruir um commit anterior e executar o comando acima. A primeira publicação ainda não possui uma versão anterior própria.

Os projetos, repositórios e domínios da Dra. Leilane e de outros sites não são alvos destes comandos. Referências antigas permanecem apenas no arquivo local ignorado `notes/original-base/`.

## Primeira publicação verificada

- Deployment: `98303c0a-a46b-4d20-86a9-0a2db7f19056`.
- Código publicado: commit `0da7347`.
- HTTPS no domínio customizado: HTTP 200.
- 52 arquivos verificados; assets idênticos ao build local.
- Modal e FAQ conferidos no navegador, sem erros de console.
- Estado detalhado de domínio/certificado e verificação: `notes/deployment.json`.
