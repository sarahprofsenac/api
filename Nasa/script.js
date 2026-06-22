        async function carregarFotoNasa() {
            const apiKey = 'DEMO_KEY'; // Chave gratuita da NASA
            const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
            try {
                const response = await fetch(url);
                const data = await response.json();
                document.getElementById('tituloNasa').innerText = data.title;
                document.getElementById('imagemNasa').src = data.url;
                document.getElementById('descricaoNasa').innerText = data.explanation;
            } catch (error) {
                console.error("Erro ao carregar dados da NASA");
            }
        }
        // Carrega automaticamente ao abrir a página
        carregarFotoNasa();