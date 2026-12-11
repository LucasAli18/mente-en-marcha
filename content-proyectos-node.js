/* Mente en Marcha — Proyecto de entrega "Biblioteca" (Node.js + Express).
   Los ejercicios de código se ejecutan con Node real en las pruebas; los de Express son de lectura. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'intermedio'; })[0].subs.push(
    { id: 'pe-biblio', nombre: 'Proyecto: Biblioteca (Node.js + Express)', icono: '📚', intro: 'Préstamos con ejemplares limitados: API REST, condiciones de carrera, pruebas y un verificador por HTTP.' }
  );

  var X = [];
  var s = 'pe-biblio';
  function T(id, level, t, q, a) { X.push({ id: id, sub: s, type: 'tarjeta', level: level, t: t, q: q, a: a }); }
  function D(id, level, t, prompt, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'decidir', level: level, t: t, prompt: prompt, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function C(type, id, level, t, extra) {
    var e = { id: id, sub: s, type: type, level: level, t: t, answer: 0 };
    for (var k in extra) e[k] = extra[k];
    e.options = [extra.ok].concat(extra.bad); delete e.ok; delete e.bad;
    e.hints = [extra.hint]; delete e.hint;
    X.push(e);
  }
  var PAUSA = 'const pausa = () => new Promise((resolve) => setImmediate(resolve));';

  T('pcn-01', 1, 'El contrato de la API', '¿Qué es el contrato de la API y por qué importa en este proyecto?', 'Es la lista de rutas, datos de entrada y salida y códigos HTTP que tu API promete. El verificador solo conoce el contrato: hace pedidos HTTP y compara respuestas. Si cambiás un nombre de campo o un código, deja de pasar aunque tu lógica esté bien.');
  T('pcn-02', 1, 'Códigos HTTP del proyecto', '¿Qué significan 201, 400, 404 y 409 en esta API?', '201: se creó un recurso. 400: los datos enviados no son válidos. 404: no existe lo que se pidió (socio, libro o préstamo). 409: el pedido choca con el estado actual (sin ejemplares, DNI repetido, libro ya prestado, límite de préstamos).');
  D('pcn-03', 2, 'Libro sin ejemplares', 'Un socio pide un libro que no tiene ejemplares disponibles. ¿Qué responde la API?', '409 con {"error": "..."} explicando que no quedan ejemplares', ['500 con el error de Node', '200 con un array vacío', '404 porque no hay libro'], 'El libro existe, lo que cambia es su estado.', 'El pedido es válido y el libro existe: el problema es el estado del sistema, que es un conflicto (409).');
  D('pcn-04', 2, 'Cuerpo inválido', 'Llega POST /api/socios con el email "hola". ¿Qué hacés?', 'Validar y responder 400 antes de guardar nada', ['Guardarlo igual y avisar después', 'Responder 404', 'Dejar que Node falle con un 500'], 'Se valida lo que entra, no lo que ya se guardó.', 'Los datos inválidos se rechazan con 400 en la entrada, así no se guarda información incorrecta.');
  T('pcn-05', 2, 'Condición de carrera', '¿Qué es una condición de carrera en Node si es de un solo hilo?', 'Aunque Node ejecute un solo hilo, cada await cede el control. Si hacés "leer el stock, esperar la base de datos y restar", otro pedido puede leer el mismo stock en medio. Los dos ven "queda 1" y se vende de más.');
  D('pcn-06', 3, 'Evitar la sobreventa', 'Dos pedidos simultáneos piden el último ejemplar. ¿Qué lo evita?', 'Serializar la sección crítica por libro (un candado o una transacción con bloqueo)', ['Revisar el stock una vez más antes de responder', 'Poner un console.log', 'Confiar en que Node es de un solo hilo'], 'La lectura y la escritura tienen que ocurrir sin que se cuele otro pedido.', 'Con un candado por libro, el segundo pedido espera al primero y ve el stock ya descontado. Revisar "una vez más" deja el mismo hueco entre revisar y guardar.');
  D('pcn-07', 2, 'Errores en rutas async de Express 4', 'En Express 4, una ruta async lanza un error y no hay try/catch. ¿Qué pasa?', 'La promesa rechazada no llega al manejador de errores: hay que atrapar y llamar a next(err)', ['Express lo captura solo y responde 500', 'Node reinicia el servidor', 'El error se ignora y la respuesta sale bien'], 'Express 4 no conoce las promesas rechazadas.', 'En Express 4 hay que envolver cada ruta (o usar una función auxiliar) para que el catch llame a next(err). Si no, la petición queda colgada.');
  D('pcn-08', 2, 'app.js y servidor.js', '¿Por qué conviene separar crearApp() de app.listen()?', 'Para poder probar la app sin abrir un puerto y reutilizarla en las pruebas', ['Porque Express lo exige', 'Para que el servidor use menos memoria', 'No hay ninguna razón'], 'Una función que arma la app es más fácil de probar.', 'Si la app se crea en una función, las pruebas la usan con repositorios falsos o en memoria sin ocupar el puerto 3000.');

  C('predecir', 'pcn-09', 2, 'Promise.all conserva el orden', { prompt: '¿Qué muestra este código?', lines: ['const esperar = (ms, x) => new Promise((resolve) => setTimeout(() => resolve(x), ms));', 'async function main() {', '  const [a, b] = await Promise.all([esperar(30, "A"), esperar(10, "B")]);', '  console.log(a + b);', '}', 'main();'], ok: 'AB', bad: ['BA', 'A', 'undefined'], hint: 'El resultado respeta el orden del arreglo, no el de llegada.', explain: 'Promise.all devuelve los resultados en el mismo orden en que pusiste las promesas, aunque B termine antes.' });
  C('predecir', 'pcn-10', 3, 'Venta de más', { prompt: '¿Qué muestra este código? (queda 1 en stock y se piden 2 ventas a la vez)', lines: [PAUSA, 'let stock = 1;', 'const vendidos = [];', 'async function vender(cliente) {', '  if (stock > 0) {', '    await pausa();', '    stock--;', '    vendidos.push(cliente);', '  }', '}', 'Promise.all([vender("ana"), vender("luis")]).then(() => console.log(vendidos.length, stock));'], ok: '2 -1', bad: ['1 0', '2 0', '1 -1'], hint: 'Los dos revisan el stock antes de que alguno lo descuente.', explain: 'Ambas ventas ven stock = 1 antes del await. Después las dos restan: se vendieron 2 con 1 en stock y queda -1. Es la condición de carrera.' });
  C('predecir', 'pcn-11', 3, 'Una venta por vez', { prompt: '¿Qué muestra este código? (ahora las ventas esperan una a la otra)', lines: [PAUSA, 'let stock = 1;', 'const vendidos = [];', 'async function vender(cliente) {', '  if (stock > 0) {', '    await pausa();', '    stock--;', '    vendidos.push(cliente);', '  }', '}', 'async function main() {', '  for (const c of ["ana", "luis"]) await vender(c);', '  console.log(vendidos.length, stock);', '}', 'main();'], ok: '1 0', bad: ['2 -1', '2 0', '0 1'], hint: 'La segunda venta empieza cuando la primera ya terminó.', explain: 'Con await dentro del for, la venta de Luis arranca recién cuando terminó la de Ana, así que ve stock = 0 y no vende. Es la idea del candado: ejecutar de a una.' });
  C('bug', 'pcn-12', 2, 'Cazar el error: falta el await', { prompt: 'Debería mostrar 7 pero muestra undefined. Tocá la línea con el error y elegí el arreglo.', lines: [PAUSA, 'async function buscar(id) { await pausa(); return { id: id }; }', 'async function main() {', '  const libro = buscar(7);', '  console.log(libro.id);', '}', 'main();'], bugLine: 3, ok: '  const libro = await buscar(7);', bad: ['  const libro = buscar(7).id;', '  const libro = buscar(7).then;'], hint: 'buscar devuelve una promesa, no el libro.', explain: 'Sin await, libro es una promesa y libro.id no existe. Con await se espera el resultado y se obtiene el objeto.' });
  C('bug', 'pcn-13', 2, 'Cazar el error: id como texto', { prompt: 'El préstamo existe pero el programa dice que no. Tocá la línea con el error y elegí el arreglo.', lines: ['const prestamos = [{ id: 1, estado: "ACTIVO" }];', 'const id = "1"; // llega de req.params.id, siempre es texto', 'const p = prestamos.find((x) => x.id === id);', 'console.log(p ? p.estado : "no existe");'], bugLine: 2, ok: 'const p = prestamos.find((x) => x.id === Number(id));', bad: ['const p = prestamos.find((x) => x.id === String(id));', 'const p = prestamos.find((x) => x.id > id);'], hint: 'Un número y un texto nunca son === iguales.', explain: 'Los parámetros de la URL llegan como texto. Hay que convertir con Number(id) antes de compararlo con el id numérico.' });
  C('hueco', 'pcn-14', 3, 'Días entre dos fechas', { prompt: 'Completá para calcular cuántos días hay entre dos fechas (las fechas se restan en milisegundos).', lines: ['function dias(desde, hasta) {', '  return Math.round((Date.parse(hasta) - Date.parse(desde)) / ___);', '}', 'console.log(dias("2030-01-01", "2030-01-15"));'], ok: '86400000', bad: ['1000', '3600000', '60000'], hint: 'Un día tiene 24 * 60 * 60 * 1000 milisegundos.', explain: 'Un día son 86.400.000 milisegundos. Es el número que usa el verificador para comprobar que el vencimiento es a 14 o 30 días.' });
  C('predecir', 'pcn-15', 3, 'Premio cada 5 devoluciones', { prompt: '¿Qué muestra este código?', lines: ['const devueltos = 5;', 'const premiosUsados = 0;', 'console.log(Math.floor(devueltos / 5) > premiosUsados);'], ok: 'true', bad: ['false', '1', '0'], hint: 'Con 5 devoluciones ganó 1 premio y no usó ninguno.', explain: '5 / 5 = 1 premio ganado, y todavía no usó ninguno: 1 > 0 es verdadero, así que el siguiente préstamo dura 30 días.' });
  C('predecir', 'pcn-16', 3, 'Premio ya usado', { prompt: '¿Qué muestra este código?', lines: ['const devueltos = 5;', 'const premiosUsados = 1;', 'console.log(Math.floor(devueltos / 5) > premiosUsados);'], ok: 'false', bad: ['true', '1', '0'], hint: 'Ganó 1 premio y ya usó 1.', explain: '1 premio ganado y 1 usado: 1 > 1 es falso. El siguiente préstamo vuelve a durar 14 días.' });
  C('predecir', 'pcn-17', 2, 'Sumar días a una fecha', { prompt: '¿Qué muestra este código?', lines: ['const d = new Date("2030-01-01T10:00:00Z");', 'd.setUTCDate(d.getUTCDate() + 14);', 'console.log(d.toISOString().slice(0, 10));'], ok: '2030-01-15', bad: ['2030-01-14', '2030-01-16', '2030-02-01'], hint: 'El 1 más 14 días es el 15.', explain: 'setUTCDate admite sumar días; toISOString().slice(0, 10) deja solo AAAA-MM-DD, el formato del vencimiento.' });
  C('predecir', 'pcn-18', 2, 'Contar préstamos activos', { prompt: '¿Qué muestra este código? (el máximo de préstamos activos es 3)', lines: ['const prestamos = [{ estado: "ACTIVO" }, { estado: "DEVUELTO" }, { estado: "ACTIVO" }];', 'const activos = prestamos.filter((p) => p.estado === "ACTIVO");', 'console.log(activos.length, activos.length >= 3);'], ok: '2 false', bad: ['3 true', '2 true', '3 false'], hint: 'Los devueltos no cuentan.', explain: 'Solo dos préstamos están ACTIVOS, así que todavía puede pedir otro libro.' });

  X.push({ id: 'pcn-19', sub: s, type: 'escribir', level: 3, t: 'Escribir en JavaScript: tienePremio',
    prompt: 'Escribí tienePremio(devueltos, premiosUsados): devuelve true si el socio ganó más premios (uno por cada 5 devoluciones) que los que ya usó.',
    fnName: 'tienePremio', starter: 'function tienePremio(devueltos, premiosUsados) {\n  // tu código acá\n}',
    tests: [[[5, 0], true], [[5, 1], false], [[11, 1], true], [[4, 0], false]],
    hints: ['Cada 5 devoluciones da un premio: Math.floor(devueltos / 5).', 'return Math.floor(devueltos / 5) > premiosUsados;'],
    solution: 'function tienePremio(devueltos, premiosUsados) {\n  return Math.floor(devueltos / 5) > premiosUsados;\n}' });
  X.push({ id: 'pcn-20', sub: s, type: 'escribir', level: 3, t: 'Escribir en JavaScript: vencimiento',
    prompt: 'Escribí vencimiento(fecha, dias): recibe una fecha "AAAA-MM-DD" y una cantidad de días y devuelve la fecha resultante con el mismo formato. Ej.: vencimiento("2030-01-01", 14) → "2030-01-15".',
    fnName: 'vencimiento', starter: 'function vencimiento(fecha, dias) {\n  // tu código acá\n}',
    tests: [[['2030-01-01', 14], '2030-01-15'], [['2030-01-20', 14], '2030-02-03'], [['2030-12-25', 30], '2031-01-24']],
    hints: ['Creá un Date, sumale los días con setUTCDate y convertilo con toISOString.', 'const d = new Date(fecha); d.setUTCDate(d.getUTCDate() + dias); return d.toISOString().slice(0, 10);'],
    solution: 'function vencimiento(fecha, dias) {\n  const d = new Date(fecha);\n  d.setUTCDate(d.getUTCDate() + dias);\n  return d.toISOString().slice(0, 10);\n}' });

  X.push({ id: 'pcn-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: los errores no llegan al manejador', jctx: 'none',
    prompt: 'La API responde con una página HTML de error en vez de {"error": "..."} con el código 409. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/errores.js', lines: ['class ErrorHttp extends Error {', '  constructor(estado, mensaje) { super(mensaje); this.estado = estado; }', '}', 'module.exports = { ErrorHttp };'] },
      { path: 'src/app.js', lines: ['const express = require("express");', 'const { ErrorHttp } = require("./errores");', 'function crearApp(servicio) {', '  const app = express();', '  app.use(express.json());', '  // ... rutas ...', '  app.use((err, req, res) => {', '    if (err instanceof ErrorHttp) return res.status(err.estado).json({ error: err.message });', '    res.status(500).json({ error: "Error interno" });', '  });', '  return app;', '}'] },
      { path: 'package.json', lines: ['{', '  "name": "biblioteca-api",', '  "dependencies": { "express": "^4.21.0" }', '}'] }
    ],
    bug: { file: 'src/app.js', line: 6 },
    options: ['  app.use((err, req, res, next) => {', '  app.use((req, res) => {', '  app.get("*", (err, req, res) => {'], answer: 0,
    hints: ['Express reconoce un manejador de errores por la cantidad de parámetros.', 'Un manejador de errores recibe cuatro parámetros.'],
    explain: 'Express identifica un middleware de errores porque tiene exactamente 4 parámetros (err, req, res, next). Con solo 3 lo trata como un middleware común y nunca lo usa para los errores.' });
  X.push({ id: 'pcn-22', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: req.body llega vacío', jctx: 'none',
    prompt: 'Todos los POST responden 400 porque req.body es undefined. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/app.js', lines: ['const express = require("express");', 'function crearApp(servicio) {', '  const app = express();', '  app.post("/api/socios", async (req, res) => {', '    res.status(201).json(await servicio.crearSocio(req.body));', '  });', '  return app;', '}', 'module.exports = { crearApp };'] },
      { path: 'src/servidor.js', lines: ['const { crearApp } = require("./app");', 'crearApp(servicio).listen(3000);'] },
      { path: 'test/servicio.test.js', lines: ['const test = require("node:test");', 'test("ejemplo", () => {});'] }
    ],
    bug: { file: 'src/app.js', line: 2 },
    options: ['  const app = express();\n  app.use(express.json());', '  const app = express.json();', '  const app = express(express.json);'], answer: 0,
    hints: ['Express no interpreta el cuerpo JSON por sí solo.', 'Falta un middleware que convierta el cuerpo en un objeto.'],
    explain: 'Sin app.use(express.json()), Express no convierte el cuerpo del pedido en un objeto y req.body queda en undefined. Ese middleware tiene que registrarse antes de las rutas.' });
  T('pcn-23', 2, 'node --test', '¿Cómo se prueba el servicio sin instalar librerías?', 'Con el ejecutor de pruebas que trae Node: un archivo test/algo.test.js que importa node:test y node:assert y se ejecuta con node --test. Como el servicio recibe el repositorio por parámetro, se prueba con un repositorio en memoria.');

  Array.prototype.push.apply(M.ejercicios, X);
})();
