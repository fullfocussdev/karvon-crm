# KARVON CRM

## Estado atual

- O resumo do produto e os identificadores M01–M40 estão em [PRODUCT.md](PRODUCT.md).
- A fundação está na VPS: API Go/Chi com /healthz, interface React/TypeScript/Vite em estrutura inicial FSD e PostgreSQL de desenvolvimento isolado por Compose.
- Ainda não existem módulos de negócio, autenticação, contratos OpenAPI, migrações, sqlc, River nem worker.
- O estado implementado e a arquitetura-alvo estão distinguidos em [docs/architecture.md](docs/architecture.md).
- Ambiente e evidências: [docs/setup.md](docs/setup.md).

## Regras de trabalho

- Leia estas instruções e os arquivos afetados antes de editar.
- Declare suposições que mudem comportamento ou escopo.
- Faça a menor mudança completa, preservando segurança, acessibilidade e alterações locais.
- Organize o domínio sem acoplar regras a HTTP, SQL ou provedores externos.
- Valide entradas, autorização, isolamento entre empresas e tratamento de falhas nos fluxos afetados.
- Execute os checks canônicos existentes e registre os resultados reais.
- Atualize a documentação responsável quando comandos, contratos, arquitetura ou decisões mudarem.
- Não copie segredos, sessões, tokens ou conteúdo de .env para Git, logs ou respostas.
- Não faça push nem deploy como parte de validações; publicação depende do fluxo de release definido pelo proprietário.

## Ambiente e comandos

O desenvolvimento e a execução da aplicação acontecem na VPS. Acesse por ssh karvon-vps, use o usuário karvon e trabalhe em /home/karvon/work/karvon-crm. Consulte [docs/onboarding.md](docs/onboarding.md).

Comandos canônicos: make api-test, make web-lint, make web-typecheck, make web-test, make web-build e make check.

## Skills

Skills locais ficam em .agents/skills/ para Codex e .claude/skills/ para Claude Code. Consulte [skills-lock.json](skills-lock.json). A presença dos arquivos não comprova que outro cliente de agente os carregou.
