// Ejecuta un ejercicio SQL en SQLite (sql.js): base nueva en memoria por cada ejecución.
function menteRunSqlite(SQL, seed, sql, verify) {
  var db = new SQL.Database();
  try {
    db.exec('PRAGMA foreign_keys = ON;');
    db.exec(seed);
    var res;
    try { res = db.exec(sql); } catch (e) { return { error: String((e && e.message) || e) }; }
    if (verify) { try { res = db.exec(verify); } catch (e2) { return { error: String((e2 && e2.message) || e2) }; } }
    var last = res.length ? res[res.length - 1] : null;
    if (!last) return { columns: [], rows: [] };
    return { columns: last.columns, rows: last.values.slice(0, 1000) };
  } finally { db.close(); }
}
