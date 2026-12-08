import { Fragment } from 'react';
import { pieces } from '../data/pieces.js';

export default function Coleccion() {
  return (
    <section className="coleccion" id="coleccion" data-state="coleccion">
      <div className="frame wrap" id="frame">
        {pieces.map((p, i) => (
          <article key={p.k} className={i === 0 ? 'piece first' : 'piece'} data-k={p.k}>
            <h2 className="name display grunge">{p.nameLines[0]}<br />{p.nameLines[1]}</h2>
            <img className="m-bottle p-img" src={p.img} alt={p.name} loading="lazy" />
            <div className="l">
              <span className="no">{p.no}</span>
              <span className="script">{p.script}</span>
              <p className="prose" style={{ margin: 0 }}>{p.prose}</p>
            </div>
            <div aria-hidden="true"></div>
            <div className="r">
              <dl>
                {p.specs.map(([dt, dd]) => (
                  <Fragment key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </Fragment>
                ))}
              </dl>
              <div className="price"><b>{p.price}</b><a className="label" href="#piezas">Solicitar →</a></div>
            </div>
          </article>
        ))}
        <div className="dots" id="dots" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></div>
      </div>
    </section>
  );
}
