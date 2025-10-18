window.addEventListener("load", () => {
  const loginBox = document.querySelector(".login-box");
  if (loginBox) {
    setTimeout(() => loginBox.classList.add("aparecer"), 150);
  }

  const botaoEntrar = document.getElementById("entrar");
  const inputNome = document.getElementById("nome");

  // Recupera o nome salvo, se houver, e preenche o campo
  const nomeSalvo = localStorage.getItem("nomeUsuario");
  if (nomeSalvo) {
    inputNome.value = nomeSalvo;
  }

  botaoEntrar.addEventListener("click", () => {
    const nome = inputNome.value.trim();

    if (!nome) {
      alert("Por favor, digite seu nome.");
      return;
    }

    // Salva o nome no localStorage
    localStorage.setItem("nomeUsuario", nome);

    // Redireciona para a página principal
    window.location.href = "inicio.html";
  });
});