// Worker (tipo módulo): PostgreSQL real (PGlite). Arranca una sola vez y se reutiliza.
import { PGlite } from './vendor/pglite/index.js';
import { createPgRunner } from './sql-run-pg.js';

const ready = (async () => {
  const db = new PGlite();
  await db.waitReady;
  return createPgRunner(db);
})();
ready.then(() => postMessage({ ready: true }), (err) => postMessage({ fatal: 'No pude cargar PostgreSQL: ' + (err && err.message) }));

onmessage = async (e) => {
  const d = e.data;
  let run;
  try { run = await ready; } catch (err) { postMessage({ id: d.id, fatal: 'No pude cargar PostgreSQL.' }); return; }
  let out;
  try { out = await run(d.seed, d.sql, d.verify); } catch (err) { out = { error: String((err && err.message) || err) }; }
  postMessage(Object.assign({ id: d.id }, out));
};
