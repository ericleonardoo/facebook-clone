export function initLogin() {
  const loginContainer = document.createElement("div");
  loginContainer.id = "login-container";
  loginContainer.innerHTML = `
    <div class="login-box">
      <h2>Entrar</h2>
      <input type="text" id="login-usuario" placeholder="Digite seu nome">
      <button id="btn-login">Entrar</button>
    </div>
  `;
  document.body.prepend(loginContainer);

  const savedUser = localStorage.getItem("usuario");
  if (savedUser) {
    loginContainer.style.display = "none";
    mostrarUsuarioLogado(savedUser);
  }

  document.getElementById("btn-login").addEventListener("click", () => {
    const nome = document.getElementById("login-usuario").value.trim();
    if (nome !== "") {
      localStorage.setItem("usuario", nome);
      loginContainer.style.display = "none";
      mostrarUsuarioLogado(nome);
    } else {
      alert("Digite um nome válido!");
    }
  });
}

function mostrarUsuarioLogado(nome) {
  let display = document.getElementById("user-display");
  if (!display) {
    display = document.createElement("div");
    display.id = "user-display";
    const topbar = document.querySelector(".topbar");
    topbar.appendChild(display);
  }
  display.innerHTML = `Olá, <b>${nome}</b> <button id="btn-logout">Sair</button>`;
  document.getElementById("btn-logout").addEventListener("click", () => {
    localStorage.removeItem("usuario");
    location.reload();
  });
}
