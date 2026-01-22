let db;

function initDB() {
  return new Promise(resolve => {
    const req = indexedDB.open('AgroRTR_DB', 1);

    req.onupgradeneeded = e => {
      db = e.target.result;
      db.createObjectStore('visitas', { keyPath: 'id', autoIncrement: true });
    };

    req.onsuccess = e => {
      db = e.target.result;
      resolve();
    };
  });
}

function salvarDB(data) {
  const tx = db.transaction('visitas', 'readwrite');
  tx.objectStore('visitas').add(data);
}

function listarDB() {
  return new Promise(resolve => {
    const tx = db.transaction('visitas', 'readonly');
    const req = tx.objectStore('visitas').getAll();
    req.onsuccess = () => resolve(req.result);
  });
}
