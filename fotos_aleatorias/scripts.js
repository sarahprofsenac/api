async function carregarPersonagem() {
    const id = Math.floor(Math.random() * 826) + 1;
    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
        const data = await response.json();
        document.getElementById('nome').innerText = data.name;
        document.getElementById('foto').src = data.image;
        document.getElementById('status').innerText = `Status: ${data.status}`;
        document.getElementById('especie').innerText = `Espécie: ${data.species}`;
        document.getElementById('genero').innerText = `Gênero: ${data.gender}`;
        document.getElementById('origem').innerText = `Origem: ${data.origin.name}`;
        document.getElementById('localizacao').innerText = `Localização: ${data.location.name}`;
        document.getElementById('episodios').innerText = `Episódios: ${data.episode.length}`;
        document.getElementById('dataCriacao').innerText = `Data de Criação: ${new Date(data.created).toLocaleDateString()}`;
        document.getElementById('id').innerText = `ID: ${data.id}`;
        document.getElementById('url').innerText = `URL: ${data.url}`;

    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}
