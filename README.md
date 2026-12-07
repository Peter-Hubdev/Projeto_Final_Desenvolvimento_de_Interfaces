# Guia Prático: como fazer uma pizza à moda da Freddy's Family Dinner

Projeto Final da disciplina de Construção de Interfaces Web.
Autor: Pedro Cardoso Barbosa

## Sobre o projeto

Site informativo com o passo a passo para preparar uma pizza caseira, inspirado no tema da franquia de restaurantes Freddy's Family Dinner. A página traz introdução, lista de ingredientes, utensílios e modo de preparo interativo.

## Público-alvo

Pessoas que querem fazer pizza em casa e não têm experiência prévia na cozinha.

## Estrutura de arquivos

```
Projeto_Final/
├── index.html      Estrutura e conteúdo da página
├── style.css       Estilos visuais e regras de responsividade
├── script.js       Interações (mostrar/ocultar e marcar passos)
├── README.md       Documentação do projeto
├── imagens/
│   └── logo.jpg    Logotipo usado no cabeçalho
└── prototipo/      Protótipo da interface (link do Figma ou imagens das telas)
```

## Tecnologias

- HTML5 semântico
- CSS3 com Flexbox, Grid e media queries
- JavaScript com manipulação do DOM e eventos

## Decisões de design e UX

- **Paleta:** fundo preto com blocos vermelhos, para lembrar o tema da franquia e separar visualmente cada seção.
- **Ordem do conteúdo:** introdução, ingredientes, utensílios e preparo, na mesma ordem em que o leitor usa o guia.
- **Ingredientes em duas colunas:** massa e recheio ficam lado a lado para comparação rápida. Em celulares, as colunas são empilhadas.
- **Preparo em lista numerada:** as etapas precisam ser seguidas em ordem, por isso usam `<ol>`.
- **Botão de ocultar ingredientes:** quem já conhece a receita pode ler apenas o modo de preparo.
- **Contador de passos:** ajuda a acompanhar o progresso enquanto a pessoa cozinha.

## Usabilidade e acessibilidade

- Uso de elementos semânticos (`header`, `main`, `section`, `article`, `footer`) e de títulos em ordem hierárquica (`h1`, `h2`, `h3`).
- Imagem com texto alternativo (`alt`).
- Passos do preparo e botão acessíveis pelo teclado (Tab, e Enter ou Espaço para marcar), com indicador de foco visível.
- Contador com `aria-live`, para que leitores de tela anunciem a mudança.
- Botão com `aria-expanded`, informando se os ingredientes estão visíveis.
- Textos com contraste adequado sobre os fundos coloridos.

## Responsividade

- Acima de 600 px: massa e recheio lado a lado.
- Até 600 px: uma coluna, para facilitar a leitura no celular.
- O conteúdo usa largura máxima de 800 px e se ajusta à tela.

## Funcionalidades em JavaScript

| Funcionalidade | Evento | Alteração no DOM |
|---|---|---|
| Mostrar ou ocultar ingredientes | `click` no botão | Altera a propriedade `hidden`, o texto e o `aria-expanded` do botão |
| Marcar passo como feito | `click` e `keydown` em cada passo | Alterna a classe `feito` com `classList.toggle` |
| Contador de passos | Chamada após cada marcação | Atualiza o `textContent` do parágrafo de contagem |

## Como visualizar

1. Baixe ou clone a pasta `Projeto_Final`.
2. Confirme que o logotipo está em `imagens/logo.jpg`.
3. Abra o arquivo `index.html` em um navegador. Não é preciso instalar nada.

## Etapas de desenvolvimento

1. Escolha do tema e definição do público.
2. Protótipo da interface (ver pasta `prototipo/`).
3. Estruturação do conteúdo em HTML semântico.
4. Estilização com CSS e ajustes de responsividade.
5. Implementação das interações em JavaScript.
6. Testes de responsividade, de navegação pelo teclado e de leitura do conteúdo.
7. Revisão do texto e das quantidades da receita.

## Créditos e observações

- Imagem do logotipo: indicar a origem da imagem utilizada. Como ela pertence a terceiros, use-a apenas para fins didáticos, ou substitua por uma imagem própria.
- Conteúdo textual: elaborado pelo autor.

## Possíveis melhorias futuras

- Incluir uma versão com massa integral.
- Adicionar um botão para reiniciar os passos marcados.
