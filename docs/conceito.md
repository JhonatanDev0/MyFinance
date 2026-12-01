# Conceito

MyFinance é um PWA de controle financeiro inspirado num bloco de notas: cada lançamento é uma "nota" (uma conta a pagar), e o app soma tudo automaticamente para mostrar quanto ainda falta pagar.

## Nota

Cada nota tem:

- **Valor**: número sempre positivo.
- **Descrição**: texto livre.
- **Categoria**: texto livre, criado pelo usuário (sem lista fixa).
- **Mês de referência**: mês ao qual a conta pertence (padrão: mês atual), escolhido no formulário.
- **Paga**: marcada pelo checkbox na lista.
- **Data/hora**: timestamp de criação, usado para ordenação cronológica.

## Regras

- **Total a pagar**: soma das contas ainda não pagas. Marcar uma conta como paga abate o valor dela do total (e do subtotal do mês); desmarcar devolve.
- **Ordenação**: por mês de referência (mais recente primeiro) e, dentro do mês, por data de criação. Cada grupo mostra quanto falta pagar naquele mês.
- **Edição e exclusão**: qualquer nota pode ser editada ou excluída (com confirmação antes de excluir); o total se ajusta automaticamente.
- **Categoria**: apenas metadado de organização, não afeta o cálculo do total. Categorias já usadas são sugeridas por autocompletar ao criar uma nova nota.
- **Backup**: como os dados vivem só no navegador (`localStorage`), o usuário pode exportar um arquivo `.json` com todas as notas e reimportá-lo depois (substituindo as notas atuais).

## Fluxo de uso

1. Usuário abre o app e vê o total em destaque.
2. Adiciona uma conta (mês de referência, valor, descrição, categoria).
3. Marca a conta como paga quando quitar — o valor sai do total a pagar.
4. Pode editar ou excluir qualquer nota existente.

## Fora do escopo (por enquanto)

- Stack técnica, persistência, PWA (service worker/manifest).
- Design visual.
- Relatórios e totais por categoria.
- Múltiplos usuários, sync em nuvem, backend.
- Merge inteligente de backups (import sempre substitui tudo).

## Próximos passos

1. Estrutura técnica (stack, persistência local, config de PWA).
2. Design visual (telas, componentes, identidade visual).
