window.addEventListener("load", () => {
  const cabecalho = document.querySelector(".cabecalho");
  const boxes = document.querySelectorAll(".boxsobre");

  // Animação de entrada do cabeçalho
  setTimeout(() => {
    cabecalho.classList.add("aparecer");
  }, 200);

  // Animação de entrada das boxes em sequência
  boxes.forEach((boxsobre, i) => {
    setTimeout(() => boxsobre.classList.add("aparecer"), 600 + i * 200);
  });
});