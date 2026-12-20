/* Calendario de cartas */
const INICIOS = [
  "Hoy desperté pensando en tu sonrisa.",
  "Hay algo en tu forma de mirarme que todavía me desarma.",
  "Si pudiera guardar un sonido, guardaría tu risa.",
  "En medio de un día cualquiera, apareces en mi cabeza y todo mejora.",
  "No sé en qué momento te volviste mi lugar favorito.",
  "Quería que lo primero que leyeras fuera esto: me haces muy feliz.",
  "Me gusta la persona que soy cuando estoy a tu lado.",
  "Entre todas las cosas bonitas que me han pasado, tú vas primero.",
  "A veces me quedo recordando nuestros momentos y sonrío solo.",
  "Contigo aprendí que lo simple también puede ser enorme.",
  "Hoy quiero recordarte algo que nunca me canso de decir.",
  "Tienes una manera de hacer que los problemas pesen menos.",
  "Pienso en ti y se me acomoda el corazón.",
];
const MEDIOS = [
  "Admiro tu fuerza, incluso en los días en que tú no la notas.",
  "Quiero escuchar tus historias, hasta las que ya me contaste.",
  "Tu cariño es la calma que no sabía que me hacía falta.",
  "Cada plan me gusta más cuando apareces en él.",
  "Quiero celebrar tus logros y acompañarte cuando algo salga mal.",
  "Eres bonita por fuera, y por dentro lo eres todavía más.",
  "No cambiaría tus ocurrencias por nada del mundo.",
  "Me encanta que podamos hablar de todo y también quedarnos en silencio.",
  "Sigo eligiéndote, con la misma ilusión y con más razones.",
  "Ojalá puedas verte, aunque sea un momento, como yo te veo.",
  "Mi abrazo siempre va a tener un espacio para ti.",
];
const CIERRES = [
  "Te amo, hoy un poquito más que ayer.",
  "Que tengas un día tan lindo como tú.",
  "Guárdame un abrazo, que lo voy a cobrar.",
  "Gracias por existir y por dejarme quererte.",
  "Aquí estoy, hoy y mañana.",
  "Sonríe, que alguien te piensa mucho.",
  "Siempre tuyo.",
];
function textoCarta(f) {
  const clave = String(f.getMonth() + 1).padStart(2, "0") + "-" + String(f.getDate()).padStart(2, "0");
  if (ESPECIALES[clave]) return ESPECIALES[clave];
  const n = Math.round(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate()) / 86400000);
  return [INICIOS[n % INICIOS.length], MEDIOS[n % MEDIOS.length], CIERRES[n % CIERRES.length]].join(" ");
}
function abrirCarta(f) {
  document.getElementById("carta-fecha").textContent = f.toLocaleDateString("es", { day:"numeric", month:"long", year:"numeric" });
  document.getElementById("carta-texto").replaceChildren(
    crear("p", "", NOMBRE + ":"), crear("p", "", textoCarta(f)));
  document.getElementById("carta").showModal();
}
function calendario() {
  const caja = crear("div", "calendario anim sube"), cabeza = crear("div", "mes"), rejilla = crear("div", "dias");
  const titulo = crear("span"), antes = crear("button", "", "‹"), despues = crear("button", "", "›");
  antes.setAttribute("aria-label", "Mes anterior");
  despues.setAttribute("aria-label", "Mes siguiente");
  cabeza.append(antes, titulo, despues);
  caja.append(cabeza, rejilla);
  const ahora = new Date();
  let mes = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
  function dibujar() {
    const y = mes.getFullYear(), m = mes.getMonth();
    const hoyDia = new Date(); hoyDia.setHours(0, 0, 0, 0);
    titulo.textContent = mes.toLocaleDateString("es", { month:"long", year:"numeric" });
    rejilla.replaceChildren(...["L","M","M","J","V","S","D"].map(d => crear("b", "", d)));
    for (let i = 0; i < (mes.getDay() + 6) % 7; i++) rejilla.append(crear("span"));
    for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
      const f = new Date(y, m, d), boton = crear("button", "", String(d));
      boton.disabled = f > hoyDia;              // los días futuros están cerrados
      if (+f === +hoyDia) boton.className = "hoy";
      boton.onclick = () => abrirCarta(f);
      rejilla.append(boton);
    }
  }
  antes.onclick = () => { mes.setMonth(mes.getMonth() - 1); dibujar(); };
  despues.onclick = () => { mes.setMonth(mes.getMonth() + 1); dibujar(); };
  dibujar();
  return caja;
}
