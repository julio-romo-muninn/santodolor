import { bottles } from '../data/pieces.js';

export default function Reserva() {
  return (
    <section className="reserva wrap" id="espadin" data-state="reserva">
      <div className="l">
        <span className="script">Agave Espadín, de un solo palenque</span>
        <h2 className="display">Espadín<b className="grunge">MMXXVI</b></h2>
        <div className="prose">
          <p>Piñas de ocho años cocidas tres días en horno cónico de piedra, molidas en tahona y fermentadas en tinas de sabino. Doble destilación en alambique de cobre. Al final sólo queda el corazón.</p>
        </div>
        <a className="btn" href="#piezas">Reservar</a>
      </div>
      <img className="m-bottle" src={bottles.negra} alt="Botella Espadín Santo Dolor" />
      <div className="r">
        <ul className="facts">
          <li><b>47<sup>%</sup></b><span><strong>Alc. Vol.</strong>Graduación de salida del alambique, sin rebajar.</span></li>
          <li><b>8</b><span><strong>Años</strong>Lo que tarda un Espadín en madurar antes del corte.</span></li>
          <li><b>72</b><span><strong>Horas</strong>De cocción con leña de encino bajo tierra.</span></li>
          <li><b>2</b><span><strong>Destilaciones</strong>En cobre, cortando cabeza y cola a oído.</span></li>
        </ul>
      </div>
    </section>
  );
}
