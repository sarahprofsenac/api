//  login com Google usando apenas front-end (Google Identity Services)
const CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID'; // substitua pela sua client_id

function parseJwt (token) {
	try {
		const base64Url = token.split('.')[1];
		const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
		const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
			return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
		}).join(''));
		return JSON.parse(jsonPayload);
	} catch (e) {
		return null;
	}
}

function showUser(idToken) {
	const payload = parseJwt(idToken);
	const container = document.getElementById('user-info');
	if (!payload) {
		container.innerHTML = '<div class="error">Não foi possível decodificar o token.</div>';
		return;
	}

	container.innerHTML = `
		${payload.picture ? `<img src="${payload.picture}" alt="avatar" style="width:72px;border-radius:50%;float:right;margin-left:12px">` : ''}
		<h2 style="margin:0">${payload.name || payload.email}</h2>
		<p><strong>Email:</strong> ${payload.email}</p>
		<p><strong>Sub (ID):</strong> ${payload.sub}</p>
		<div class="token"><strong>ID Token (JWT):</strong><br>${idToken}</div>
	`;
}

function clearUser() {
	document.getElementById('user-info').innerHTML = '';
}

function initClient() {
	if (!window.google || !google.accounts || !google.accounts.id) {
		console.error('Google Identity Services não carregado');
		return;
	}

	google.accounts.id.initialize({
		client_id: CLIENT_ID,
		callback: (resp) => {
			// resp.credential contém o ID token (JWT)
			showUser(resp.credential);
		}
	});

	google.accounts.id.renderButton(
		document.getElementById('button-area'),
		{ theme: 'outline', size: 'large', type: 'standard' }
	);

	document.getElementById('choose-account').addEventListener('click', () => {
		// Evita seleção automática e exibe prompt de login novamente
		google.accounts.id.disableAutoSelect();
		google.accounts.id.prompt();
	});

	document.getElementById('signout').addEventListener('click', () => {
		// Para demo local apenas removemos a exibição
		clearUser();
		// revoke token if desired (requires server or call to revoke endpoint with access token)
	});
}

window.addEventListener('load', initClient);