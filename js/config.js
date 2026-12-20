/* ====== EDITA SOLO ESTA PARTE ====== */
const LLAVE  = "10/01/26";          // llave de acceso
const PISTA  = "El día que empezamos (día/mes/año)."; // pista de la llave
const NOMBRE = "Najary";            // nombre de ella
const INICIO = "2026-01-10";         // fecha en que empezaron (año-mes-día)
const CARTA  = "Gracias por cada risa, cada abrazo y cada día a tu lado. Si volviera a empezar, te elegiría otra vez.";
const MOMENTOS = [
  { foto:"fotos/foto1.jpg", titulo:"Tú y yo", texto:"Sentado a tu lado, cualquier lugar es bonito.", pie:"Nosotros" },
  { foto:"fotos/foto2.jpg", titulo:"A tu lado", texto:"Tu compañía es mi parte favorita del día.", pie:"Juntos" },
  { foto:"fotos/foto3.jpg", titulo:"Tus travesuras", texto:"Hasta cuando me fastidias, me encantas.", pie:"Mi favorita" },
  { foto:"fotos/foto4.jpg", titulo:"Modo perritos", texto:"Contigo me permito ser ridículo y feliz.", pie:"Guau" },
  { foto:"fotos/foto5.jpg", titulo:"Tu carita", texto:"Ese gesto tuyo me gana siempre.", pie:"Aprobado" },
  { foto:"fotos/foto6.jpg", titulo:"Las risas", texto:"Los filtros raros también cuentan como recuerdos.", pie:"Qué caras" },
  { foto:"fotos/foto7.jpg", titulo:"Una noche bonita", texto:"Quisiera haber detenido el tiempo un ratito.", pie:"Esa noche" },
  { foto:"fotos/foto8.jpg", titulo:"Por siempre", texto:"Quiero seguir sumando recuerdos contigo.", pie:"Te amo" },
];
/* =================================== */

// Para escribir tu propia carta en una fecha: "mes-día": "texto"
const ESPECIALES = {
  "12-25": "Feliz Navidad. No necesito abrir ningún regalo para saber cuál es el mejor que tengo: eres tú. Que esta noche sientas todo lo que te quiero.",
  "01-01": "Feliz año nuevo. Mi deseo para este año es sencillo: más días contigo, más risas contigo y más motivos para verte feliz.",
  "02-14": "Feliz día del amor. Hoy todos lo celebran, pero yo tengo la suerte de sentirlo contigo cualquier día del año.",
};

// Juego
const META   = 20;   // corazones que necesita para ganar
const PREMIO = "¡Ganaste, Najary! Tu premio: un abrazo muy largo y una salida juntos. Cóbralo cuando quieras.";

// Rompecabezas
const FOTO_PUZZLE    = "fotos/rompecabezas.jpg";  // mejor si es cuadrada
const MENSAJE_PUZZLE = "¡Lo armaste! Así como estas piezas, contigo todo encaja.";
