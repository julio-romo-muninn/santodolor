import { bottles } from '../data/pieces.js';

export default function Hero() {
  return (
    <section className="hero wrap" data-state="hero">
      <span className="tag script">Mezcal artesanal de un solo palenque · Oaxaca</span>
      <h1 className="display grunge" aria-label="Santo Dolor">
        <span className="ln"><span>Santo</span></span>
        <span className="ln"><span>Dolor</span></span>
      </h1>
      <img className="m-bottle" src={bottles.negra} alt="Botella Santo Dolor pintada a mano" />
      <div className="cue label">Desliza para servir</div>
      <div className="stamp label"><span>Edición MMXXVI</span><span style={{ opacity: 0.6 }}>180 piezas pintadas a mano</span></div>
    </section>
  );
}
