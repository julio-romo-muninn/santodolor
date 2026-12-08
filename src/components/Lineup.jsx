import { pieces } from '../data/pieces.js';

export default function Lineup() {
  return (
    <section className="lineup wrap" id="piezas" data-state="lineup">
      <div className="head">
        <span className="script">La edición completa</span>
        <h2 className="display">Ciento ochenta <b className="grunge">piezas</b></h2>
      </div>
      <ul className="row">
        {pieces.map((p) => (
          <li key={p.k}>
            <div className="bt"><img src={p.img} alt={p.name} loading="lazy" /></div>
            <span className="lbl">{p.name}</span>
            <span className="sub">{p.sub}</span>
            <span className="pr">{p.price}</span>
            <a className="ask" href="#lista">Solicitar</a>
          </li>
        ))}
      </ul>
      <div className="fine label"><span>Precios en MXN · 750 ml</span><span>Firmadas por el artista bajo la base</span><span>Envío asegurado en México</span></div>
    </section>
  );
}
