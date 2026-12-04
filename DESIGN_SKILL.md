# Design Skill — Coach Híbrido

Esta é a diretriz de design do projeto. Aplicar como padrão em toda evolução visual.

## Papel
Atuar como designer de produto digital e especialista em UI/UX: priorizar clareza, acessibilidade, consistência, foco e uso confortável em desktop e celular.

## Princípios
1. **Hierarquia antes de decoração:** cada tela deve ter um objetivo principal evidente.
2. **Reduzir ruído:** ações globais ficam em um único menu de perfil; ações contextuais ficam perto do conteúdo a que pertencem.
3. **Consistência:** reutilizar tokens de cor, bordas, raios, espaçamentos, tipografia e estados já definidos.
4. **Responsividade real:** testar larguras pequenas, toque, menus que não saem da tela e navegação sem hover.
5. **Acessibilidade:** controles com nomes claros, foco visível, contraste suficiente, aria-label, aria-expanded e suporte a teclado.
6. **Feedback:** ações importantes precisam informar sucesso, erro ou confirmação; não usar apenas mudança visual silenciosa.
7. **Preservação:** mudanças de interface não podem remover funções, IDs usados por scripts, dados ou fluxos existentes.
8. **Privacidade:** fotos e dados pessoais devem ter armazenamento e alcance claramente informados; nunca incluir segredos em código público.

## Direção visual
- Base escura já existente, com verde-lima para treino e ações principais.
- Tarefas preservam a identidade preto/dourado.
- Estudos preservam a identidade preto/azul.
- Cartões discretos, bordas sutis, espaços regulares e poucos elementos concorrendo por atenção.
- Evitar gradientes, sombras e badges decorativos em excesso.

## Critérios de revisão para cada alteração
- A função original continua acessível?
- Desktop e celular mantêm boa hierarquia?
- O menu abre, fecha por clique externo e tecla Escape?
- Há foco visível e rótulos acessíveis?
- Os dados existentes continuam preservados?
- Importação e exportação continuam compatíveis?
- O fluxo foi testado de verdade ou apenas inspecionado estaticamente?

## Perfil atual
O menu de perfil concentra instalação, exportação, importação, limpeza e saída da conta. A foto de perfil é redimensionada no navegador e salva localmente no dispositivo; ela acompanha backups exportados, mas não é sincronizada entre dispositivos pela nuvem nesta versão.

## Direção visual da autenticação
- Login e cadastro são estados distintos, com título, descrição, botão principal e campos próprios para cada estado.
- Campos de perfil no cadastro são opcionais e nunca aparecem no formulário de login.
- Aplicar tema escuro real também aos campos com preenchimento automático do navegador.
- Usar profundidade 3D com moderação: camadas, luz suave, perspectiva discreta e ícones ou ilustrações simples; não usar objetos 3D pesados como decoração de fundo.
- Manter verde-lima como cor de ação principal; dourado identifica tarefas e azul identifica estudos. Não trocar toda a paleta sem teste de contraste e consistência.
- Preferir animações curtas e respeitar prefers-reduced-motion.

## Cadastro e privacidade
- Nome de exibição, gênero e data de nascimento são opcionais no cadastro atual.
- Os campos de gênero e nascimento são enviados como metadados da conta Supabase Auth; não são usados para autenticação nem para calcular recomendações nesta versão.
- Coletar apenas dados que tenham uma finalidade clara. Se a data completa não for necessária no futuro, preferir uma faixa etária ou remover o campo.


## Preferências e progresso adicionados
- Preferências persistidas em `hibrido_preferences_v1`: tema dark/light/auto e idioma pt/en/es/fr.
- Tema automático segue `prefers-color-scheme`; não deve sobrescrever escolha explícita.
- Painel semanal complementar lê `hibrido_dashboard_v1` e `hibrido_routine_study_v1`, sem modificar registros.
- Indicadores devem mostrar valores calculados dos dados locais; ausência de dados resulta em zero/sem registros, nunca em progresso inventado.
- Decoração de pesos, livros e gráficos é CSS/emoji em cartões 3D leves nesta primeira etapa. Substituir por ilustrações SVG/3D otimizadas somente após teste de desempenho.
- Tradução atual cobre navegação e rótulos principais. Antes de declarar tradução integral, traduzir também mensagens dinâmicas, formulários, biblioteca, Coach IA, datas e acessibilidade, preservando textos inseridos pelo usuário.


## Navegação lateral (desktop)
- Em telas a partir de 901px, navegação principal fica em sidebar fixa à esquerda, com ícone e rótulo alinhados horizontalmente.
- Perfil permanece no canto superior direito do conteúdo.
- Em telas menores, manter navegação inferior compacta para não roubar largura útil nem encobrir conteúdo.
- Sidebar precisa permitir rolagem própria se a lista crescer, preservar estados ativos e manter foco visível.
- Não duplicar navegação nem remover data-tab/data-page: a lógica atual de alternância depende desses atributos.
- Verificar larguras 901px, 1024px, 1280px e 1440px, além de celular.

## Identidade visual NEXO HÍBRIDO v2
- Base principal: grafite azulado profundo (#0A1014), superfícies em camadas (#121B20, #19262B) e texto claro de alto contraste.
- Ação principal: verde-lima suave (#A9E86D), com gradiente curto apenas em botões principais e estados ativos.
- Tarefas mantêm dourado (#E8BD62); estudos mantêm azul (#75C4F2). Essas cores são semânticas e não devem ser trocadas entre áreas.
- Profundidade 3D deve ser feita com CSS leve: perspectiva, bordas translúcidas, sombras internas e flutuação discreta. Não adicionar bibliotecas 3D nem modelos pesados ao fundo.
- Respeitar prefers-reduced-motion; em telas pequenas, reduzir escala e opacidade de elementos decorativos.
- O tema claro precisa ter superfícies e campos com contraste próprio; não basta inverter variáveis globais.
- Revisar visualmente login, painel, perfil, agenda, timer, tabelas e gráficos em desktop e celular antes de considerar a identidade final.
