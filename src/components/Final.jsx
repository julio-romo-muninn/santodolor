import taller from '../assets/bottles/taller.jpg';

export default function Final() {
  return (
    <section className="final wrap" data-state="final">
      <div className="l">
        <figure>
          <img src={taller} alt="Una pieza recién salida del taller, San Martín Tilcajete" loading="lazy" />
          <span className="play" aria-hidden="true"></span>
          <figcaption className="script">Una pieza recién salida del taller, San Martín Tilcajete.</figcaption>
        </figure>
      </div>
      <div aria-hidden="true"></div>
      <div className="r">
        <p className="prose" style={{ margin: 0 }}>Humo suave, nunca de ceniza. Piña cocida, cáscara de naranja, pimienta rosa y una tierra mineral que se queda mucho después del trago.</p>
        <h3>Estilo</h3>
        <p className="prose" style={{ margin: 0 }}>Se sirve a temperatura ambiente en copita o jícara, en sorbos cortos. Se besa, no se bebe de golpe. Con un gajo de naranja y sal de gusano si la mesa lo pide.</p>
      </div>
      <h2 className="display big grunge">Largo final</h2>
    </section>
  );
}
