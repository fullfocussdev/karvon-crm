# Arquitetura

## Direção do produto

A especificação KARVON v2.0 define um monólito modular em Go com API e worker como processos separados. A stack-alvo inclui Chi, pgx/v5, sqlc, River e PostgreSQL. O frontend usa React, TypeScript estrito, Vite e Feature-Sliced Design. Contratos REST são versionados em OpenAPI; eventos também têm versão explícita.

PostgreSQL é a fonte de verdade. Supabase Auth é a referência de identidade e arquivos ficam em armazenamento privado compatível com S3. Redis só entra diante de necessidade medida. A arquitetura-alvo não significa que esses componentes já estejam implementados.

## Estado implementado

- services/api/cmd/api: processo HTTP, encerramento gracioso e endereço configurável por HTTP_ADDR.
- services/api/internal/httpapi: roteador Chi e endpoint de diagnóstico GET /healthz.
- apps/web/src/app: entrada React e estilos globais.
- apps/web/src/pages/home: página inicial da fundação, exportada por sua API pública.
- compose.yaml: PostgreSQL 18.7 para desenvolvimento, com volume nomeado e porta limitada a loopback.
- .github/workflows/ci.yml: gates Go, frontend e validação da configuração Compose em pull requests e pushes na main.

A API ainda não se conecta ao banco. Não há regras de negócio, autenticação, migrações, contratos OpenAPI, geração sqlc ou processamento assíncrono.

## Limites de domínio

As dez áreas de negócio compartilham contratos públicos estáveis. Casos de uso e domínio não dependem de HTTP, SQL ou SDKs externos. O servidor valida identidade, vínculo, empresa, unidade, escopo e regras. API e worker compartilharão casos de uso quando o primeiro fluxo assíncrono for implementado; não existe worker vazio nesta base.

Toda entidade aplicável carrega empresa e, quando necessário, unidade. Usar vínculos compostos e autorização por linha como defesa adicional. A confirmação do pedido deve gravar pedido, oportunidade ganha, auditoria e evento durável na mesma transação. River processa eventos depois do commit; consumidores e efeitos externos usam idempotência e reconciliação.

Valores são armazenados em unidades monetárias mínimas inteiras com moeda explícita; quantidades e percentuais usam precisão decimal. Instantes ficam em UTC e fusos IANA são preservados. Migrações devem ser versionadas.

## Decisões

- A especificação fixa Go + React/Vite + PostgreSQL.
- Versões e integridade das dependências ficam nos manifests e lockfiles.
- O pnpm aplica uma janela mínima de publicação de 24 horas, sem exceções automáticas.
- O Postgres de desenvolvimento e os bancos futuros de teste, staging e produção devem ser isolados.
- Redis e divisão adicional de serviços dependem de necessidade medida.

Atualizar este documento quando os limites ou decisões estruturais mudarem.
