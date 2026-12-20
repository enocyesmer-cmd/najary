const COLORES = [            // [fondo, acento]
  ["#07060a", "#ff4d8d"],    // negro
  ["#4d0614", "#ffb3c1"],    // rojo
  ["#7a1f4d", "#ffd6e7"],    // rosa
  ["#08184a", "#8cc2ff"],    // azul
];

const main = document.getElementById("contenido");
const efectos = ["izq", "zoom", "der", "giro"];

function crear(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto) e.textContent = texto;
  return e;
}
function seccion(...hijos) {
  const s = crear("section");
  s.append(...hijos);
  main.append(s);
  return s;
}

seccion(
  crear("h1", "anim zoom", "Para " + NOMBRE),
  crear("p", "anim sube", "Pasa la página, cada una guarda un recuerdo."),
  crear("div", "flecha", "→")
).className = "portada";

MOMENTOS.forEach((m, i) => {
  const marco = crear("div", "foto anim " + efectos[i % efectos.length]);
  const img = crear("img");
  img.alt = m.titulo;
  img.onerror = () => img.replaceWith(crear("div", "hueco", "Aquí va " + m.foto));
  img.src = m.foto;
  marco.append(img, crear("span", "", m.pie));
  seccion(crear("h2", "anim sube", m.titulo), marco, crear("p", "anim sube", m.texto));
});

const [a, me, d] = INICIO.split("-").map(Number);
const hoy = new Date();
const dias = Math.max(0, Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(a, me - 1, d)) / 86400000));
// Meses y días desde INICIO
function tiempoJuntos() {
  let meses = (hoy.getFullYear() - a) * 12 + hoy.getMonth() - (me - 1);
  if (hoy.getDate() < d) meses--;
  if (meses < 0) return "";
  const corte = new Date(a, me - 1 + meses, d);
  const resto = Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(corte.getFullYear(), corte.getMonth(), corte.getDate())) / 86400000);
  return "Son " + meses + (meses === 1 ? " mes" : " meses") + " y " + resto + (resto === 1 ? " día" : " días") + " desde el " + new Date(a, me - 1, d).toLocaleDateString("es") + ".";
}
const contador = crear("div", "anim zoom", "0");
contador.id = "contador";
seccion(crear("h2", "anim sube", "Llevamos"), contador, crear("p", "anim sube", "días escribiendo nuestra historia"), crear("p", "anim sube", tiempoJuntos()));
seccion(crear("h2", "anim sube", "Una carta cada día"), crear("p", "anim sube", "Toca el día de hoy. Mañana habrá otra esperándote."), calendario());

seccion(crear("h2", "anim sube", "Te amo"), crear("p", "anim sube", CARTA), crear("div", "anim zoom flecha", "♥"));

seccion(crear("h2", "anim sube", "Un juego para ti"), crear("p", "anim sube", "Atrapa los corazones y esquiva los rotos."), juego());

seccion(crear("h2", "anim sube", "Arma nuestro rompecabezas"), crear("p", "anim sube", "Toca dos piezas para cambiarlas de lugar."), rompecabezas());

function contar() {
  const t0 = performance.now();
  (function paso(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / 1800));
    contador.textContent = Math.round(dias * p);
    if (p < 1) requestAnimationFrame(paso);
  })(t0);
}

function iniciar() {
  const paginas = [...main.children];
  const nav = crear("nav"), antes = crear("button", "", "‹"), numero = crear("span"), despues = crear("button", "", "›");
  nav.id = "paginas";
  antes.setAttribute("aria-label", "Página anterior");
  despues.setAttribute("aria-label", "Página siguiente");
  numero.setAttribute("aria-live", "polite");
  nav.append(antes, numero, despues);
  document.body.append(nav);
  let actual = 0;

  paginas.forEach((p, i) => {
    const [fondo, acento] = COLORES[i % COLORES.length];
    p.style.setProperty("--fondo", fondo);
    p.style.setProperty("--acento", acento);
    p.style.zIndex = paginas.length - i;
  });

  function ir(n) {
    actual = Math.max(0, Math.min(paginas.length - 1, n));
    paginas.forEach((p, i) => {
      p.classList.toggle("pasada", i < actual);
      p.classList.toggle("actual", i === actual);
      p.inert = i !== actual;
      p.querySelectorAll(".anim").forEach(e => e.classList.remove("visible"));
    });
    const pagina = paginas[actual];
    setTimeout(() => {
      if (!pagina.classList.contains("actual")) return;
      pagina.querySelectorAll(".anim").forEach(e => e.classList.add("visible"));
      if (pagina.contains(contador)) contar();
    }, 450);
    document.documentElement.style.setProperty("--acento", COLORES[actual % COLORES.length][1]);
    numero.textContent = (actual + 1) + " / " + paginas.length;
    antes.disabled = actual === 0;
    despues.disabled = actual === paginas.length - 1;
    document.getElementById("barra").style.width = (actual / (paginas.length - 1) * 100) + "%";
  }
  antes.onclick = () => ir(actual - 1);
  despues.onclick = () => ir(actual + 1);

  addEventListener("keydown", ev => {
    if (ev.target.tagName === "CANVAS" || document.querySelector("dialog[open]")) return;
    if (ev.key === "ArrowRight") ir(actual + 1);
    if (ev.key === "ArrowLeft") ir(actual - 1);
  });

  // Deslizar con el dedo (sin interferir con los juegos ni los botones)
  let inicio = null;
  main.addEventListener("pointerdown", ev => {
    inicio = ev.target.closest("canvas, button") ? null : { x: ev.clientX, y: ev.clientY };
  });
  main.addEventListener("pointerup", ev => {
    if (!inicio) return;
    const dx = ev.clientX - inicio.x, dy = ev.clientY - inicio.y;
    inicio = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) ir(actual + (dx < 0 ? 1 : -1));
  });
  main.addEventListener("dragstart", ev => ev.preventDefault());

  ir(0);
}

iniciar();
