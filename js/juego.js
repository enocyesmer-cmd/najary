/* Juego: atrapa los corazones */
function juego() {
  const ANCHO = 360, ALTO = 460;
  const caja = crear("div", "juego anim sube"), marcador = crear("div", "marcador");
  const puntosTxt = crear("span"), vidasTxt = crear("span");
  const lienzo = crear("canvas"), boton = crear("button", "jugar", "Jugar"), premio = crear("p", "premio");
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  lienzo.tabIndex = 0;
  lienzo.setAttribute("aria-label", "Juego: mueve la canasta con el dedo, el ratón o las flechas");
  premio.setAttribute("role", "status");
  marcador.append(puntosTxt, vidasTxt);
  caja.append(marcador, lienzo, boton, premio);
  const c = lienzo.getContext("2d");
  let x, puntos, vidas, cosas, espera, antes, activo = false;

  function actualizar() {
    puntosTxt.textContent = "Corazones: " + puntos + " / " + META;
    vidasTxt.textContent = "Vidas: " + "♥".repeat(vidas);
  }
  function dibujar() {
    c.clearRect(0, 0, ANCHO, ALTO);
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const o of cosas) {
      c.font = "34px serif";
      c.fillStyle = o.roto ? "#8a8a96" : "#ff4d8d";
      c.fillText("♥", o.x, o.y);
      if (o.roto) {               // grieta del corazón roto
        c.strokeStyle = "#111";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(o.x, o.y - 9); c.lineTo(o.x - 5, o.y - 2); c.lineTo(o.x + 4, o.y + 4); c.lineTo(o.x, o.y + 12);
        c.stroke();
      }
    }
    c.fillStyle = "#fff";
    c.beginPath();
    c.roundRect(x - 40, ALTO - 40, 80, 24, [4, 4, 16, 16]);
    c.fill();
    c.fillStyle = "#a4133c";
    c.font = "bold 14px sans-serif";
    c.fillText(NOMBRE, x, ALTO - 27, 72);
  }
  function terminar(gano) {
    activo = false;
    boton.textContent = "Jugar otra vez";
    boton.hidden = false;
    premio.textContent = gano ? PREMIO : "Casi lo logras. Inténtalo otra vez, mi amor.";
  }
  function paso(t) {
    if (!activo) return;
    if (!lienzo.closest("section.actual")) {          // en pausa si cambia de página
      antes = t;
      requestAnimationFrame(paso);
      return;
    }
    const dt = Math.min(0.05, (t - antes) / 1000);   // pausa suave si cambia de pestaña
    antes = t;
    espera -= dt;
    if (espera <= 0) {
      cosas.push({ x: 24 + Math.random() * (ANCHO - 48), y: -20, roto: Math.random() < 0.22 });
      espera = 0.7;
    }
    for (const o of cosas) {
      o.y += (150 + puntos * 4) * dt;
      if (!o.fuera && o.y > ALTO - 48 && o.y < ALTO - 16 && Math.abs(o.x - x) < 48) {
        o.fuera = true;
        if (o.roto) vidas--; else puntos++;
        actualizar();
      }
    }
    cosas = cosas.filter(o => !o.fuera && o.y < ALTO + 20);
    dibujar();
    if (puntos >= META) terminar(true);
    else if (vidas <= 0) terminar(false);
    else requestAnimationFrame(paso);
  }
  function reiniciar() {
    x = ANCHO / 2; puntos = 0; vidas = 3; cosas = []; espera = 0;
    actualizar();
    dibujar();
  }
  const limitar = v => Math.max(40, Math.min(ANCHO - 40, v));
  function mover(ev) {
    const r = lienzo.getBoundingClientRect();
    x = limitar((ev.clientX - r.left) * ANCHO / r.width);
    if (!activo) dibujar();
  }
  lienzo.addEventListener("pointermove", mover);
  lienzo.addEventListener("pointerdown", mover);
  lienzo.addEventListener("keydown", ev => {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    x = limitar(x + (ev.key === "ArrowLeft" ? -30 : 30));
  });
  boton.onclick = () => {
    reiniciar();
    premio.textContent = "";
    boton.hidden = true;
    activo = true;
    antes = performance.now();
    lienzo.focus({ preventScroll: true });
    requestAnimationFrame(paso);
  };
  reiniciar();
  return caja;
}
