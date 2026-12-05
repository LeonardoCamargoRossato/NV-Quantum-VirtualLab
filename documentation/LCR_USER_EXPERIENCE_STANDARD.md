# LCR_USER_EXPERIENCE_STANDARD — Experiência do Usuário
Versão 1.0 · 05/12/2026 · Decisão humana aprovada; implementação e validação por produto independentes.
UX é pilar fundamental da LCR Service Network, ao lado da arquitetura, segurança, qualidade, manutenção e rigor científico. Aplica-se a toda interface; aplicações sem interface documentam não aplicabilidade. Não determina stack, serviços ou deploy.

## 1. Design System
UX-01: definir tokens semânticos de cor, tipografia, espaçamento, margens, contraste, estados e densidade. Reutilizar componentes; identidade de cada produto preservada. Navegação previsível, linguagem clara, consistência PT-BR/EN-US quando aplicável.

## 2. Assets e identidade visual
UX-02: seguir LCR_ASSET_ORGANIZATION_STANDARD, Product Structure Mapping e LCR_PERFORMANCE_STANDARD. Inventário de origem, direitos, original e derivado; WebP/AVIF quando adequado, SVG confiável, lazy loading por viewport e controles abertos. Nunca apagar antes da validação; sem Drive como CDN. A referência documental de assets V1.4 no Drive (05/12/2026) contém MOB e ICO; não revogar seus requisitos: https://docs.google.com/document/d/1mnoxV1gak5x_kX6KclcEH7PEN8QzYU3dX4JNzHUYHwI/edit.

## 3. Iconografia
UX-03: LCR_START distribui catálogo neutro de tecnologia em code/public/assets/icons/IconCatalog.json e SVGs individuais. IDs estáveis; traço 1.8, viewBox 24, currentColor, sem Unicode improvisado. Tooltip contextual e nome acessível no idioma ativo; ícone decorativo oculto de leitores de tela. Download é seta para bandeja, restauração de janela dois quadrados. Não apresentar ações indisponíveis. Catálogo inicial de 21 símbolos derivado de LcrIcon.tsx, blob 265eef0a98d70fe7a54e542a5850c3b6cf65b201, aplicação UNIFESP/ITA; novos ícones exigem revisão e inventário. A camada de componentes adapta o catálogo à stack, sem dependência instalada no START.

## 4. Mobile e gestos
UX-04: imagem integral sem corte; pinça focal, pan de um dedo, swipe quando ajustado, toque duplo e controles explícitos, rotação retrato/paisagem; manter zoom global e scroll fora do visualizador. Área tátil preferencial 44×44 CSS px; fallback de tela cheia, foco e posição restaurados. MOB-01–05 continuam aplicáveis.

## 5. Desktop e telas maiores
UX-05: hover e foco equivalentes; tooltip, teclado, Escape, roda para zoom e arraste no visualizador expandido. Não interceptar rolagem global. Tabelas e gráficos usam área útil sem alongamento ou corte indevido.

## 6. Responsividade e marginamento
UX-06: layouts fluidos, breakpoints justificados, margens coerentes, sem overflow horizontal não intencional; tabelas extensas podem ter scroll próprio. Validar telefone, tablet, laptop e monitor amplo, zoom do navegador e textos longos.

## 7. Componentes e interações
UX-07: navegação, filtros, ordenação, loading, vazio, erro, confirmações, feedback e recuperação; preservar seleção, foco, histórico e âncoras. Componentes expansíveis não carregam conteúdo fechado prematuramente; imagens podem abrir visualizador sem conflito com cards de navegação.

## 8. Acessibilidade
UX-08: foco visível, operação por teclado, nomes acessíveis, contraste, alternativas textuais/gestuais, movimento reduzido, sem dependência exclusiva de cor. WCAG 2.2 AA como referência de projeto, sem alegar certificação.

## 9. Visualização científica e rigor
UX-09: manter dados originais, origem e versão, unidade, denominador, método, filtros, recortes, exclusões, dados ausentes e incerteza quando aplicável. Totais reconciliados com dataset; legenda, eixos e escalas honestos; distinguir hipótese, resultado preliminar e validado. Reproduzir gráficos a partir de dados e código; registrar correções sem apagar origem. Research e Scientific Reviewer conforme risco. Não afirmar validação científica por teste visual.

## 10. Testes
UX-10: Quality Gate existente, sem workflow duplicado. Evidências por SHA: catálogo íntegro; links, teclado, contraste, estados, mobile/desktop, gestos quando aplicáveis, layout, rede e desempenho, consistência dos totais. Testes automatizados com fixtures; dispositivo físico separado de emulação. Bloquear regressões críticas e declarar não testado; exceções aprovadas e registradas. Usar LCR_TESTING_STANDARD e LCR_CICD_STANDARD.

## 11. Exemplos e evolução
UX-11: usar Basic Course or Project Website Template e implementação UNIFESP/ITA como referências, não copiar marcas privadas. Planner define público, jornadas e critérios; Drawer especifica interface; Builder implementa; Auditor avalia; humano aprova mudanças relevantes. START fornece normas e ícones sem sobrescrever projetos. Migração gradual de existentes, com inventário, validação e rollback. Fonte versionada Git; Drive espelho. Esta norma não é certificação científica ou de acessibilidade.
