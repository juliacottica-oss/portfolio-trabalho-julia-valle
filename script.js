document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const usuario = document.getElementById("usuario").value;
      const senha = document.getElementById("senha").value;

      if (usuario === "admin" && senha === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("editor").style.display = "block";
        carregar();
      } else {
        alert("Usuário ou senha incorretos!");
      }
    });
  }
});

function salvar() {
  const email = document.getElementById("email").value;
  const linkedin = document.getElementById("linkedin").value;
  const github = document.getElementById("github").value;

  localStorage.setItem("email", email);
  localStorage.setItem("linkedin", linkedin);
  localStorage.setItem("github", github);

  alert("Suas informações já foram salvas!")
}

function carregar() {
  document.getElementById("email").value = localStorage.getItem("email") || "";
  document.getElementById("linkedin").value = localStorage.getItem("linkedin") || "";
  document.getElementById("github").value = localStorage.getItem("github") || "";
}
