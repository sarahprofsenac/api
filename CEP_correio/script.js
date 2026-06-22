
function buscarCEP() {
  const cep = document.getElementById('cep').value;

const url = `https://viacep.com.br/ws/${cep}/json/`;

  fetch(url)
    .then(response => response.json())
    .then(dados => {
      mostrarResultado(dados);
    })
    .catch(error => {
      console.log("Erro:", error);
    });
}

function mostrarResultado(dados) {
  const resultado = document.getElementById('resultado');

  if (dados.erro) {
    resultado.innerHTML = "CEP não encontrado!";
    return;
  }

  resultado.innerHTML = `
    <p><strong>Rua:</strong> ${dados.logradouro}</p>
    <p><strong>Bairro:</strong> ${dados.bairro}</p>
    <p><strong>Cidade:</strong> ${dados.localidade}</p>
    <p><strong>Estado:</strong> ${dados.uf}</p>
  `;
}