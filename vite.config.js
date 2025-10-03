import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // --- AÑADE ESTA SECCIÓN ---
  // Le decimos a Vite que pre-cargue estos módulos de Firebase
  // para evitar el error de resolución.
  optimizeDeps: {
    include: [
      "firebase/app",
      "firebase/firestore"
    ],
  },
  // -------------------------
})
