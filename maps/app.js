let map;
let service;
let infoWindow;
let markers = [];

// Coordenadas iniciais (São Paulo, Brasil)
const initialLocation = { lat: -23.5505, lng: -46.6333 };

// Inicializar o mapa
function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: initialLocation,
        styles: [
            {
                "featureType": "poi.business",
                "stylers": [{ "visibility": "off" }]
            }
        ]
    });

    infoWindow = new google.maps.InfoWindow();
    service = new google.maps.places.PlacesService(map);

    // Adicionar eventos
    document.getElementById('search-btn').addEventListener('click', searchPlaces);
    document.getElementById('search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPlaces();
    });

    // Buscar locais próximos ao iniciar
    searchNearby(initialLocation, 'restaurant');
}

// Função para buscar locais próximos
function searchNearby(location, type) {
    const request = {
        location: location,
        radius: 2000,
        type: type
    };

    service.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            clearMarkers();
            displayResults(results);
            results.forEach(place => {
                createMarker(place);
            });
        } else {
                handlePlacesStatus(status);
        }
    });
}

// Função para buscar locais por texto
function searchPlaces() {
    const query = document.getElementById('search-input').value;

    if (!query) {
        showError('Digite um local para buscar');
        return;
    }

    const request = {
        query: query,
        fields: ['name', 'geometry', 'formatted_address', 'photos', 'rating', 'types']
    };

    service.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            clearMarkers();
            if (results.length > 0) {
                // Centralizar mapa no primeiro resultado
                map.setCenter(results[0].geometry.location);
                map.setZoom(15);
                displayResults(results);
                results.forEach(place => {
                    createMarker(place);
                });
                clearError();
            } else {
                showError('Nenhum local encontrado com esse nome');
            }
        } else {
                handlePlacesStatus(status);
        }
    });
}

// Criar marcador no mapa
function createMarker(place) {
    const marker = new google.maps.Marker({
        map: map,
        position: place.geometry.location,
        title: place.name
    });

    markers.push(marker);

    marker.addListener('click', () => {
        getPlaceDetails(place.place_id, marker);
    });

    return marker;
}

// Obter detalhes do lugar
function getPlaceDetails(placeId, marker) {
    const request = {
        placeId: placeId,
        fields: ['name', 'formatted_address', 'formatted_phone_number', 'website', 'rating', 'user_ratings_total', 'photos', 'opening_hours']
    };

    service.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            showInfoWindow(place, marker);
        }
    });
}

// Mostrar janela de informações
function showInfoWindow(place, marker) {
    let content = `
        <div style="padding: 10px; max-width: 250px;">
            <h3 style="margin: 0 0 10px 0;">${place.name}</h3>
            <p><strong>Endereço:</strong> ${place.formatted_address || 'N/A'}</p>
    `;

    if (place.formatted_phone_number) {
        content += `<p><strong>Telefone:</strong> ${place.formatted_phone_number}</p>`;
    }

    if (place.website) {
        content += `<p><strong>Site:</strong> <a href="${place.website}" target="_blank">Visitar</a></p>`;
    }

    if (place.rating) {
        content += `<p><strong>Avaliação:</strong> ⭐ ${place.rating} (${place.user_ratings_total} avaliações)</p>`;
    }

    if (place.opening_hours) {
        const status = place.opening_hours.open_now ? '✅ Aberto' : '❌ Fechado';
        content += `<p><strong>Status:</strong> ${status}</p>`;
    }

    content += '</div>';

    infoWindow.setContent(content);
    infoWindow.open(map, marker);
}

// Exibir resultados na lista
function displayResults(results) {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = '';

    results.slice(0, 10).forEach((place, index) => {
        const div = document.createElement('div');
        div.className = 'result-item';

        let ratingHtml = '';
        if (place.rating) {
            ratingHtml = `<p><span class="info-label">Avaliação:</span> ⭐ ${place.rating}`;
            if (place.user_ratings_total) {
                ratingHtml += ` (${place.user_ratings_total} avaliações)`;
            }
            ratingHtml += '</p>';
        }

        div.innerHTML = `
            <h3>${place.name}</h3>
            <p><span class="info-label">Endereço:</span> ${place.formatted_address || 'N/A'}</p>
            ${ratingHtml}
        `;

        div.addEventListener('click', () => {
            map.setCenter(place.geometry.location);
            map.setZoom(17);
        });

        resultsList.appendChild(div);
    });
}

// Limpar marcadores
function clearMarkers() {
    markers.forEach(marker => marker.setMap(null));
    markers = [];
}

// Mostrar erro
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.innerHTML = `<div class="error">${message}</div>`;
}

// Tratamento específico para status retornados pela Places API
function handlePlacesStatus(status) {
    console.error('Places API status:', status);
    const lower = String(status).toUpperCase();
    if (lower === 'REQUEST_DENIED' || (window.google && google.maps && google.maps.places && status === google.maps.places.PlacesServiceStatus.REQUEST_DENIED)) {
        showError('REQUEST_DENIED: chave de API inválida, APIs não habilitadas ou faturamento não configurado.\nVerifique: 1) Habilite "Maps JavaScript API" e "Places API" no Google Cloud; 2) Ative faturamento no projeto; 3) Revise restrições da chave (para testes locais rode um servidor em http://localhost:8000 e adicione esse referrer nas restrições).');
    } else {
        showError('Erro na busca: ' + status);
    }
}

// Limpar erro
function clearError() {
    document.getElementById('error-message').innerHTML = '';
}

// O mapa será inicializado pela callback `initMap` chamada pela biblioteca do Google Maps