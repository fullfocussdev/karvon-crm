# Setup e evidências

## Fonte e checkout

- Toolkit: soumatheusgomes/vibe-coding-toolkit, revisão 7ef68dd7b00ddfc5cd464458855e4ab66dd2128f.
- Especificação do produto: KARVON v2.0, de 24/12/2026; a fonte completa permanece fora do repositório.
- Repositório: fullfocussdev/karvon-crm.
- Workspace: /home/karvon/work/karvon-crm, usuário sem privilégios karvon.
- Branch de preparação: setup/karvon-workspace, baseada no commit remoto 38b96987a9c3695aa3b4324efd9827dd9e889af0.
- Há documentação, skills, manifests, lockfiles e fundação executável no workspace. Ainda não há commit ou push real.

## Ambiente da VPS

Ubuntu 24.04.5 LTS x86_64, 8 GiB de RAM e aproximadamente 96 GiB de disco. Docker, Coolify 4.7.13 e Traefik 3.8 continuam ativos. Coolify usa as portas 80, 443, 8000, 8080, 6001 e 6002.

| Componente | Versão ou estado |
|---|---|
| Git | 2.43.0 |
| Go | 1.27.5 linux/amd64; checksum oficial conferido |
| Node.js | 26.15.1; SHASUMS256 oficial conferido |
| npm / pnpm | 11.21.3 / 12.30.1 |
| Make / GCC | 4.3 / 13.3.0 |
| Docker / Compose | 29.10.2 / 5.8.1 |
| PostgreSQL | 18.7-bookworm ativo e saudável em Compose para desenvolvimento |
| Porta do banco | 127.0.0.1:5433 no host, sem publicação pública |
| Worker e banco de teste | Ainda não implementados |

Go e Node ficam em /opt/karvon-toolchains, com links em /usr/local/bin. O PostgreSQL de desenvolvimento usa o volume karvon-postgres-dev; o banco interno do Coolify não é usado pelo KARVON. O arquivo .env pertence a karvon, tem modo 600 e contém credencial aleatória gerada na VPS.

## Acesso e publicação

- Alias SSH local: karvon-vps, destino 189.12.94.19.
- Host: srv2306366; fingerprint ED25519 confirmado: SHA256:IXzqZi6rkVlNd4ScK4t1RgzXkhtCrSQNuOJTYp+qsUY.
- Chave privada do cliente permanece em C:/Users/lopes/.ssh/karvon-vps.
- Deploy key GitHub, escopo deste repositório, fingerprint SHA256:rFj35BiFNubJeyIC2qPHUz6bTdSNNaqsBZNMyMRkWAc. Autenticação SSH e git push --dry-run passaram; nenhum push real ocorreu.
- O workflow CI verifica PRs e pushes na main, mas só aparecerá no GitHub depois de um push autorizado.
- Coolify ainda não tem aplicação KARVON conectada. Nenhum deploy foi executado; domínio e runtime publicável permanecem pendentes.

## Estado técnico

- API Go com Chi: GET /healthz, middleware de request ID e recuperação, encerramento gracioso e timeouts de cabeçalho/inatividade.
- Interface React + TypeScript estrito + Vite, estrutura inicial app e pages do FSD.
- PostgreSQL 18.7 em Compose para desenvolvimento, com volume nomeado e bind em loopback.
- Lockfiles: services/api/go.sum e pnpm-lock.yaml. pnpm exige 24 horas de maturidade para versões; a política está explícita e sem exceções.
- Nenhum módulo de negócio, migração, autenticação, contrato OpenAPI, sqlc, River ou worker foi criado.

## Verificações realizadas na VPS

- make web-install com lockfile congelado passou.
- make check passou: gofmt, go mod verify, go vet, testes Go com -race, build da API, Oxlint, TypeScript, Vitest, build Vite e validação de configuração Compose.
- Dois testes Go e um teste de interface passaram.
- A API em execução respondeu HTTP 200 em /healthz; o processo de smoke test foi encerrado.
- O container PostgreSQL ficou healthy; pg_isready confirmou que o servidor aceita conexões.
- A revisão independente identificou a ordem do cache pnpm na CI. O cache foi removido para que o workflow não dependa do pnpm pré-instalado no runner.
- git diff --check passou depois da restauração deste documento.
- Nenhum commit, push, deploy ou reinício da VPS aconteceu.

O kernel mais novo continua pendente de reinicialização. Nenhuma reinicialização foi feita.

## Próximos passos

1. Revisar a fundação com o proprietário e integrar pelo fluxo Git escolhido.
2. Implementar o primeiro fluxo vertical de negócio, com contrato, migrações e testes de isolamento.
3. Preparar o runtime e conectar o Coolify para deploy automático de staging após a integração na main; produção segue release aprovada e rollback.
4. Definir o domínio antes de publicar URLs externas.
