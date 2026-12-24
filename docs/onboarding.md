# Ambiente de desenvolvimento remoto

## Acesso

O código, processos e dados de desenvolvimento ficam na VPS. O computador local é usado como cliente SSH:

    ssh karvon-vps
    su - karvon
    cd /home/karvon/work/karvon-crm

O usuário karvon não tem privilégios administrativos nem acesso ao socket do Docker. O alias root permanece para manutenção.

## Ferramentas verificadas na VPS

- Go 1.27.5 e GCC 13.3.0, necessários para compilar e executar testes com -race.
- Node.js 26.15.1, npm 11.21.3 e pnpm 12.30.1.
- Git 2.43.0, Make 4.3, Docker 29.10.2 e Docker Compose 5.8.1.
- Coolify 4.7.13 já está ativo no host.

Versões verificadas: go version, node --version, npm --version, pnpm --version, make --version e docker compose version.

## Instalar e validar

Na raiz do workspace:

    make web-install
    make check

Use os alvos individuais quando necessário: make api-test, make web-lint, make web-typecheck, make web-test e make web-build.

## PostgreSQL de desenvolvimento

O serviço postgres do Compose usa PostgreSQL 18.7, volume karvon-postgres-dev e publica 127.0.0.1:5433 no host. Ele não reutiliza o PostgreSQL interno do Coolify e não fica acessível pela internet. O container está ativo e saudável.

O arquivo .env é privado, pertence ao usuário karvon, tem modo 600 e não entra no Git. A senha foi gerada aleatoriamente na VPS e não deve ser copiada para o computador local, logs ou mensagens.

O usuário karvon não tem acesso ao socket do Docker. Para iniciar ou parar o serviço, use a sessão administrativa:

    ssh karvon-vps
    cd /home/karvon/work/karvon-crm
    docker compose up -d postgres
    docker compose stop postgres

Parar o container mantém os dados no volume nomeado.

## Aplicação

A API, quando iniciada com cd services/api && go run ./cmd/api, escuta por padrão em 127.0.0.1:8081. O endpoint inicial é GET /healthz. O endereço pode ser definido por HTTP_ADDR.

A interface pode ser iniciada na VPS com pnpm --dir apps/web dev; o Vite usa loopback por padrão. Para visualizar no computador, use um túnel SSH local para a porta 5173. Nenhuma aplicação precisa ser executada no computador local.

## Git e publicação

A branch atual é setup/karvon-workspace. O fetch usa HTTPS público e o push usa o alias github-karvon, com deploy key dedicada no escopo do repositório. git push --dry-run foi validado, mas nenhum push ou commit real aconteceu.

A direção é validar PRs na CI, integrar na main e usar deploy automático de staging no Coolify depois de conectar a aplicação. A aplicação, domínio e produção ainda não foram configurados.

Consulte [PRODUCT.md](../PRODUCT.md), [docs/architecture.md](architecture.md), [docs/quality.md](quality.md) e [docs/setup.md](setup.md).
