import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/familjen-grotesk';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './estilos/base.css';
import './estilos/componentes.css';
import './estilos/telas.css';

const ESPERA_MAXIMA_MS = 1500;

/** A letra é a cara do jogo: espera as fontes por um instante antes da primeira tela. */
const fontes = Promise.all([
  document.fonts.load('900 40px "Anybody Variable"'),
  document.fonts.load('500 16px "Familjen Grotesk Variable"'),
]);
const limite = new Promise((ok) => setTimeout(ok, ESPERA_MAXIMA_MS));

void Promise.race([fontes, limite])
  .catch(() => {})
  .then(() =>
    createRoot(document.getElementById('raiz')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
  );
