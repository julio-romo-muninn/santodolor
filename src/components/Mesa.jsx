import taller from '../assets/bottles/taller.jpg';

export default function Mesa() {
  return (
    <section className="mesa wrap" id="mesa">
      <figure><img src={taller} alt="Santo Dolor servido en la mesa" loading="lazy" /></figure>
      <div className="r">
        <span className="script">En la mesa</span>
        <h2 className="display">El mezcal habla.<br /><span className="grunge" style={{ color: 'var(--grana)' }}>La mesa escucha.</span></h2>
        <p className="prose" style={{ margin: 0 }}>Santo Dolor se pensó para acompañar comida, no para competir con ella. Tres maneras de servirlo que repetimos en casa.</p>
        <ul className="pairs">
          <li><span>Mole negro de Oaxaca</span><span>Noche Mandala</span></li>
          <li><span>Tlayuda con chapulines</span><span>Sol Coral</span></li>
          <li><span>Queso fresco y mango verde</span><span>Guacamayo</span></li>
        </ul>
        <a className="btn" href="#piezas">Reservar una pieza</a>
      </div>
    </section>
  );
}
