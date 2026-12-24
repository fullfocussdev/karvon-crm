# Qualidade

## Gates disponíveis

make check é o comando canônico na VPS. Ele executa:

- Go: verificação de gofmt, integridade go.sum via go mod verify, go vet, testes com -race e build.
- Frontend: Oxlint, TypeScript, Vitest e build de produção.
- Infraestrutura: validação sintática do Compose.

O workflow .github/workflows/ci.yml replica esses gates em pull requests e pushes na main, com permissões somente de leitura. A branch setup/karvon-workspace foi enviada, mas não há execução no GitHub porque o workflow roda em pull requests e pushes na main. Abrir um PR é o próximo gatilho de CI.

A cobertura atual é intencionalmente pequena: teste do endpoint de saúde, resposta 404 da API e teste semântico da página inicial. Ainda não há testes de integração PostgreSQL, migrações, autenticação, tenant isolation, outbox ou jornadas do produto.

## Estratégia por etapa

Seguir critérios M01–M45 e cenários T01–T32 do KARVON v2.1. Priorizar isolamento entre empresas, revogação de acesso, concorrência, idempotência, reconciliação, valores monetários e troca de contexto.

Quando o primeiro fluxo persistente entrar, usar PostgreSQL real descartável para RLS, transações, concorrência, outbox e River; simuladores HTTP para provedores externos. Adicionar E2E com Playwright quando jornadas utilizáveis existirem. Verificar que respostas tardias de uma empresa não reapareçam depois de trocar ou perder acesso ao contexto.

Metas de carga e recuperação da especificação são objetivos a medir, não resultados nem garantias atuais.

## Publicação

O Coolify está instalado na VPS, mas não há aplicação KARVON conectada, webhook ou domínio configurado. O fluxo previsto é: PR aprovado e CI verde; integração na main; deploy automático de staging pelo Coolify após conectar a aplicação; promoção de produção em release aprovada, com rollback disponível. Nenhum deploy aconteceu nesta etapa.

## Segurança e revisão

Validar entradas, autenticação, autorização e isolamento por empresa no servidor. Não registrar credenciais, tokens, dados pessoais ou conteúdo de .env em logs, respostas ou commits. Revisar contratos, dados, segurança e acessibilidade antes de cada etapa. Relatórios de segurança ficam privados por padrão e distinguem achados confirmados de hipóteses.
