// Configuración e inicialización de Firebase para el WMS Col 3:23 (Soñarimport S.A.)
// Estos valores son públicos (claves de cliente), no son secretos: es seguro tenerlos en el repositorio.
// SDK modular de Firebase v10, cargado directamente desde el CDN de gstatic (sin npm ni bundler),
// igual que el resto de la app carga XLSX/jsPDF/ExcelJS desde cdnjs cuando se necesitan.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDa-g9rMFwt6uQsiKX1kP3VpIWjHPH2iYs",
  authDomain: "wms-sonarimport.firebaseapp.com",
  projectId: "wms-sonarimport",
  storageBucket: "wms-sonarimport.firebasestorage.app",
  messagingSenderId: "684378921291",
  appId: "1:684378921291:web:22b62325dfacd616fa70ce"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const firestore = getFirestore(firebaseApp);
