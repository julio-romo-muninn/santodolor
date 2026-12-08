import { bottles } from '../data/pieces.js';

// La botella fijada al centro en desktop (se intercambia con la colección).
export default function Stage() {
  return (
    <div className="stage" id="stage" aria-hidden="true">
      <div className="inner" id="stage-inner">
        <img data-k="negra" className="on" src={bottles.negra} alt="" />
        <img data-k="morada" src={bottles.morada} alt="" />
        <img data-k="verde" src={bottles.verde} alt="" />
        <img data-k="naranja" src={bottles.naranja} alt="" />
      </div>
    </div>
  );
}
