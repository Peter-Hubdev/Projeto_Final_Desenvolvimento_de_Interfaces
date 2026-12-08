# Projeto Final · Portfólio de TI

Portfólio pessoal de **Pedro Cardoso Barbosa**, estudante de Análise e Desenvolvimento de Sistemas (ADS) no Centro Universitário de Brasília.

Projeto desenvolvido para a 3ª Avaliação da disciplina de construção de interfaces web.

## Proposta

Apresentar quem eu sou, minhas habilidades, idiomas e projetos, além de formas de contato. A página tem três partes interativas em JavaScript: busca e filtro de projetos, uma calculadora de média e um formulário de contato com validação.

## Estrutura de pastas

```
Projeto Final/       
|   └── docs/
|       ├── index.html    Estrutura e conteúdo da página
│       |── style.css     Estilos, layout e responsividade
|       └── script.js     Comportamento: busca, calculadora e validação
└── README.md         Documentação do projeto
```

Para executar, abra o `index.html` em um navegador. Os arquivos devem permanecer nessas pastas, porque o HTML carrega o CSS e o JavaScript por caminho relativo.

## Tecnologias e recursos

**HTML5 semântico:** `header`, `main`, `section`, `article`, `footer` e títulos em ordem (`h1`, `h2`, `h3`). Cada seção tem título associado por `aria-labelledby`.

**CSS:** variáveis de cor em `:root`, Flexbox nos cabeçalhos e CSS Grid nos filtros e nos cartões. A responsividade usa media queries em 768px (duas colunas de projetos) e 992px (três colunas). Abaixo de 768px a página fica em uma coluna.

**JavaScript:** os conceitos das aulas do módulo estão aplicados assim:

| Conceito | Onde aparece |
|---|---|
| `let` e `const` | Todas as variáveis; `const` por padrão e `let` no contador de projetos |
| Tipos e conversão (`Number`, `trim`) | Leitura das notas e do nome na calculadora |
| Operadores de comparação (`===`, `>=`, `<`) | Classificação e filtros |
| Operadores lógicos (`&&`, `||`, `!`) | Filtro combinado (busca e categoria) e validação do e-mail |
| `if`, `else if`, `else` | Classificação da média e validações |
| Funções com `return` | `calcularMedia`, `classificar`, `atualizarProjetos` |
| DOM (`querySelector`, `textContent`, `value`, `hidden`) | Todas as interações |
| Eventos (`addEventListener` com `click`, `input`, `change`) | Busca, filtro, limpar, calcular e enviar |

## Regras da calculadora

- **Aprovado:** média 7 ou mais.
- **Recuperação:** média de 5 a menos de 7.
- **Reprovado:** média menor que 5.

Essas regras são as mesmas do projeto da Aula 3. Na Aula 2, o exercício usava 6 como limite de aprovação. Como a Aula 3 é o projeto integrador, optei por ela.

## Decisões de design e usabilidade

- **Hierarquia:** o nome aparece em destaque no topo, seguido de um resumo e de um link direto para os projetos.
- **Filtros:** a busca não diferencia maiúsculas de minúsculas e combina com o filtro por categoria. "Limpar filtros" volta à lista completa.
- **Feedback imediato:** a contagem de projetos muda a cada filtro. A calculadora e o contato mostram uma mensagem explicando o que está errado, como "Use notas entre 0 e 10." ou "Informe um e-mail válido."
- **Categorias em texto:** cada cartão mostra a categoria escrita, sem depender só de cor.
- **Validação antes do cálculo:** a calculadora verifica campos vazios antes de converter os valores, porque `Number("")` resulta em 0.

## Acessibilidade

- Todos os campos têm `label` associado pelo `for` e pelo `id`.
- As áreas de resultado usam `role="status"` ou `aria-live="polite"`, para que leitores de tela anunciem as mudanças sem o usuário precisar procurar.
- O foco do teclado aparece com contorno visível (`:focus-visible`).
- Os campos de nota têm `min`, `max` e `step`, mas a validação real é feita em JavaScript, porque esses atributos não impedem valores fora da faixa.

## Como o JavaScript funciona

1. **Projetos:** `atualizarProjetos()` percorre os cartões com um `for`, verifica se o texto contém a busca e se a categoria confere, e define `hidden` para mostrar ou esconder cada um. Depois atualiza a contagem.
2. **Calculadora:** ao clicar em "Calcular média", o código verifica campos vazios, converte as notas com `Number()`, valida a faixa de 0 a 10, calcula com `calcularMedia()`, classifica com `classificar()` e mostra o resultado com `textContent`.
3. **Contato:** ao clicar em "Enviar mensagem", o código valida nome, e-mail e mensagem (pelo menos 10 caracteres) e mostra a resposta na página.

O formulário de contato **não envia a mensagem para um servidor**, porque o projeto não tem back-end. Ele apenas valida os campos.

## Testes realizados

Os testes foram feitos com jsdom, um ambiente que simula o navegador no computador. Foram 26 verificações automáticas:

- **Calculadora (12):** campos vazios, notas -1 e 11, médias 4, 5, 6, 6.7, 7 e 8, e o exemplo do material (Mariana: 8, 7 e 9).
- **Busca e filtros (9):** estado inicial, busca com e sem maiúsculas, busca sem resultado, filtro por categoria, busca e categoria combinadas e limpeza dos filtros.
- **Contato (5):** nome vazio, e-mail sem @ ou vazio, mensagem com 9 caracteres e dados válidos.

Não testei o caso de nota não numérica, porque o campo `type="number"` do navegador já impede a digitação de letras. Também não verifiquei o visual em um navegador real. Antes da apresentação, abra a página, teste o celular (usando as ferramentas de desenvolvedor) e confira a navegação pelo teclado com a tecla Tab.

## Protótipo

Protótipo da interface: *a adicionar nesta pasta (por exemplo, `prototipo/`), com o link do Figma ou a imagem exportada.*

## Autor

Pedro Cardoso Barbosa · [GitHub](https://github.com/Peter-Hubdev) · [LinkedIn](https://www.linkedin.com/in/pedro-cardoso-1b82a32a5/) · pedrocbarbosa27@gmail.com
