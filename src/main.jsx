import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

// Nota: sin <StrictMode> a propósito — el doble-montaje en dev reinicia
// GSAP/ScrollTrigger/Lenis y puede duplicar triggers. En producción da igual.
createRoot(document.getElementById('root')).render(<App />);
