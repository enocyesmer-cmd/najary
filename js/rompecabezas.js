/* Rompecabezas: toca dos piezas para cambiarlas de lugar */
function rompecabezas() {
  const N = 3;
  // Se muestra mientras no exista la foto
  const DIBUJO = "data:image/svg+xml," + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#08184a'/><stop offset='.5' stop-color='#7a1f4d'/><stop offset='1' stop-color='#d90429'/></linearGradient></defs>" +
    "<rect width='600' height='600' fill='url(#g)'/>" +
    "<path d='M300 500C90 350 60 260 90 180c35-95 160-105 210-5 50-100 175-90 210 5 30 80 0 170-210 320z' fill='#ff8fb5'/>" +
    "<text x='300' y='285' font-family='Georgia' font-size='70' text-anchor='middle' fill='#4d0614'>" + NOMBRE + "</text></svg>");
  let foto = DIBUJO, orden = [...Array(N * N).keys()], elegida = null, movimientos = 0, resuelto = false;

  const caja = crear("div", "puzzle anim sube"), tablero = crear("div", "tablero");
  const info = crear("p", "movimientos"), mensaje = crear("p", "premio"), boton = crear("button", "jugar", "Revolver");
  mensaje.setAttribute("role", "status");
  caja.append(info, tablero, mensaje, boton);

  function dibujar() {
    info.textContent = "Movimientos: " + movimientos;
    tablero.classList.toggle("completo", resuelto);
    tablero.replaceChildren(...orden.map((pieza, lugar) => {
      const b = crear("button", "pieza" + (lugar === elegida ? " elegida" : ""));
      b.setAttribute("aria-label", "Pieza " + (pieza + 1) + " en el lugar " + (lugar + 1));
      const img = crear("img");
      img.src = foto;
      img.alt = "";
      img.draggable = false;
      img.style.left = -(pieza % N) * 100 + "%";
      img.style.top = -Math.floor(pieza / N) * 100 + "%";
      b.append(img);
      b.onclick = () => tocar(lugar);
      return b;
    }));
  }
  function tocar(lugar) {
    if (resuelto) return;
    if (elegida === null) elegida = lugar;
    else {
      if (elegida !== lugar) {
        [orden[elegida], orden[lugar]] = [orden[lugar], orden[elegida]];
        movimientos++;
      }
      elegida = null;
    }
    resuelto = orden.every((p, i) => p === i);
    dibujar();
    if (resuelto) mensaje.textContent = MENSAJE_PUZZLE;
    else tablero.children[lugar].focus({ preventScroll: true });
  }
  function revolver() {
    do {
      for (let i = orden.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [orden[i], orden[j]] = [orden[j], orden[i]];
      }
    } while (orden.every((p, i) => p === i));
    elegida = null; movimientos = 0; resuelto = false;
    mensaje.textContent = "";
    dibujar();
  }
  boton.onclick = revolver;
  revolver();

  const prueba = new Image();
  prueba.onload = () => { foto = FOTO_PUZZLE; dibujar(); };
  prueba.src = FOTO_PUZZLE;
  return caja;
}
