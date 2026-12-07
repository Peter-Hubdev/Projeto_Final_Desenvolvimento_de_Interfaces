// Seleção dos elementos da página
const passos = document.querySelectorAll('#preparo li');
const contador = document.querySelector('#contador');
const botaoIngredientes = document.querySelector('#btn-ingredientes');
const ingredientes = document.querySelector('#ingredientes');

// Atualiza o texto que mostra quantos passos já foram concluídos
function atualizarContador() {
  const feitos = document.querySelectorAll('#preparo li.feito').length;
  contador.textContent = `${feitos} de ${passos.length} passos concluídos`;
}

// Marca ou desmarca um passo como feito
function alternarPasso(passo) {
  passo.classList.toggle('feito');
  atualizarContador();
}

// Clique com o mouse e teclas Enter ou Espaço (acessibilidade pelo teclado)
passos.forEach((passo) => {
  passo.addEventListener('click', () => {
    alternarPasso(passo);
  });

  passo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault(); // evita que a página role ao apertar Espaço
      alternarPasso(passo);
    }
  });
});

// Mostra ou oculta a seção de ingredientes
botaoIngredientes.addEventListener('click', () => {
  const estavaOculto = ingredientes.hidden;
  ingredientes.hidden = !estavaOculto;

  botaoIngredientes.textContent = estavaOculto
    ? 'Ocultar ingredientes'
    : 'Mostrar ingredientes';
  botaoIngredientes.setAttribute('aria-expanded', String(estavaOculto));
});

// Define o texto inicial do contador ao carregar a página
atualizarContador();
