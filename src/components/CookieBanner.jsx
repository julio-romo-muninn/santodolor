import { useEffect, useState } from 'react';

// Aviso de cookies no bloqueante. No carga analítica por sí mismo; registra la
// preferencia en localStorage. Invisible en SSR (estado inicial oculto).
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem('sd-cookies')) setVisible(true);
    } catch (e) { /* almacenamiento no disponible */ }
  }, []);

  function choose(value) {
    try { localStorage.setItem('sd-cookies', value); } catch (e) { /* noop */ }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-label="Aviso de cookies">
      <p>
        Usamos cookies y almacenamiento esencial para que el sitio funcione y recordar tus
        preferencias. Conoce más en nuestra <a href="/politica-de-cookies.html">Política de Cookies</a>.
      </p>
      <div className="c-btns">
        <button className="c-no" type="button" onClick={() => choose('rechazadas')}>Rechazar</button>
        <button className="c-ok" type="button" onClick={() => choose('aceptadas')}>Aceptar</button>
      </div>
    </div>
  );
}
