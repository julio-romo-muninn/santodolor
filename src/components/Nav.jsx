export default function Nav() {
  return (
    <header className="nav" id="nav">
      <div className="nav-l">
        <button className="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i></button>
        <a className="logo" href="#inicio">Santo Dolor<small>Mezcal · Oaxaca</small></a>
      </div>
      <a className="btn grana" href="#piezas">Reservar<span className="hide-s">&nbsp;una pieza</span></a>
    </header>
  );
}
