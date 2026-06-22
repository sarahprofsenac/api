async function buscarPais() {
 const nome = document.getElementById('inputPais').value;
 const url = `https://restcountries.com/v3.1/name/${nome}`;
 const resDiv = document.getElementById('resultado' );
 try {
 const response = await fetch(url);
 const data = await response.json();
 const pais = data[0];
 resDiv.style.display = 'block';
 resDiv.innerHTML = `
 <img src="${pais.flags.png}" alt="Bandeira">
 <h2>${pais.name.common}</h2>
 <p><strong>Capital:</strong> ${pais.capital[0]}</p>
 <p><strong>População:</strong> ${pais.population.toLocaleString()}</
 `;
 } catch (error) {
 alert("País não encontrado. Tente em inglês (ex: Brazil)");
 }
}
