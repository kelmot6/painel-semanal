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