export default function Footer() {
  return (
    <footer className="footer" id="lista">
      <div className="wrap">
        <div className="top">
          <div>
            <h2 className="display">La lista de asignación</h2>
            <p style={{ margin: '14px 0 0', opacity: 0.8, maxWidth: '26em' }}>Una vez al año, cuando el maestro da el lote por terminado, avisamos primero a la lista. Sin promociones.</p>
            <form id="list-form" noValidate>
              <label htmlFor="list-email" className="label" style={{ position: 'absolute', left: '-9999px' }}>Correo electrónico</label>
              <input id="list-email" type="email" placeholder="Tu correo electrónico" autoComplete="email" required />
              <button type="submit">Unirme →</button>
            </form>
            <p className="ok" id="list-ok" aria-live="polite"></p>
            <div className="mail"><span>hola@santodolor.com</span><button className="copy" id="copy-mail" type="button">Copiar</button></div>
          </div>
          <div className="cols">
            <div><h4 className="label">Visita</h4><ul><li>Santiago Matatlán</li><li>Oaxaca, México</li><li>Con cita previa</li></ul></div>
            <div><h4 className="label">Casa</h4><ul><li><a href="#espadin">La reserva</a></li><li><a href="#coleccion">Colección</a></li><li><a href="#mesa">Maridajes</a></li><li><a href="#piezas">Reservar</a></li></ul></div>
            <div><h4 className="label">Redes</h4><ul><li><a href="https://instagram.com/">Instagram</a></li><li><a href="https://wa.me/">WhatsApp</a></li><li><a href="https://youtube.com/">YouTube</a></li></ul></div>
          </div>
        </div>
        <div className="legal label">
          <span>© 2026 Santo Dolor · Hecho en México · NOM-070</span>
          <span className="legal-links">
            <a href="/terminos-y-condiciones.html">Términos</a>
            <a href="/aviso-de-privacidad.html">Privacidad</a>
            <a href="/politica-de-cookies.html">Cookies</a>
          </span>
          <span>El abuso en el consumo de este producto es nocivo para la salud · Venta sólo a mayores de 18 años</span>
        </div>
      </div>
      <div className="display mega grunge" aria-hidden="true">Santo Dolor</div>
    </footer>
  );
}
