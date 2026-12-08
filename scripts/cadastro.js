document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.querySelector("#email").value;
  const senha = document.querySelector("#senha").value;
  const nome = document.querySelector("#nome").value;
  const endereco = document.querySelector("#endereco").value;
  const telefone = document.querySelector("#telefone").value;
  const resposta = await fetch(`${api}cadastro/user`, {

    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
   nome,
    email,
     senha,
      endereco,

      telefone
    })
  })
  if (resposta.status === 201) {
    alert("Cadastrado com sucesso");
    window.location.replace("../html/login.html");
  } else {
    alert("Cadastro inválido! Ou Email já cadastrado");

     
  }
})