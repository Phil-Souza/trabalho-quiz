window.addEventListener("load", () => {
  const cabecalho = document.querySelector(".cabecalho");
  const boxes = document.querySelectorAll(".box");

  // Animação de entrada do cabeçalho
  setTimeout(() => {
    cabecalho.classList.add("aparecer");
  }, 200);

  // Animação de entrada das boxes em sequência
  boxes.forEach((box, i) => {
    setTimeout(() => box.classList.add("aparecer"), 600 + i * 200);
  });
});