# PRD - Painel de Despesas

## 1. Overview do Projeto

**Título:** Painel de Despesas  
**Stack:** Vite + Vanilla TypeScript + HTML + CSS  
**Objetivo:** Criar uma aplicação web para gerenciar e visualizar despesas de forma intuitiva  
**Persistência:** Sem persistência de dados (dados em memória)  

---

## 2. Requisitos Funcionais

### 2.1 Gerenciamento de Despesas
- [ ] Adicionar nova despesa com os seguintes dados:
  - Título da despesa
  - Valor (número)
  - Categoria (seleção fixa)
- [ ] Visualizar lista completa de todas as despesas adicionadas
- [ ] Remover despesa da lista
- [ ] Editar despesa existente

### 2.2 Categorias
- [ ] Categorias pré-definidas (imutáveis):
  - Alimentação
  - Transporte
  - Lazer
  - Saúde
  - Outros

### 2.3 Cálculos e Visualizações
- [ ] Calcular soma total de todas as despesas
- [ ] Calcular total por categoria
- [ ] Atualizar valores em tempo real conforme despesas são adicionadas/removidas

---

## 3. Requisitos Técnicos

### 3.1 Arquitetura
- [ ] Utilizar Vanilla TypeScript (sem frameworks)
- [ ] **HTML Estático:** Estrutura HTML completa definida no `index.html`
- [ ] **TypeScript para Dados:** Responsável apenas pela manipulação de dados e atualização do DOM
- [ ] Separar lógica de dados (model) da apresentação (view)
- [ ] Código simples e de fácil manutenção
- [ ] Todos os event listeners devem ser adicionados via TypeScript (não inline no HTML)

### 3.2 Estrutura de Arquivos
```
src/
├── types.ts          (Definições de tipos)
├── main.ts           (Lógica de dados e manipulação do DOM)
├── style.css         (Estilos)
└── assets/           (Recursos estáticos)

index.html           (Estrutura HTML completa da aplicação)
```

**Responsabilidades:**
- `index.html`: Contém toda a estrutura visual da aplicação (sidebar, cards, formulário, lista)
- `types.ts`: Tipos e interfaces (Despesa, Categoria)
- `main.ts`: Lógica de negócio, gerenciamento de estado, atualização do DOM e event listeners

### 3.3 Estrutura do HTML

O arquivo `index.html` deve conter:

**Elementos Principais:**
- Sidebar esquerda com:
  - Card de total geral (ex: `<div id="totalGeral">`)
  - Lista de totais por categoria (ex: `<ul id="categoriasTotal">`)
  
- Área principal com:
  - Card de adicionar despesa (formulário com id/class específicas)
  - Lista de despesas (ex: `<ul id="despesasLista">`)
  - Itens de despesa usando template ou estrutura fixa com data-attributes

**Exemplo de estrutura de item:**
```html
<li class="despesa-item" data-id="abc123">
  <span class="despesa-titulo">...</span>
  <span class="despesa-valor">...</span>
  <span class="despesa-categoria">...</span>
  <button class="btn-remover" data-id="abc123">Remover</button>
  <button class="btn-editar" data-id="abc123">Editar</button>
</li>
```

**Responsabilidade TypeScript com HTML:**
- Apenas atualizar conteúdo textual de elementos existentes
- Adicionar/remover classes CSS para alterações visuais
- Gerenciar visibilidade de elementos
- Capturar valores de inputs do formulário
- Usar `querySelector` e `getElementById` para acessar elementos
- Não gerar estrutura HTML completa via JavaScript

### 3.4 Tipos de Dados
**src/types.ts deve incluir:**
- `Categoria`: enum ou union type com valores fixos
- `Despesa`: interface/type com campos:
  - `id: string` (identificador único)
  - `titulo: string` (descrição da despesa)
  - `valor: number` (valor em reais)
  - `categoria: Categoria` (categoria selecionada)

### 3.5 Dependências
- Vite (builder)
- TypeScript
- Bibliotecas nativas do navegador (sem dependências externas)

---

## 4. Requisitos Visuais/Design

### 4.1 Layout Geral
- **Layout em grid/flex:** Sidebar lateral esquerda + conteúdo principal à direita
- **Responsividade:** Funcional em diferentes tamanhos de tela

### 4.2 Sidebar Esquerda
- [ ] **Card de Resumo Total:**
  - Exibir soma total de todas as despesas
  - Formatação clara (ex: R$ 1.234,56)

- [ ] **Resumo por Categoria:**
  - Lista de categorias com seus totais
  - Formatação clara e legível
  - Indicação visual para cada categoria

### 4.3 Área Principal
- [ ] **Card de Adicionar Despesa:**
  - Posicionado acima da lista
  - Formulário com campos:
    - Input de título
    - Input de valor
    - Select de categoria
    - Botão "Adicionar"
  - Validação básica de campos

- [ ] **Lista de Despesas:**
  - Exibir todas as despesas adicionadas
  - Cada item deve mostrar: título, valor, categoria
  - Botões de ações (remover, editar)
  - Sem despesas: mensagem "Nenhuma despesa adicionada"

### 4.4 Estilos
- [ ] Design limpo e intuitivo
- [ ] Paleta de cores consistente
- [ ] Feedback visual para interações do usuário
- [ ] Diferenciação visual de categorias (cores/ícones)

---

## 5. Fluxo de Usuário e Fluxo Técnico

**Fluxo de Usuário:**
1. Usuário acessa a aplicação
2. Vê sidebar com total de despesas (inicialmente R$ 0,00)
3. Usa o card de adicionar para inserir uma nova despesa
4. Despesa aparece na lista com formatação adequada
5. Total e totais por categoria são atualizados automaticamente
6. Usuário pode remover ou editar despesas conforme necessário

**Fluxo Técnico:**
1. HTML estático é carregado com estrutura base vazia/sem dados
2. TypeScript inicializa e carrega dados em memória (array de despesas)
3. TypeScript atualiza o DOM com dados iniciais
4. Event listeners aguardam interações do usuário
5. Ao interagir (adicionar/remover/editar):
   - TypeScript atualiza o array de dados
   - TypeScript atualiza o DOM com novos valores (sem reconstruir HTML)
   - Totais são recalculados

---

## 6. Critérios de Aceitação

- [ ] HTML estático contém toda a estrutura visual
- [ ] TypeScript não cria elementos HTML (apenas atualiza conteúdo)
- [ ] Todas as despesas são armazenadas em memória (array em TypeScript)
- [ ] Lista de despesas atualiza em tempo real
- [ ] Totais (geral e por categoria) são precisos
- [ ] Sem erros de console ao adicionar/remover despesas
- [ ] TypeScript sem erros de compilação
- [ ] Código bem organizado e documentado
- [ ] Eventos JavaScript todos adicionados dinamicamente via TypeScript
- [ ] Elementos HTML possuem IDs ou classes específicas para manipulação

---

## 7. Notas e Considerações

- Não implementar persistência em localStorage ou banco de dados
- Manter código simples - priorizar legibilidade sobre performance
- IDs de despesas podem ser gerados usando timestamp ou UUID simples
- **HTML é a fonte da estrutura visual** - TypeScript apenas manipula dados e atualiza valores
- Usar `data-*` attributes no HTML para facilitar seleção e manipulação de elementos
- TypeScript deve ter funções como:
  - `renderTotalGeral()` - atualiza texto do total
  - `renderCategoriasTotal()` - atualiza totais por categoria
  - `renderDespesas()` - atualiza a lista de despesas
  - `adicionarDespesa()` - adiciona ao array e chama render functions
  - `removerDespesa(id)` - remove do array e atualiza DOM
  - `editarDespesa(id, dados)` - edita no array e atualiza DOM
- Evitar usar `innerHTML` para inserção de conteúdo dinâmico; preferir `textContent` ou `innerText`
