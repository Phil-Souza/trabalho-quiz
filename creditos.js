window.addEventListener("load", () => {
  const cabecalho = document.querySelector(".cabecalho");
  const boxes = document.querySelectorAll(".boxcreditos");

  // Animação de entrada do cabeçalho
  setTimeout(() => {
    cabecalho.classList.add("aparecer");
  }, 200);

  // Animação de entrada das boxes em sequência
  boxes.forEach((boxcreditos, i) => {
    setTimeout(() => boxcreditos.classList.add("aparecer"), 600 + i * 200);
  });
});