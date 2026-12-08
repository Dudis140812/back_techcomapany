
const openButtons = document.querySelector('#abrirMod');
const modal = document.querySelector("#modal-1");
const nomeUsuario = localStorage.getItem("nome");
openButtons.addEventListener("click", () => {
  modal.showModal(); //show ou showModal 
});

const closeButtons = document.querySelector('#sair');
closeButtons.addEventListener('click', () => {
  modal.close(); //fechar modal 
});

//menu hamburguer
const btnMenu = document.getElementById("btn-menu");
const dropdown = document.getElementById("dropdown-menu");

btnMenu.addEventListener("click", () => {
  dropdown.classList.toggle("ativo");
});

/* fechar clicando fora */
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu-hamburguer")) {
    dropdown.classList.remove("ativo");
  }
});

const btn = document.querySelector("#confirmar");
const input = document.querySelectorAll("input");
const select = document.querySelector("select");
const details = document.querySelector("details");

// document.querySelector('form').addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const nome = document.querySelector("#nome").value;
//   const descricao = document.querySelector("#descricao").value;
//   const tipoeletronico = document.querySelector("#tipoeletronico").value;
//   const modelo = document.querySelector("#modelo").value;
//   const telefone = document.querySelector("#telefone").value;
//   // const comentario = document.querySelector("#comentario").value;
//   console.log(nome, descricao, tipoeletronico, modelo);
//   const resposta = await fetch(`${api}cad_pedidos`, {
//     method: "POST",
//     headers: { "Content-Type": "application/JSON" },
//     body: JSON.stringify({
//       nome,
//       descricao,
//       tipoeletronico,
//       modelo,
//       telefone
//     }),
//   });
//   if (resposta.status == 201) {
//     window.location.reload();
//     return alert("Pedido cadastrado com sucesso!")

//   } else {
//     alert("Erro ao cadastro de pedido")
//   }

// });

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault()
  const fileInput = document.getElementById("imagem");
  const nome = document.querySelector("#nome").value;
  const descricao = document.querySelector("#descricao").value;
  const tipoeletronico = document.querySelector("#tipoeletronico").value;
  const modelo = document.querySelector("#modelo").value;
  const telefone = document.querySelector("#telefone").value;
  const imageFile = fileInput.files[0];
  const formData = new FormData();
  formData.append("descricao", descricao);
  formData.append("nome", nome)
  formData.append("tipoeletronico", tipoeletronico)
  formData.append("modelo", modelo);
  formData.append("telefone", telefone);
  formData.append("imagem", imageFile);
  console.log(formData);
  try {
    const response = await fetch("http://localhost:3000/cad_pedidos", {
      method: "POST",
      body: formData,
    });

    if (response.status == 201) {
      return alert("Produto cadastrado");
    }else{

      alert("Produto NÃO cadastrado");
    }
  } catch(error) {
    console.log("Erro ao cadastrar");
  }
});

const span = document.querySelector("#span");
const closeSpan = document.querySelector("#closeSpan");
closeSpan.addEventListener("click", () => {
  span.close();
  window.location.replace("../html/login.html");
});

if(!nomeUsuario){
  span.showModal();
}



const conteudo = document.querySelector(".grade-posts");

window.addEventListener("load", async () => {
  const resposta = await fetch(`${api}pedidos`);
  const produto = await resposta.json();

  produto.map((p) => {
    console.log(p);
    const card = document.createElement("div");
    card.classList.add("caixa-problema");

    const tipo = document.createElement("p");
    tipo.className = "p2";
    tipo.textContent = p.tipoeletronico;

    const byteArray = new Uint8Array(p.data.data);
    const blob = new Blob([byteArray], { type: "image/png" });
    const url = URL.createObjectURL(blob);
    const img = document.createElement("img");
    img.src = url;
    img.style.width = "50px";
    img.style.height = "50px";

    const nome = document.createElement("h3");
    nome.className = "p1";
    nome.textContent = p.nome;

    const telefone = document.createElement("h5");
    telefone.textContent = `Número de Contato: ${p.telefone}`;

    const linha = document.createElement("hr");
    linha.style.border = "none";
    linha.style.borderTop = "1px solid #eee";

    const modelo = document.createElement("h4");
    modelo.className = "mod";
    modelo.textContent = `Modelo: ${p.modelo}`;

    const descricao = document.createElement("p");
    descricao.textContent = `Descrição: ${p.descricao}`;

    const valor = document.createElement("h3");
    valor.className = "valor1";
    valor.textContent = `Valor: R$${p.valor}`;

    const comentario = document.createElement("details");

    const comentarioTexto = document.createElement("p");
    comentarioTexto.textContent = `Comentários: ${p.comentario}`;
    const summary = document.createElement("summary");
    summary.textContent = "Comentário";
    comentario.appendChild(summary);

    comentario.appendChild(comentarioTexto);
    card.appendChild(tipo);
    card.appendChild(img)
    card.appendChild(nome);
    card.appendChild(telefone);
    card.appendChild(linha);
    card.appendChild(modelo);
    card.appendChild(descricao);
    card.appendChild(valor);
    card.appendChild(comentario);

    conteudo.appendChild(card);
  });
});

const btnSair = document.querySelector("#btn-sair");
btnSair.addEventListener("click", () => {
  window.location.href = "../html/pagina_inicial.html";
});

const btnCadastrar = document.querySelector("#cadastrar");

btnCadastrar.addEventListener("click", () => {
  window.location.href = "../html/cadastro.html";
});
btnCadastrar.style.pointerEvents = "none";
const btnLogar = document.querySelector("#logar");
btnLogar.addEventListener("click", () => {
  window.location.href = "../html/login.html";
});
btnLogar.style.pointerEvents = "none";

