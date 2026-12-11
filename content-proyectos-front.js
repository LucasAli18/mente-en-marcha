/* Mente en Marcha — Proyecto de entrega "Front del Cine Club" (React + Vite).
   Los ejercicios son de lectura y razonamiento (React no corre dentro de la app); la solución de referencia se probó con Vitest y contra la API real. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'intermedio'; })[0].subs.push(
    { id: 'pe-front', nombre: 'Proyecto: Front con React (Cine Club)', icono: '🖥️', intro: 'La pantalla que consume la API del cine: lista, reservas, errores y pruebas con una API simulada.' }
  );

  var X = [];
  var s = 'pe-front';
  function T(id, level, t, q, a) { X.push({ id: id, sub: s, type: 'tarjeta', level: level, t: t, q: q, a: a }); }
  function D(id, level, t, prompt, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'decidir', level: level, t: t, prompt: prompt, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function P(id, level, t, prompt, lines, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'predecir', level: level, t: t, prompt: prompt, lines: lines, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function H(id, level, t, prompt, lines, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'hueco', level: level, t: t, prompt: prompt, lines: lines, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function B(id, level, t, prompt, lines, bugLine, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'bug', level: level, t: t, prompt: prompt, lines: lines, bugLine: bugLine, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  var BUGP = 'Tocá la línea con el error y elegí el arreglo.';

  T('pcf-01', 1, 'Front y back', '¿Cómo se comunica el front de React con la API del cine?', 'Con fetch: pide datos a rutas como /api/funciones y recibe JSON. El front no guarda los datos importantes (cupos, reservas): los pide a la API y muestra lo que responde.');
  T('pcf-02', 2, 'Qué prueba el verificador del front', '¿Qué hace el verificador del front y por qué no necesita el back-end?', 'Renderiza tu App en un navegador simulado (jsdom) y reemplaza fetch por una API falsa que responde datos conocidos. Después simula lo que haría una persona (escribir el DNI, hacer clic) y comprueba lo que aparece en pantalla.');
  D('pcf-03', 2, 'Dónde va fetch', '¿Dónde conviene escribir las llamadas a fetch?', 'En un módulo aparte (api.js) que los componentes importan', ['Repetidas dentro de cada componente', 'Dentro del JSX', 'En el archivo index.html'], 'Un solo lugar para cambiar rutas y manejar errores.', 'Centralizar las llamadas evita repetir código, permite manejar los errores igual en todos lados y facilita cambiar la dirección de la API.');
  D('pcf-04', 2, 'Los tres estados', 'Mientras la lista de funciones carga, o si falla, ¿qué debe ver la persona?', 'Un mensaje de "Cargando..." y, si falla, un mensaje de error claro', ['Una pantalla en blanco', 'La lista vacía sin explicación', 'Nada: la consola ya muestra el error'], 'Toda pantalla con datos remotos tiene tres estados: cargando, error y datos.', 'Sin un estado de carga o de error, la persona no sabe si la página se rompió o si está esperando.');
  D('pcf-05', 2, 'Proxy o CORS', 'En desarrollo, tu front (puerto 5173) llama a la API (puerto 8080). ¿Cuál es la forma más simple de evitar el bloqueo del navegador?', 'Configurar el proxy de Vite para que /api se reenvíe al back-end', ['Desactivar la seguridad del navegador', 'Copiar los datos a mano al front', 'Cambiar el puerto del front a 8080'], 'Que el navegador crea que todo viene del mismo origen.', 'Con el proxy de Vite el navegador llama a /api en su mismo origen y Vite reenvía el pedido al back-end, sin problemas de CORS.');
  P('pcf-06', 1, 'Función agotada', '¿Qué texto muestra la pantalla para esta función?', ['const f = { titulo: "Casablanca", disponibles: 0 };', 'const agotada = f.disponibles <= 0;', '// En el JSX:', '<p>{agotada ? "Agotada" : `${f.disponibles} disponibles`}</p>'], 'Agotada', ['0 disponibles', 'undefined', 'Casablanca'], 'Mirá qué valor tiene agotada.', 'disponibles es 0, así que agotada es verdadero y el operador ternario muestra "Agotada".');
  P('pcf-07', 1, 'Función con lugares', '¿Qué texto muestra la pantalla para esta función?', ['const f = { titulo: "Metrópolis", disponibles: 4 };', 'const agotada = f.disponibles <= 0;', '// En el JSX:', '<p>{agotada ? "Agotada" : `${f.disponibles} disponibles`}</p>'], '4 disponibles', ['Agotada', '4', 'disponibles'], 'agotada vale false.', 'Quedan 4 lugares, agotada es falso y se muestra el texto con la cantidad.');
  B('pcf-08', 2, 'Cazar el error: falta leer el JSON', BUGP + ' Las funciones no se muestran.', ['useEffect(() => {', '  fetch("/api/funciones")', '    .then((r) => setFunciones(r))', '}, []);'], 2, '    .then((r) => r.json()).then(setFunciones)', ['    .then((r) => setFunciones(r.body))', '    .then((r) => setFunciones(JSON.stringify(r)))'], 'fetch devuelve una respuesta, no los datos.', 'La respuesta de fetch tiene que convertirse con r.json() (que también es una promesa) antes de guardar los datos en el estado.');
  B('pcf-09', 2, 'Cazar el error: pedidos sin fin', BUGP + ' El navegador pide /api/funciones una y otra vez.', ['useEffect(() => {', '  cargar();', '});'], 2, '}, []);', ['}, [cargar]);', '}, [true]);'], 'Sin la lista de dependencias, el efecto corre en cada render.', 'Sin el arreglo de dependencias el efecto se ejecuta después de cada render; como cargar() cambia el estado, vuelve a renderizar y se repite sin fin. Con [] corre una sola vez al montar.');
  B('pcf-10', 2, 'Cazar el error: se reserva al abrir', BUGP + ' Al cargar la página ya se envían reservas.', ['<button type="button" onClick={onReservar(f.id)}>', '  Reservar', '</button>'], 0, '<button type="button" onClick={() => onReservar(f.id)}>', ['<button type="button" onClick={onReservar}>', '<button type="button" onClick={onReservar(f.id)()}>'], 'onClick necesita una función, no el resultado de llamarla.', 'onClick={onReservar(f.id)} ejecuta la función al renderizar. Hay que pasar una función flecha que la llame cuando se hace clic.');
  B('pcf-11', 2, 'Cazar el error: lista sin key', BUGP + ' React avisa de que cada elemento necesita una clave única.', ['{funciones.map((f) => (', '  <article>', '    <h3>{f.titulo}</h3>', '  </article>', '))}'], 1, '  <article key={f.id}>', ['  <article key="funcion">', '  <article id={f.titulo}>'], 'Cada elemento de una lista necesita una key distinta y estable.', 'La key permite a React identificar cada elemento entre renders. Se usa el id de la función, que es único; un valor repetido no sirve.');
  H('pcf-12', 2, 'El método de la reserva', 'Completá para enviar la reserva a la API.', ['fetch("/api/reservas", {', '  method: "___",', '  headers: { "Content-Type": "application/json" },', '  body: JSON.stringify({ clienteDni, funcionId })', '});'], 'POST', ['GET', 'PUT', 'DELETE'], 'Crear algo nuevo se hace con...', 'POST se usa para crear un recurso, en este caso una reserva.');
  H('pcf-13', 2, 'El tipo de contenido', 'Completá la cabecera para que la API entienda el cuerpo.', ['fetch("/api/reservas", {', '  method: "POST",', '  headers: { "Content-Type": "___" },', '  body: JSON.stringify({ clienteDni, funcionId })', '});'], 'application/json', ['text/html', 'image/png', 'application/xml'], 'El cuerpo que enviás es JSON.', 'Content-Type: application/json le dice al servidor que el cuerpo está en formato JSON. Sin esa cabecera, Spring o Express no lo interpretan.');
  D('pcf-14', 3, 'Mostrar el error de la API', 'La API responde 409 con {"error": "La función está agotada"}. ¿Qué mostrás?', 'El mensaje del campo error, en una alerta visible', ['"Algo salió mal" siempre', 'Nada, el botón simplemente no hace nada', 'El código 409 solo'], 'La API ya redacta un mensaje claro.', 'Mostrar el mensaje que devuelve la API le dice a la persona exactamente qué pasó y qué puede hacer.');
  D('pcf-15', 2, 'Doble clic', 'La persona hace doble clic en "Reservar". ¿Cómo evitás reservar dos veces?', 'Deshabilitar el botón mientras se espera la respuesta (estado enviando)', ['No hacer nada: la API se encarga', 'Quitar el botón de la pantalla', 'Mostrar una alerta del navegador'], 'El botón debe saber que hay un pedido en curso.', 'Con un estado enviando que desactiva el botón, el segundo clic se ignora. La API además debería rechazar la reserva repetida.');
  T('pcf-16', 2, 'role="alert" y role="status"', '¿Para qué sirven role="alert" y role="status" en los mensajes?', 'Hacen que los lectores de pantalla anuncien el mensaje cuando aparece (alert para errores, status para avisos). Además, las pruebas con Testing Library los encuentran por su rol, igual que lo haría una persona usuaria.');
  T('pcf-17', 3, 'Buscar como el usuario', '¿Por qué Testing Library recomienda buscar por rol, etiqueta o texto y no por clases o ids?', 'Porque prueba lo que ve la persona, no los detalles internos. Si cambiás un className o reorganizás los componentes, la prueba sigue funcionando; si desaparece un botón o un texto, falla.');
  D('pcf-18', 3, 'Qué se prueba en un front', '¿Qué conviene comprobar en las pruebas del front?', 'Lo que se ve y lo que pasa al interactuar: textos, botones, mensajes y los pedidos que se envían', ['El valor interno de cada useState', 'Cuántas veces se renderiza cada componente', 'El nombre de cada variable'], 'Probá comportamiento, no implementación.', 'Las pruebas de comportamiento no se rompen si refactorizás por dentro, y comprueban lo que de verdad importa.');
  D('pcf-19', 3, 'Estado compartido', 'Tanto "Reservar" como "Ver mis reservas" usan el DNI. ¿Dónde guardás el DNI?', 'En el estado del componente padre (App), compartido con los hijos', ['Duplicado en cada componente hijo', 'En una variable global de window', 'En el HTML con un id'], 'El estado vive en el ancestro común.', 'Cuando dos partes necesitan el mismo dato, se "levanta el estado" al componente padre y se pasa por props.');
  T('pcf-20', 3, 'Actualizar la lista después de reservar', '¿Por qué después de reservar se vuelve a pedir la lista de funciones?', 'Porque los lugares disponibles cambiaron en el servidor. El front no debe suponer el nuevo número: vuelve a preguntar y muestra lo que realmente quedó.');

  X.push({ id: 'pcf-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: el front no encuentra la API',
    prompt: 'En desarrollo, la lista de funciones nunca carga: los pedidos a /api/funciones devuelven 404 desde el puerto 5173. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'vite.config.js', lines: ['import { defineConfig } from "vite";', 'import react from "@vitejs/plugin-react";', '', 'export default defineConfig({', '  plugins: [react()]', '});'] },
      { path: 'src/api.js', lines: ['export const listarFunciones = () => fetch("/api/funciones").then((r) => r.json());'] },
      { path: 'package.json', lines: ['{', '  "name": "cine-front",', '  "scripts": { "dev": "vite" }', '}'] }
    ],
    bug: { file: 'vite.config.js', line: 4 },
    options: ['  plugins: [react()],\n  server: { proxy: { "/api": "http://localhost:8080" } }', '  plugins: [react()],\n  server: { port: 8080 }', '  plugins: [react(), "/api"]'], answer: 0,
    hints: ['El navegador pide /api al servidor de Vite, que no tiene esa ruta.', 'Vite puede reenviar ciertas rutas a otro servidor.'],
    explain: 'El front llama a /api/funciones en el puerto de Vite (5173), que no conoce esa ruta. El proxy le indica que reenvíe todo lo que empiece con /api al back-end en el puerto 8080.' });
  X.push({ id: 'pcf-22', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: la prueba no encuentra App',
    prompt: 'El verificador falla con "App is not a function" (o undefined). Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/App.jsx', lines: ['import { useState } from "react";', '', 'export function App() {', '  const [dni, setDni] = useState("");', '  return <main><h1>Cine Club Aurora</h1></main>;', '}'] },
      { path: 'src/main.jsx', lines: ['import { createRoot } from "react-dom/client";', 'import App from "./App.jsx";', '', 'createRoot(document.getElementById("root")).render(<App />);'] },
      { path: 'src/verificar-front.test.jsx', lines: ['import App from "./App.jsx";', '// ... pruebas ...'] }
    ],
    bug: { file: 'src/App.jsx', line: 2 },
    options: ['export default function App() {', 'export const App = () => {', 'function App() {'], answer: 0,
    hints: ['Las importaciones sin llaves esperan una exportación por defecto.', 'import App from ... necesita export default.'],
    explain: 'El verificador y main.jsx hacen import App from "./App.jsx", que busca la exportación por defecto. Con export function App (exportación con nombre) esa importación queda en undefined. Hay que declarar export default.' });
  X.push({ id: 'pcf-23', sub: s, type: 'ordenar', level: 2, t: 'Ordenar: el flujo de reservar',
    prompt: 'Ordená los pasos de la función que se ejecuta al hacer clic en "Reservar".',
    lines: ['if (!dni.trim()) { setError("Ingresá tu DNI"); return; }', 'setEnviando(true);', 'const r = await reservar(dni, funcionId);', 'setMensaje("Reserva confirmada");', 'await cargar();'],
    hints: ['Primero se valida, después se envía y al final se actualiza la pantalla.'],
    explain: 'Se valida antes de llamar a la API, se bloquea el botón, se envía la reserva, se avisa a la persona y se recarga la lista para mostrar los lugares reales.' });

  Array.prototype.push.apply(M.ejercicios, X);
})();
