import { posts as initialPosts } from "./data.js";

// Ler posts salvos ou usar os iniciais
let feedPosts = JSON.parse(localStorage.getItem("posts")) || initialPosts;

const feed = document.getElementById("feed");

// -------------------------
// RENDERIZAR POSTS
// -------------------------
export function renderPosts() {
  if (!feed) return;
  feed.innerHTML = "";

  feedPosts.forEach((post, index) => {
    const postElement = document.createElement("div");
    postElement.classList.add("post");

    postElement.innerHTML = `
      <h3>${post.usuario}</h3>
      <p>${post.texto}</p>
      ${post.imagem ? `<img src="${post.imagem}" alt="Imagem do post">` : ""}
      
      <div class="acoes">
        <button onclick="curtir(${index})">👍 Curtir</button>
        <span id="curtidas-${index}">${post.curtidas || 0} curtidas</span>
        <button onclick="compartilhar(${index})">🔄 Compartilhar</button>
        <button onclick="deletePost(${index})">🗑️ Excluir</button>
      </div>

      <div class="comentarios">
        <input type="text" id="comentario-${index}" placeholder="Escreva um comentário...">
        <button onclick="comentar(${index})">Comentar</button>
        <ul id="lista-comentarios-${index}"></ul>
      </div>
    `;

    // Inserir no DOM antes de manipular elementos internos
    feed.appendChild(postElement);

    // Preencher lista de comentários com botões de ação
    const ul = postElement.querySelector(`#lista-comentarios-${index}`);
    if (ul) {
      ul.innerHTML = (post.comentarios || []).map((cmt, ci) =>
        `<li>
           ${cmt} 
           <button onclick="curtirComentario(${index}, ${ci})">👍</button>
           <button onclick="excluirComentario(${index}, ${ci})">🗑️</button>
         </li>`
      ).join("");
    }

    // Forçar animação fade-in para este post
    setTimeout(() => {
      postElement.classList.add("mostrar");
    }, 50);
  });

  // Atualizar localStorage
  localStorage.setItem("posts", JSON.stringify(feedPosts));
}


// -------------------------
// FUNÇÕES CRUD E INTERAÇÕES
// -------------------------
export function createPost(usuario, texto, imagem = null) {
  const novoPost = {
    usuario,
    texto,
    imagem,
    curtidas: 0,
    comentarios: []
  };
  feedPosts.unshift(novoPost);
  localStorage.setItem("posts", JSON.stringify(feedPosts));
  renderPosts();
}

export function deletePost(i) {
  feedPosts.splice(i, 1);
  localStorage.setItem("posts", JSON.stringify(feedPosts));
  renderPosts();
}

export function curtir(i) {
  feedPosts[i].curtidas = (feedPosts[i].curtidas || 0) + 1;
  renderPosts();
  const span = document.getElementById(`curtidas-${i}`);
  if (span) span.style.color = "blue"; // feedback visual simples
}

export function comentar(i) {
  const input = document.getElementById(`comentario-${i}`);
  if (!input) return;
  const texto = input.value.trim();
  if (texto) {
    if (!feedPosts[i].comentarios) feedPosts[i].comentarios = [];
    feedPosts[i].comentarios.push(texto);
    input.value = "";
    renderPosts();
  }
}

export function compartilhar(i) {
  const postOriginal = feedPosts[i];
  const novoPost = {
    usuario: "Você compartilhou",
    texto: `Compartilhou o post de ${postOriginal.usuario}: "${postOriginal.texto}"`,
    imagem: postOriginal.imagem,
    curtidas: 0,
    comentarios: []
  };
  feedPosts.unshift(novoPost);
  renderPosts();
}

// -------------------------
// SCROLL INFINITO (opcional)
// -------------------------
export function carregarMaisPosts() {
  const novos = [
    { usuario: "Carlos Mendes", texto: "Scroll infinito animado 😎", curtidas: 0, comentarios: [] },
    { usuario: "Ana Paula", texto: "Mais posts chegando! 🚀", curtidas: 0, comentarios: [] }
  ];

  feedPosts.push(...novos);
  renderPosts();
}

export function editarPost(i) {
  const novoTexto = prompt("Editar post:", feedPosts[i].texto);
  if (novoTexto && novoTexto.trim() !== "") {
    feedPosts[i].texto = novoTexto.trim();
    renderPosts();
  }
}

export function curtirComentario(postIndex, cmtIndex) {
  // Aqui você pode adicionar um contador se quiser
  alert("Curtida no comentário! (simulação)");
}

export function excluirComentario(postIndex, cmtIndex) {
  feedPosts[postIndex].comentarios.splice(cmtIndex, 1);
  renderPosts();
}

export function filtrarPosts(texto) {
  return feedPosts.filter(p => p.texto.toLowerCase().includes(texto.toLowerCase()));
}


// Expor funções ao escopo global para compatibilidade com handlers inline (onclick="...")
if (typeof window !== "undefined") {
  window.createPost = createPost;
  window.deletePost = deletePost;
  window.curtir = curtir;
  window.comentar = comentar;
  window.compartilhar = compartilhar;
  window.carregarMaisPosts = carregarMaisPosts;
  window.editarPost = editarPost;
  window.curtirComentario = curtirComentario;
  window.excluirComentario = excluirComentario;
  window.filtrarPosts = filtrarPosts;
}


window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
    carregarMaisPosts();
  }
});
