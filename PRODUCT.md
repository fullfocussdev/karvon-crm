# KARVON CRM

## Referência

Este resumo está alinhado a `KARVON-CRM-Completo-para-Claude.md`, versão 2.0, de 24/12/2026. A especificação completa detalha regras M01–M40, fluxos F01–F12, testes T01–T32, contratos HTTP, telas e decisões técnicas. Ela está fora deste repositório; este arquivo registra o escopo e os critérios centrais do produto.

## Produto e público

O KARVON é um CRM empresarial configurável para vendas, serviços, projetos e contratos recorrentes. Uma empresa pode combinar venda de produtos, atendimento técnico, projetos, mensalidades e aprovações. Clientes acompanham o que lhes foi liberado; gestores acompanham resultados por equipe e unidade.

O produto atende proprietários e administradores, gestores, vendedores, atendimento, técnicos, financeiro, marketing e auditoria. Também oferece superfícies separadas para compradores e representantes, parceiros autorizados e operação da plataforma SaaS da Focussdev.

## Experiência e ambientes

O sistema começa pelo trabalho recorrente de cada equipe e habilita áreas conforme o processo e o plano. Os ambientes são entrada pública, empresa, portal do cliente, parceiros e plataforma. Uma pessoa pode ter vínculos diferentes em mais de uma empresa; a escolha de contexto é explícita e toda leitura e ação é autorizada no servidor.

Na empresa, a navegação inicial pode priorizar Hoje, Clientes, Vendas, Conversas e Agenda. Redes podem habilitar unidades, alçadas, filas, financeiro e relatórios consolidados. Vocabulário e modelos podem ser configurados sem alterar identificadores estáveis das regras e dos dados.

## Escopo funcional

Os 40 módulos estão organizados em dez áreas. Os códigos M01–M40 são referências estáveis da especificação completa.

| Área | Módulos | Capacidades |
|---|---|---|
| Fundação e configuração | M01–M06 | Empresa e implantação, unidades e equipes, identidade e permissões, modelos, objetos e campos, visão diária, busca e histórico |
| Carteira e vendas | M07–M14 | Pessoas e organizações, captação, leads, oportunidades, catálogo e preços, propostas e aprovações, contratos e assinaturas, pedidos e vendas |
| Comunicação e rotina | M15–M22 | Conversas, canais e mensagens, campanhas, agenda, tarefas, automações, agentes de IA, notificações e preferências |
| Entrega, financeiro e relacionamento | M23–M31 | Projetos, ordens de serviço, estoque, cobranças e recebimentos, despesas e conciliação, recorrência de clientes, comissões, suporte, garantias e fidelização |
| Portais e plataforma | M32–M40 | Portal do cliente, documentos, relatórios, integrações, importação e privacidade, administração SaaS, planos e cobrança, parceiros, modelos públicos e ativação |

Os módulos são capacidades do produto, não uma promessa de que todas estarão no primeiro piloto. A ativação ocorre em etapas e por necessidade do processo.

## Regras centrais do produto

- Isolar empresas e unidades em dados, buscas, arquivos, eventos, cache, relatórios, notificações e ferramentas de IA. Aplicar autorização por usuário, vínculo, papel, recurso, ação, escopo e estado; negar por padrão.
- Manter estados comerciais e operacionais separados. Aceite de proposta, pedido confirmado, entrega e pagamento são fatos distintos.
- Somente a confirmação `ConfirmOrder` confirma o pedido e marca a oportunidade como ganha. Essas alterações, a auditoria e o evento durável são atômicos.
- Tornar comandos e efeitos externos idempotentes. Em respostas incertas, reconciliar com a origem antes de repetir; não duplicar pedido, mensagem, cobrança, recebimento, estorno ou comissão.
- Versionar ofertas, documentos, regras e decisões. Ações sobre uma versão substituída ou expirada devem ser recusadas.
- Restringir IA a contexto, fontes e ferramentas autorizadas. Descontos, alterações contratuais, cancelamentos e movimentações financeiras exigem aprovação humana.
- Preservar privacidade, acessibilidade, histórico e possibilidade de recuperação. Não tratar dados setoriais regulados como substitutos dos sistemas especializados.

## Primeiro resultado demonstrável

Em duas empresas de teste isoladas, um vendedor prepara uma proposta com desconto acima da própria alçada. Um gerente aprova; o comprador aceita pelo celular; um operador confirma o pedido. Pedido, oportunidade ganha e evento `pedido.confirmado` são gravados juntos e uma única vez. Uma falha simulada no financeiro deixa a cobrança pendente; após recuperação, as parcelas são criadas sem duplicação. A segunda empresa não consegue acessar nenhum dado do caso.

O exemplo financeiro da especificação usa três itens de R$ 199,99, desconto de 7,5% e frete de R$ 19,90: bruto de R$ 599,97, desconto de R$ 45,00 e total de R$ 574,87. Em três parcelas: R$ 191,63, R$ 191,62 e R$ 191,62.

## Entregas e critérios de aceite

0. **Base protegida:** M01–M05 e recortes de acesso, auditoria, arquivos, isolamento e limites de M33, M35–M38; demonstrar duas empresas sem vazamento e recuperação ensaiada.
1. **Venda demonstrável:** recortes necessários de M06–M12, M14, M19, M22, M32, M34 e M40 para carteira, lead, funil, preço, proposta, aprovação, aceite no portal, pedido e próxima ação; sem dependência de IA ou contrato assinado.
2. **Operação comercial paga:** M13, M15, M16, M18, M26, M27 e M38 para contrato quando exigido, conversas, canais, agenda, financeiro do cliente e assinatura do SaaS em contas distintas.
3. **Entrega e pós-venda:** M23–M25 e M28–M31 para projeto, serviço ou mercadoria, cobrança, garantia, recorrência, suporte e comissão conforme os modelos ativos.
4. **Automação e expansão:** M17, M20, M21 e M39, ampliando M04, M05, M34, M35, M37 e M40 para campanhas, automações, IA com transferência humana, integrações e parceiros com delegação limitada.
5. **Escala:** revisar as áreas habilitadas; medir carga, recuperação, custos por empresa, suporte e liberação gradual.

Antecipar um recorte de módulo quando um fluxo piloto precisar dele. Um recurso só é considerado verificado quando seus critérios e testes aplicáveis forem executados e houver evidência registrada.

## Limites

O núcleo cobre processos comerciais gerais. Prontuário clínico, decisão de crédito, escrituração contábil, emissão fiscal, folha, produção industrial detalhada e atos jurídicos especializados dependem de validação e sistemas próprios. O CRM pode manter referências e resultados operacionais autorizados, sem substituir esses sistemas.

Integrações reais, cobranças, mensagens, custos e publicação em produção dependem de credenciais, homologação e ativação autorizada. Os cenários locais usam dados fictícios e adaptadores simulados.

## Direção técnica

- Backend Go, Chi, pgx/v5, sqlc, River e PostgreSQL, em monólito modular. API e worker são processos Go separados e compartilham casos de uso.
- Frontend React, TypeScript estrito e Vite, organizado por Feature-Sliced Design.
- Contratos REST versionados em OpenAPI; gerar tipos TypeScript. WebSockets para atualizações autorizadas em tempo real.
- PostgreSQL é a fonte de verdade. Supabase Auth é o provedor de identidade de referência; arquivos ficam em armazenamento privado compatível com S3. Redis é opcional, conforme necessidade medida.
- Docker e GitHub Actions fazem parte da direção operacional. Coolify é a opção de implantação descrita na especificação, sujeita à validação do ambiente.

Estas são decisões-alvo da especificação. Versões, compatibilidade, custos e configurações precisam ser validados durante a implementação. A presença no documento não comprova instalação ou configuração local.

## Estado atual

Este checkout ainda não contém a aplicação, contratos, migrações ou testes. A especificação descreve o produto pretendido, não resultados de implementação ou produção. Acompanhar o progresso dos módulos em `docs/implementation/status.md` quando a primeira entrega começar e registrar decisões técnicas em `docs/adr/`.
