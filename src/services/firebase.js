// Importa las funciones que necesitas de los SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// ¡NUEVO! Importamos el servicio de Storage
import { getStorage } from "firebase/storage";

// Tu configuración de Firebase se queda igual
const firebaseConfig = {
  apiKey: "AIzaSyBVu4e3hAZyi0gEHYxC0kXBe5VJO07OuGw",
  authDomain: "bolero-web.firebaseapp.com",
  projectId: "bolero-web",
  storageBucket: "bolero-web.firebasestorage.app", // Este es tu "disco duro"
  messagingSenderId: "1074153920923",
  appId: "1:1074153920923:web:adb67c9fc16214e0be293e",
  measurementId: "G-45GZG0LT2L"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta la instancia de la base de datos de Firestore
export const db = getFirestore(app);
// ¡NUEVO! Exporta la instancia de Firebase Storage
export const storage = getStorage(app);