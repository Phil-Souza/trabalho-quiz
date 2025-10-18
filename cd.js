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
    question: "O que é Ciência de Dados?",
    answers: [
      { id: 1, text: "O estudo apenas de bancos de dados relacionais", correct: false },
      { id: 2, text: "A arte de criar dashboards visuais", correct: false },
      { id: 3, text: "A área que combina estatística, programação e conhecimento de domínio para extrair insights de dados", correct: true },
      { id: 4, text: "O processo de construir hardware para coleta de dados", correct: false },
    ],
  },
  {
    question: "Qual destas linguagens é mais usada em Ciência de Dados?",
    answers: [
      { id: 1, text: "Java", correct: false },
      { id: 2, text: "Python", correct: true },
      { id: 3, text: "C++", correct: false },
      { id: 4, text: "PHP", correct: false },
    ],
  },
 {
    question: "O que significa a sigla EDA em Ciência de Dados?",
    answers: [
      { id: 1, text: "Exploratory Data Analysis", correct: true },
      { id: 2, text: "Enhanced Data Application", correct: false },
      { id: 3, text: "Entity Data Algorithm", correct: false },
      { id: 4, text: "External Data Assessment", correct: false },
    ],
  },
  {
    question: "Qual biblioteca Python é usada principalmente para manipular dados em formato de tabela?",
    answers: [
      { id: 1, text: "Matplotlib", correct: false },
      { id: 2, text: "TensorFlow", correct: false },
      { id: 3, text: "Pandas", correct: true },
      { id: 4, text: "OpenCV", correct: false },
    ],
  },
    {
    question: "O que é uma variável dependente em um modelo de Machine Learning?",
    answers: [
      { id: 1, text: "A variável usada como entrada", correct: false },
      { id: 2, text: "A variável que se deseja prever", correct: true },
      { id: 3, text: "Uma variável descartada", correct: false },
      { id: 4, text: "Um parâmetro de ajuste do modelo", correct: false },
    ],
  },
   {
    question: "Em Machine Learning, o que é overfitting?",
    answers: [
      { id: 1, text: "Quando o modelo generaliza bem os novos dados", correct: false },
      { id: 2, text: "Quando o modelo se ajusta demais aos dados de treino e erra nos novos", correct: true },
      { id: 3, text: "Quando o modelo não aprende nada", correct: false },
      { id: 4, text: "Quando os dados são insuficientes para o treinamento", correct: false },
    ],
  },
    {
    question: "Qual destes algoritmos é usado para classificação?",
    answers: [
      { id: 1, text: "K-Means", correct: false },
      { id: 2, text: "Regressão Linear", correct: false },
      { id: 3, text: "Árvore de Decisão", correct: true },
      { id: 4, text: "PCA", correct: false },
    ],
  },
   {
    question: "O que é normalização de dados?",
    answers: [
      { id: 1, text: "Excluir valores nulos", correct: false },
      { id: 2, text: "Escalar os valores para uma faixa comum", correct: true },
      { id: 3, text: "Converter texto em números", correct: false },
      { id: 4, text: "Remover colunas redundantes", correct: false },
    ],
  },
   {
    question: "Qual métrica é adequada para avaliar modelos de classificação binária?",
    answers: [
      { id: 1, text: "Erro Quadrático Médio (MSE)", correct: false },
      { id: 2, text: "Acurácia", correct: true },
      { id: 3, text: "Desvio Padrão", correct: false },
      { id: 4, text: "Coeficiente de Correlação", correct: false },
    ],
  },
   {
    question: "O que é um dataset?",
    answers: [
      { id: 1, text: "Um gráfico de dispersão", correct: false },
      { id: 2, text: "Um conjunto de dados organizados para análise", correct: true },
      { id: 3, text: "Um tipo de rede neural", correct: false },
      { id: 4, text: "Um script de automação", correct: false },
    ],
  },
   {
    question: "Qual tipo de gráfico é ideal para observar a relação entre duas variáveis numéricas?",
    answers: [
      { id: 1, text: "Gráfico de pizza", correct: false },
      { id: 2, text: "Gráfico de barras", correct: false },
      { id: 3, text: "Gráfico de dispersão (scatter plot)", correct: true },
      { id: 4, text: "Histograma", correct: false },
    ],
  },
    {
    question: "O que faz a função groupby() na biblioteca Pandas?",
    answers: [
      { id: 1, text: "Agrupa dados por uma ou mais colunas", correct: true },
      { id: 2, text: "Remove valores duplicados", correct: false },
      { id: 3, text: "Mescla dois DataFrames", correct: false },
      { id: 4, text: "Cria colunas derivadas", correct: false },
    ],
  },
    {
    question: "O que é uma matriz de confusão?",
    answers: [
      { id: 1, text: "Uma tabela que mostra os acertos e erros de um modelo de classificação", correct: true },
      { id: 2, text: "Um tipo de gráfico estatístico", correct: false },
      { id: 3, text: "Uma estrutura para armazenar dados", correct: false },
      { id: 4, text: "Um método para normalizar valores", correct: false },
    ],
  },

   {
    question: "Qual destes é um exemplo de aprendizado não supervisionado?",
    answers: [
      { id: 1, text: "Regressão Linear", correct: false },
      { id: 2, text: "Árvore de Decisão", correct: false },
      { id: 3, text: "K-Means", correct: true },
      { id: 4, text: "Naive Bayes", correct: false },
    ],
  },
{
    question: "O que é Big Data?",
    answers: [
      { id: 1, text: "Dados armazenados em uma planilha", correct: false },
      { id: 2, text: "Conjuntos de dados muito grandes e complexos para ferramentas tradicionais", correct: true },
      { id: 3, text: "Um tipo de modelo de regressão", correct: false },
      { id: 4, text: "Um formato de arquivo JSON", correct: false },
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