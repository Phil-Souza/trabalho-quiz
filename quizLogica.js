window.addEventListener("load", () => {
  const loginBox = document.querySelector(".app");
  if (loginBox) {
    setTimeout(() => loginBox.classList.add("aparecer"), 150);
  }
  });
const nomeUsuario = localStorage.getItem("nomeUsuario") || "Usuário";
const homeButton = document.getElementById("home-btn"); // <-- novo botão início
const questions = [
  {
    question: "O que é lógica de programação?",
    answers: [
      { id: 1, text: "A sequência de instruções que o computador executa para resolver um problema", correct: true },
      { id: 2, text: "Um tipo de linguagem de hardware", correct: false },
      { id: 3, text: "Um software para criar aplicativos", correct: false },
      { id: 4, text: "Uma estrutura física do computador", correct: false },
    ],
  },
  {
    question: "Em lógica de programação, o que significa o termo variável?",
    answers: [
      { id: 1, text: "Um valor que nunca muda", correct: false },
      { id: 2, text: "Um local na memória que armazena valores que podem mudar durante a execução", correct: true },
      { id: 3, text: "Um comando de repetição", correct: false },
      { id: 4, text: "Uma constante", correct: false },
    ],
  },
  {
    question: "Qual símbolo é usado normalmente para representar igualdade em linguagens de programação?",
    answers: [
      { id: 1, text: "=", correct: false },
      { id: 2, text: "==", correct: true },
      { id: 3, text: ":=", correct: false },
      { id: 4, text: "=>", correct: false },
    ],
  },
   {
    question: "Em uma estrutura condicional “se_____senão”, o programa:",
    answers: [
      { id: 1, text: "Sempre executa as duas opções", correct: false },
      { id: 2, text: "Escolhe entre duas alternativas com base em uma condição", correct: true },
      { id: 3, text: "Cria um laço de repetição", correct: false },
      { id: 4, text: "Armazena dados na memória", correct: false },
    ],
  },
   {
    question: "O que significa o comando while",
    answers: [
      { id: 1, text: "Executa uma ação uma única vez", correct: false },
      { id: 2, text: "Repete uma ação enquanto uma condição for verdadeira", correct: true },
      { id: 3, text: "Finaliza o programa", correct: false },
      { id: 4, text: "Cria uma variável", correct: false },
    ],
  },
   {
    question: "Qual é a principal função de um fluxograma?",
    answers: [
      { id: 1, text: "Representar visualmente a lógica de um algoritmo", correct: true },
      { id: 2, text: "Criar códigos em Java", correct: false },
      { id: 3, text: "Calcular expressões matemáticas", correct: false },
      { id: 4, text: "Executar programas automaticamente", correct: false },
    ],
  },
   {
    question: "O que é uma estrutura de repetição?",
    answers: [
      { id: 1, text: "Um erro no programa", correct: false },
      { id: 2, text: "Um conjunto de variáveis", correct: false },
      { id: 3, text: "Um comando que permite executar um bloco de instruções várias vezes", correct: true },
      { id: 4, text: "Um tipo de dado", correct: false },
    ],
  },
   {
    question: "O que significa o termo depuração (debug)?",
    answers: [
      { id: 1, text: "Compilar o programa", correct: false },
      { id: 2, text: "Corrigir erros no código", correct: true },
      { id: 3, text: "Traduzir o código para outra linguagem", correct: false },
      { id: 4, text: "Apagar o programa", correct: false },
    ],
  },
   {
    question: "OQual das opções é uma estrutura de decisão?",
    answers: [
      { id: 1, text: "for", correct: false },
      { id: 2, text: "while", correct: false },
      { id: 3, text: "if", correct: true },
      { id: 4, text: "print", correct: false },
    ],
  },
   {
    question: "O que é uma constante em programação?",
    answers: [
      { id: 1, text: "Um valor que muda frequentemente", correct: false },
      { id: 2, text: "Um valor fixo que não pode ser alterado durante a execução", correct: true },
      { id: 3, text: "Uma variável temporária", correct: false },
      { id: 4, text: "Um tipo de laço", correct: false },
    ],
  },
   {
    question: "Qual é o resultado lógico da expressão: 5>3 and 2<4",
    answers: [
      { id: 1, text: "Verdadeiro", correct: true },
      { id: 2, text: "Falso", correct: false },
      { id: 3, text: "Erro de sintaxe", correct: false },
      { id: 4, text: "Nulo", correct: false },
    ],
  },
   {
    question: "Qual palavra-chave é usada para encerrar um laço de repetição antes do tempo?",
    answers: [
      { id: 1, text: "stop", correct: false },
      { id: 2, text: "end", correct: false },
      { id: 3, text: "break", correct: true },
      { id: 4, text: "exit", correct: false },
    ],
  },
   {
    question: "O que é pseudocódigo",
    answers: [
      { id: 1, text: "Um código que não pode ser executado, mas descreve a lógica de um programa", correct: true },
      { id: 2, text: "Um código executável em qualquer linguagem", correct: false },
      { id: 3, text: "Um erro lógico", correct: false },
      { id: 4, text: "Um compilador", correct: false },
    ],
  },
   {
    question: "Em um programa, o comando “print” geralmente é usado para:",
    answers: [
      { id: 1, text: "Armazenar dados", correct: false },
      { id: 2, text: "Exibir informações na tela", correct: true },
      { id: 3, text: "Encerrar o programa", correct: false },
      { id: 4, text: "Declarar variáveis", correct: false },
    ],
  },
  {
    question: "O que é um algoritmo?",
    answers: [
      { id: 1, text: "Um erro no código", correct: false },
      { id: 2, text: "Um conjunto de passos lógicos e ordenados para resolver um problema", correct: true },
      { id: 3, text: "Um programa de computador pronto", correct: false },
      { id: 4, text: "Um tipo de linguagem de programação", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let chartInstance = null; // Variável para guardar a instância do gráfico

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  homeButton.style.display = "none";
  
  // Esconde a área de resultado e destrói o gráfico anterior (se existir)
  document.getElementById("resultadoFinal").style.display = "none";
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }
  
  showQuestion();
}


function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex];
  const questionNo = currentQuestionIndex + 1;

  // Aplica classe fade e remove antes de atualizar o texto
  questionElement.classList.remove("aparecer");
  questionElement.classList.add("fade");

  // Aguarda um pequeno tempo para a animação de saída
  setTimeout(() => {
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    // Cria os botões de resposta
    currentQuestion.answers.forEach((answer) => {
      const button = document.createElement("button");
      button.innerHTML = answer.text;
      button.classList.add("btn");
      answerButtons.appendChild(button);
      button.dataset.id = answer.id;
      button.addEventListener("click", selectAnswer);
    });

    // Força reflow e ativa a animação de entrada
    void questionElement.offsetWidth;
    questionElement.classList.add("aparecer");
  }, 150); // tempo do fade-out
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    // Corrige a lógica para mostrar a resposta correta se o usuário errar
    const answer = questions[currentQuestionIndex].answers.find(a => a.id == button.dataset.id);
    if (answer.correct) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  const totalQuestions = questions.length;
  const erros = totalQuestions - score;

  // --- LÓGICA DA MENSAGEM ---
  let message = "";
  const percentage = (score / totalQuestions) * 100;

  if (percentage === 100) {
    message = "Parabéns, você gabaritou! 🚀";
  } else if (percentage >= 70) { // Acertou 11 ou mais (de 15)
    message = "Ótimo desempenho! Você conhece bem o assunto.";
  } else if (percentage >= 40) { // Acertou 6 ou mais (de 15)
    message = "Bom, mas precisa melhorar um pouco.";
  } else { // Acertou 5 ou menos
    message = "Precisa estudar mais. Continue tentando!";
  }
  // --- FIM DA LÓGICA ---

  // Exibe o resultado e a nova mensagem
  questionElement.innerHTML = `${nomeUsuario}, você acertou ${score} de ${totalQuestions}!<br><span class="score-message">${message}</span>`;
  nextButton.style.display = "block";
  homeButton.style.display = "inline-block";
  nextButton.innerHTML = "Jogar Novamente";
  
  // Mostra a área do gráfico
  document.getElementById("resultadoFinal").style.display = "flex";
  
  mostrarGrafico(score, erros);
}

function mostrarGrafico(acertos, erros) {
  // Garante que o gráfico anterior seja destruído antes de criar um novo
  if (chartInstance) {
    chartInstance.destroy();
  }

  document.getElementById("acertos").textContent = acertos;
  document.getElementById("erros").textContent = erros;

  const ctx = document.getElementById('graficoResultado').getContext('2d');
  chartInstance = new Chart(ctx, { // Armazena a nova instância do gráfico
    type: 'pie',
    data: {
      labels: ['Acertos', 'Erros'],
      datasets: [{
        data: [acertos, erros],
        backgroundColor: ['#4CAF50', '#F44336'],
      }]
    },
    options: {
      plugins: {
        legend: {
          display: false
        }
      },
      responsive: false
    }
  });
}

function handleNextButton() {
  // Se houver mais uma questão à frente, incrementa e mostra
  if (currentQuestionIndex + 1 < questions.length) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    // Se não houver próxima (ou seja, já está na última), mostra o resultado final
    showScore();
  }
}

// -----------------------------
// Substitua o event listener do nextButton por este (mais tolerante a texto)
// -----------------------------
nextButton.addEventListener("click", () => {
  const texto = (nextButton.innerHTML || "").trim().toLowerCase();

  // Se o botão estiver com texto que indica "jogar novamente" (tolerante a maiúsculas/acentos),
  // reinicia o quiz. Caso contrário, avança para a próxima questão.
  if (texto.includes("jogar") || texto.includes("novamente") || texto.includes("jogar novamente")) {
    startQuiz();
  } else {
    handleNextButton();
  }
});

homeButton.addEventListener("click", () => {
  window.location.href = "inicio.html"; // troque pelo nome da sua tela inicial
});

startQuiz();