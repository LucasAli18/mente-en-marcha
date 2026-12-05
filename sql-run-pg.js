// Ejecuta un ejercicio SQL en PostgreSQL (PGlite). Cada ejecución vive en un esquema propio
// que se borra al terminar, así las modificaciones (INSERT, DROP, BEGIN...) nunca se acumulan.
export function createPgRunner(db) {
  let n = 0;
  async function quiet(sql) { try { await db.exec(sql); } catch (e) { /* limpieza: se ignora */ } }
  // Una sola conexión: las ejecuciones se procesan de a una, en fila.
  let chain = Promise.resolve();
  async function runOne(seed, sql, verify) {
    const schema = 'run_' + (++n);
    await quiet('ROLLBACK');
    await db.exec(`DROP SCHEMA IF EXISTS ${schema} CASCADE; CREATE SCHEMA ${schema}; SET search_path TO ${schema}, public; SET TIME ZONE 'UTC';`);
    let out;
    try {
      await db.exec(seed);
      let res = await db.exec(sql, { rowMode: 'array' });
      if (verify) res = await db.exec(verify, { rowMode: 'array' });
      let last = null;
      for (const r of res) if (r.fields && r.fields.length) last = r;
      out = last ? { columns: last.fields.map((f) => f.name), rows: last.rows.slice(0, 1000) } : { columns: [], rows: [] };
    } catch (e) {
      out = { error: String((e && e.message) || e) };
    } finally {
      await quiet('ROLLBACK');
      await quiet(`SET search_path TO public; DROP SCHEMA IF EXISTS ${schema} CASCADE;`);
    }
    return out;
  }
  return function run(seed, sql, verify) {
    const p = chain.then(() => runOne(seed, sql, verify));
    chain = p.catch(() => {});
    return p;
  };
}
