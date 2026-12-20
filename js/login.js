const campo = document.getElementById("llave");
const aviso = document.getElementById("error");
let abierto = false;
document.getElementById("ver").onclick = ev => {
  const oculto = campo.type === "password";
  campo.type = oculto ? "text" : "password";
  ev.target.textContent = oculto ? "Ocultar" : "Ver";
};
document.getElementById("pista").onclick = () => aviso.textContent = PISTA;
document.getElementById("form").addEventListener("submit", ev => {
  ev.preventDefault();
  if (abierto) return;
  if (campo.value.trim().toLowerCase() === LLAVE.toLowerCase()) {
    abierto = true;
    campo.blur();
    try { sessionStorage.setItem("acceso", "si"); } catch (e) {}
    location.href = "index.html#abierto";
  } else {
    aviso.textContent = "Esa no es la llave. Inténtalo otra vez.";
    const p = document.getElementById("panel");
    p.classList.remove("temblar"); void p.offsetWidth; p.classList.add("temblar");
    campo.select();
  }
});
