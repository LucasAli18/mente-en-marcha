// Worker clásico: SQLite (sql.js). Se queda cargado entre ejercicios.
importScripts('vendor/sqljs/sql-wasm.js', 'sql-run-sqlite.js');
const ready = initSqlJs({ locateFile: (f) => 'vendor/sqljs/' + f });
ready.then(() => postMessage({ ready: true }), () => postMessage({ fatal: 'No pude cargar SQLite.' }));
onmessage = async (e) => {
  const d = e.data;
  let SQL;
  try { SQL = await ready; } catch (err) { postMessage({ id: d.id, fatal: 'No pude cargar SQLite.' }); return; }
  let out;
  try { out = menteRunSqlite(SQL, d.seed, d.sql, d.verify); } catch (err) { out = { error: String((err && err.message) || err) }; }
  postMessage(Object.assign({ id: d.id }, out));
};
