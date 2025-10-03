import { createGlobalStyle } from 'styled-components';
// PASO 1: Importamos tu imagen desde la carpeta assets.
// Le damos un nombre de variable, por ejemplo "FondoBolero".
import FondoBolero from '../assets/fondo-bolero.jpg';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;700&family=Roboto:wght@400;500&display=swap');

  body {
    margin: 0;
    padding: 0;
    font-family: 'Roboto', sans-serif;
    background-color: #F3EADF;
  }

  .main-bg {
    /* PASO 2: Usamos la variable de la imagen importada como fondo. */
    background-image: url(${FondoBolero});
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    min-height: 100vh;
  }
  
  .backdrop-blur {
    backdrop-filter: blur(4px);
    background-color: rgba(0, 0, 0, 0.4); /* Aumenté un poco la opacidad para que se lea mejor */
    min-height: 100vh;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

