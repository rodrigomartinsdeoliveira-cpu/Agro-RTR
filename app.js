let gps = null;

document.addEventListener('DOMContentLoaded', async () => {
  await initDB();
  atualizarLista();
});

function capturarGPS() {
  navigator.geolocation.getCurrentPosition(pos => {
    gps = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    };
    alert('GPS capturado');
  });
}

async function salvar() {
  const cliente = document.getElementById('cliente').value;
  const fase = document.getElementById('fase').value;
  const problema = document.getElementById('problema').value;
  const obs = document.getElementById('obs').value;

  if (!cliente || !fase || !problema) {
    alert('Preencha tudo');
    return;
  }

  salvarDB({
    data: new Date().toLocaleString(),
    cliente,
    fase,
    problema,
    obs,
    gps
  });

  alert('Salvo offline');
  atualizarLista();
}

async function atualizarLista() {
  const lista = document.getElementById('lista');
  const dados = await listarDB();
  lista.innerHTML = '';
  dados.reverse().forEach(v => {
    lista.innerHTML += `
      <p>📋 ${v.data}<br>${v.problema}</p>
      <hr>
    `;
  });
}
