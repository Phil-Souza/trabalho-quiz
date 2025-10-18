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
    question: "O que é considerado o “cérebro” do computador?",
    answers: [
      { id: 1, text: "HD", correct: false },
      { id: 2, text: "Placa-mãe", correct: false },
      { id: 3, text: "CPU", correct: true },
      { id: 4, text: "Memória RAM", correct: false },
    ],
  },
  {
    question: "Qual é a principal função da memória RAM?",
    answers: [
      { id: 1, text: "Armazenar arquivos permanentemente", correct: false },
      { id: 2, text: "Executar programas temporariamente", correct: true },
      { id: 3, text: "Controlar o fluxo de energia", correct: false },
      { id: 4, text: "Exibir imagens na tela", correct: false },
    ],
  },
  {
    question: "Qual destes é um dispositivo de entrada?",
    answers: [
      { id: 1, text: "Monitor", correct: false },
      { id: 2, text: "Impressora", correct: false },
      { id: 3, text: "Teclado", correct: true },
      { id: 4, text: "Caixa de som", correct: false },
    ],
  },
   {
    question: "A sigla SSD significa:",
    answers: [
      { id: 1, text: "Solid State Drive", correct: true },
      { id: 2, text: "System Storage Disk", correct: false },
      { id: 3, text: "Software Storage Device", correct: false },
      { id: 4, text: "Super Speed Disk", correct: false },
    ],
  },
   {
    question: "O que faz a placa-mãe?",
    answers: [
      { id: 1, text: "Gera energia para o sistema", correct: false },
      { id: 2, text: "Conecta e interliga todos os componentes do computador", correct: true },
      { id: 3, text: "Apenas processa gráficos", correct: false },
      { id: 4, text: "É responsável pelo som", correct: false },
    ],
  },
   {
    question: "Qual componente é responsável pelo processamento gráfico em jogos e vídeos?",
    answers: [
      { id: 1, text: "Fonte de alimentação", correct: false },
      { id: 2, text: "GPU", correct: true },
      { id: 3, text: "CPU", correct: false },
      { id: 4, text: "SSD", correct: false },
    ],
  },
   {
    question: "Qual das opções abaixo não é um tipo de memória?",
    answers: [
      { id: 1, text: "RAM", correct: false },
      { id: 2, text: "ROM", correct: false },
      { id: 3, text: "Cache", correct: false },
      { id: 4, text: "HDMI", correct: true },
    ],
  },
   {
    question: "O que significa a sigla BIOS?",
    answers: [
      { id: 1, text: "Basic Input/Output System", correct: true },
      { id: 2, text: "Binary Integrated Operating Software", correct: false },
      { id: 3, text: "Basic Internal Operation System", correct: false },
      { id: 4, text: "Bit Integrated Output System", correct: false },
    ],
  },
   {
    question: "O HD é usado principalmente para:",
    answers: [
      { id: 1, text: "Aumentar a velocidade do processador", correct: false },
      { id: 2, text: "Armazenar dados permanentemente", correct: true },
      { id: 3, text: "Melhorar a qualidade gráfica", correct: false },
      { id: 4, text: "Conectar periféricos", correct: false },
    ],
  },
   {
    question: "Qual componente fornece energia elétrica para o computador?",
    answers: [
      { id: 1, text: "Placa-mãe", correct: false },
      { id: 2, text: "Fonte de alimentação", correct: true },
      { id: 3, text: "Cooler", correct: false },
      { id: 4, text: "Processador", correct: false },
    ],
  },
   {
    question: "O que é um clock no processador?",
    answers: [
      { id: 1, text: "Um componente físico de refrigeração", correct: false },
      { id: 2, text: "A frequência de operação da CPU", correct: true },
      { id: 3, text: "O tipo de memória instalada", correct: false },
      { id: 4, text: "O tempo de inicialização do sistema", correct: false },
    ],
  },
   {
    question: "Qual conector é usado para monitores modernos?",
    answers: [
      { id: 1, text: "VGA", correct: false },
      { id: 2, text: "HDMI", correct: true },
      { id: 3, text: "PS/2", correct: false },
      { id: 4, text: "IDE", correct: false },
    ],
  },
   {
    question: "A memória cache serve para:",
    answers: [
      { id: 1, text: "Armazenar temporariamente dados de uso frequente pelo processador", correct: true },
      { id: 2, text: "Guardar arquivos de mídia", correct: false },
      { id: 3, text: "Melhorar a qualidade gráfica", correct: false },
      { id: 4, text: "Reduzir o consumo de energia", correct: false },
    ],
  },
   {
    question: "Qual destes dispositivos é considerado armazenamento secundário?",
    answers: [
      { id: 1, text: "CPU", correct: false },
      { id: 2, text: "RAM", correct: false },
      { id: 3, text: "SSD", correct: true },
      { id: 4, text: "Cache", correct: false },
    ],
  },
  {
    question: "Em notebooks, o cooler tem a função de:",
    answers: [
      { id: 1, text: "Melhorar o desempenho da GPU", correct: false },
      { id: 2, text: "Armazenar dados", correct: false },
      { id: 3, text: "Resfriar o processador", correct: true },
      { id: 4, text: "Controlar o áudio", correct: false },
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