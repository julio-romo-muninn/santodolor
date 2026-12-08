import { bottles } from '../data/pieces.js';

const splats = [
  { style: { '--sz': '300px', left: '8%', top: '30%', '--tr': '-6deg' }, color: 'grana', seed: '3', b: 'Humo de encino', s: 'De los tres días de horno bajo tierra.' },
  { style: { '--sz': '280px', right: '9%', top: '22%', '--tr': '5deg' }, color: 'tinta', seed: '11', b: 'Piña cocida', s: 'Dulzor de agave, miel oscura.' },
  { style: { '--sz': '250px', left: '20%', bottom: '8%', '--tr': '4deg' }, color: 'tinta', seed: '21', b: 'Cáscara de naranja', s: 'Cítrico amargo, aceites.' },
  { style: { '--sz': '240px', right: '17%', bottom: '12%' }, ring: true, seed: '5', b: 'Tierra mineral', s: 'El final largo y seco.' },
];

export default function Notas() {
  return (
    <section className="notas" id="notas" data-state="notas">
      <div className="head"><span className="script">Lo que deja en la copita</span><h2 className="display">Notas de cata</h2></div>
      <img className="m-bottle" src={bottles.negra} alt="Botella Santo Dolor" />
      {splats.map((sp, i) => (
        <div
          key={i}
          className={sp.ring ? 'splat ring' : 'splat'}
          style={sp.style}
          data-color={sp.color}
          data-ring={sp.ring ? '1' : undefined}
          data-seed={sp.seed}
        >
          <canvas></canvas>
          <div className="t"><b>{sp.b}</b><span>{sp.s}</span></div>
        </div>
      ))}
    </section>
  );
}
