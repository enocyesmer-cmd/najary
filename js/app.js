/* Instalar como app */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
(() => {
  const boton = document.getElementById("instalar");
  if (!boton) return;
  const instalada = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let aviso = null;
  boton.hidden = Boolean(instalada);                // oculto solo si ya se abrió como app
  addEventListener("beforeinstallprompt", ev => {   // Android y computadora
    ev.preventDefault();
    aviso = ev;
    boton.hidden = false;
  });
  boton.onclick = async () => {
    if (!aviso) return;
    aviso.prompt();
    const { outcome } = await aviso.userChoice;
    aviso = null;
    if (outcome === "accepted") boton.hidden = true;
  };
  addEventListener("appinstalled", () => boton.hidden = true);
})();
