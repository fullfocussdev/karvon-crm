# KARVON CRM

CRM empresarial para vendas, serviços, projetos e contratos recorrentes. O produto e seus critérios estão em [PRODUCT.md](PRODUCT.md). A aplicação está começando por uma fundação técnica; os fluxos de negócio serão entregues em etapas.

## Ambiente

O código, os bancos e os processos de desenvolvimento ficam na VPS. O computador local é usado como cliente SSH:

    ssh karvon-vps
    su - karvon
    cd /home/karvon/work/karvon-crm

## Verificações

Com Node.js, pnpm, Go, Make e Docker Compose já preparados na VPS:

    make web-install
    make check

O alvo check executa formatação e vet, testes Go com detector de corrida, build da API, lint, typecheck, testes e build da interface, além de validar o Compose.

O PostgreSQL de desenvolvimento usa Compose, volume próprio e bind somente em 127.0.0.1:5433. A configuração não usa o banco interno do Coolify.

## Documentação

- [Produto](PRODUCT.md)
- [Preparação e comandos](docs/onboarding.md)
- [Arquitetura e estado implementado](docs/architecture.md)
- [Qualidade e publicação](docs/quality.md)
- [Design e acessibilidade](docs/design.md)
- [Setup e evidências da VPS](docs/setup.md)
- [Instruções de trabalho](AGENTS.md)
