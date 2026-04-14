console.log("¡Hola, el JS funciona!");

function actualizarReloj() {
  const ahora = new Date();
  const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const fechaFormat = ahora.toLocaleDateString('es-AR', opciones);
  const horaFormat = ahora.toLocaleTimeString('es-AR');

  document.getElementById('reloj').innerHTML = `${fechaFormat} - ${horaFormat}`;
}
// Se ejecuta cada 1000 milisegundos (1 segundo)
setInterval(actualizarReloj, 1000);
actualizarReloj(); // Para que cargue apenas abre la página
