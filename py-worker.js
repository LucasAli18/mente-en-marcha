// Worker (tipo módulo) que ejecuta Python con Pyodide. Se queda cargado entre ejercicios.
import { loadPyodide } from './vendor/pyodide/pyodide.mjs';

const ready = loadPyodide({ indexURL: new URL('./vendor/pyodide/', import.meta.url).href });
ready.then(() => postMessage({ ready: true }), (err) => postMessage({ fatal: 'No pude cargar Python: ' + (err && err.message) }));

function lastLine(err) {
  const lines = String((err && err.message) || err).trim().split('\n').filter(Boolean);
  return lines[lines.length - 1] || 'Error desconocido';
}

onmessage = async (e) => {
  const d = e.data;
  let py;
  try { py = await ready; } catch (err) { postMessage({ id: d.id, fatal: 'No pude cargar Python.' }); return; }
  let ns, fn;
  try {
    ns = py.globals.get('dict')();
    py.runPython(d.code, { globals: ns });
    fn = ns.get(d.fnName);
  } catch (err) { postMessage({ id: d.id, fatal: lastLine(err) }); return; }
  if (!fn) { postMessage({ id: d.id, fatal: 'No encontré la función ' + d.fnName + '. Revisá que el nombre esté escrito igual.' }); return; }
  const results = d.tests.map((t) => {
    const r = {};
    try {
      const got = fn(...t[0].map((a) => py.toPy(a)));
      const js = got && typeof got.toJs === 'function' ? got.toJs({ dict_converter: Object.fromEntries }) : got;
      r.got = js === undefined ? 'None' : JSON.stringify(js);
      r.pass = JSON.stringify(js) === JSON.stringify(t[1]);
    } catch (err) { r.pass = false; r.err = lastLine(err); }
    return r;
  });
  postMessage({ id: d.id, results });
};
