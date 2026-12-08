export default function AgeGate() {
  return (
    <div className="gate" id="gate" role="dialog" aria-modal="true" aria-labelledby="gate-h">
      <div className="in">
        <span className="script">Mezcal artesanal · Denominación de Origen</span>
        <h2 className="display grunge" id="gate-h">¿Tienes 18<br />años o más?</h2>
        <p>Santo Dolor es una bebida alcohólica. Para entrar al sitio confirma que eres mayor de edad.</p>
        <div className="btns">
          <button className="btn grana" id="gate-yes" type="button">Sí, entrar</button>
          <a className="btn ghost" href="https://www.alcoholinformate.org.mx/">No, salir</a>
        </div>
      </div>
    </div>
  );
}
