import useScrollAnimations from './hooks/useScrollAnimations.js';
import AgeGate from './components/AgeGate.jsx';
import Nav from './components/Nav.jsx';
import Menu from './components/Menu.jsx';
import Stage from './components/Stage.jsx';
import Hero from './components/Hero.jsx';
import Reserva from './components/Reserva.jsx';
import Final from './components/Final.jsx';
import Notas from './components/Notas.jsx';
import Coleccion from './components/Coleccion.jsx';
import Lineup from './components/Lineup.jsx';
import Mesa from './components/Mesa.jsx';
import Campo from './components/Campo.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';

export default function App() {
  useScrollAnimations();

  return (
    <>
      <div className="paper" aria-hidden="true"></div>
      <div className="vignette" aria-hidden="true"></div>
      <div className="rail" aria-hidden="true"><i id="rail"></i></div>

      <AgeGate />
      <Nav />
      <Menu />
      <Stage />

      <main id="inicio">
        <Hero />
        <Reserva />
        <Final />
        <Notas />
        <Coleccion />
        <Lineup />
        <Mesa />
        <Campo />
      </main>

      <Footer />
      <CookieBanner />
    </>
  );
}
