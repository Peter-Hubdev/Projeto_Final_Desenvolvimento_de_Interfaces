/* ==========================================================================
   Projetos: busca por texto e filtro por categoria
   Conceitos: querySelector, addEventListener, value, textContent, hidden,
   if/else, let/const, return e for.
   ========================================================================== */

const busca = document.querySelector('#busca')
const categoria = document.querySelector('#categoria')
const limpar = document.querySelector('#limpar')
const cards = document.querySelectorAll('#lista .project')
const statusProjetos = document.querySelector('#status')

function atualizarProjetos() {
  const termo = busca.value.trim().toLowerCase()
  const categoriaEscolhida = categoria.value
  let quantidade = 0

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i]
    const texto = card.textContent.toLowerCase()
    const correspondeBusca = texto.includes(termo)
    const correspondeCategoria = categoriaEscolhida === '' || card.dataset.categoria === categoriaEscolhida

    // A propriedade hidden esconde o cartão quando ele não atende aos filtros.
    card.hidden = !(correspondeBusca && correspondeCategoria)

    if (!card.hidden) {
      quantidade = quantidade + 1
    }
  }

  if (quantidade === 0) {
    statusProjetos.textContent = 'Nenhum projeto encontrado.'
  } else if (quantidade === 1) {
    statusProjetos.textContent = '1 projeto encontrado'
  } else {
    statusProjetos.textContent = quantidade + ' projetos encontrados'
  }
}

busca.addEventListener('input', atualizarProjetos)
categoria.addEventListener('change', atualizarProjetos)
limpar.addEventListener('click', () => {
  busca.value = ''
  categoria.value = ''
  atualizarProjetos()
})

atualizarProjetos()

/* ==========================================================================
   Calculadora de média (regras da Aula 3)
   Aprovado: média >= 7 | Recuperação: 5 <= média < 7 | Reprovado: média < 5
   ========================================================================== */

const nomeAluno = document.querySelector('#nome-aluno')
const nota1 = document.querySelector('#nota1')
const nota2 = document.querySelector('#nota2')
const nota3 = document.querySelector('#nota3')
const botaoCalcular = document.querySelector('#calcular')
const resultado = document.querySelector('#resultado')

function calcularMedia(a, b, c) {
  return (a + b + c) / 3
}

function classificar(media) {
  if (media >= 7) {
    return 'Aprovado'
  } else if (media >= 5) {
    return 'Recuperação'
  } else {
    return 'Reprovado'
  }
}

botaoCalcular.addEventListener('click', () => {
  // 1. Ler o nome e verificar campos vazios antes de converter os números.
  const estudante = nomeAluno.value.trim()
  if (estudante === '' || nota1.value === '' || nota2.value === '' || nota3.value === '') {
    resultado.textContent = 'Preencha todos os campos.'
    return
  }

  // 2. Converter os valores para número.
  const n1 = Number(nota1.value)
  const n2 = Number(nota2.value)
  const n3 = Number(nota3.value)

  // 3. Validar o intervalo de cada nota.
  const valores = [n1, n2, n3]
  const invalida = valores.some(nota => Number.isNaN(nota) || nota < 0 || nota > 10)
  if (invalida) {
    resultado.textContent = 'Use notas entre 0 e 10.'
    return
  }

  // 4. Calcular, classificar e mostrar o resultado na página.
  const media = calcularMedia(n1, n2, n3)
  const situacao = classificar(media)
  resultado.textContent = `${estudante}: média ${media.toFixed(1)}. Situação: ${situacao}.`
})

/* ==========================================================================
   Formulário de contato: validação de campos
   Não há servidor neste projeto, então a mensagem só é validada na página.
   ========================================================================== */

const contatoNome = document.querySelector('#contato-nome')
const contatoEmail = document.querySelector('#contato-email')
const contatoMensagem = document.querySelector('#contato-mensagem')
const botaoEnviar = document.querySelector('#enviar-contato')
const respostaContato = document.querySelector('#resposta-contato')

botaoEnviar.addEventListener('click', () => {
  const nome = contatoNome.value.trim()
  const email = contatoEmail.value.trim()
  const mensagem = contatoMensagem.value.trim()

  if (nome === '') {
    respostaContato.textContent = 'Informe seu nome.'
    return
  }

  if (!email.includes('@') || !email.includes('.')) {
    respostaContato.textContent = 'Informe um e-mail válido.'
    return
  }

  if (mensagem.length < 10) {
    respostaContato.textContent = 'A mensagem precisa ter pelo menos 10 caracteres.'
    return
  }

  respostaContato.textContent = `Obrigado, ${nome}! Sua mensagem foi validada.`
})
