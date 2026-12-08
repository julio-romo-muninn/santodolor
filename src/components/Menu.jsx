export default function Menu() {
  return (
    <nav className="menu" id="menu" aria-label="Menú">
      <ol>
        <li><a href="#espadin" data-close>Espadín <span>la reserva</span></a></li>
        <li><a href="#notas" data-close>Notas <span>de cata</span></a></li>
        <li><a href="#coleccion" data-close>Colección <span>cuatro piezas</span></a></li>
        <li><a href="#mesa" data-close>La mesa <span>maridajes</span></a></li>
        <li><a href="#lista" data-close>La lista <span>asignación anual</span></a></li>
      </ol>
      <div className="menu-foot label"><span>Santiago Matatlán, Oaxaca</span><span>hola@santodolor.com</span><span>@mezcalsantodolor</span></div>
    </nav>
  );
}
