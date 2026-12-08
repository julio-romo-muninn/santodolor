import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';

// Renderiza el árbol React a HTML estático en el build (sin efectos ni GSAP).
// El cliente vuelve a renderizar normalmente al cargar main.jsx.
export function render() {
  return renderToStaticMarkup(<App />);
}
