// Comparación de resultados SQL (se usa en el navegador y en la prueba automática).
(function (root) {
  function normVal(v) {
    if (v === null || v === undefined) return '∅';
    if (typeof v === 'bigint') return v.toString();
    if (typeof v === 'number') return String(Math.round(v * 1e6) / 1e6);
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (v instanceof Date) { var iso = v.toISOString(); return iso.slice(11) === '00:00:00.000Z' ? iso.slice(0, 10) : iso; }
    if (typeof v === 'string' && /^\d{4}-\d\d-\d\dT00:00:00(\.000)?Z$/.test(v)) return v.slice(0, 10);
    if (typeof v === 'string') return /^-?\d+(\.\d+)?$/.test(v) ? String(Math.round(Number(v) * 1e6) / 1e6) : v;
    if (typeof v === 'object') return JSON.stringify(v);
    return String(v);
  }
  function keys(res) { return res.rows.map(function (r) { return r.map(normVal).join('\u0001'); }); }
  function fmtResult(res) {
    if (!res || !res.rows || !res.rows.length) return '(sin filas)';
    return res.rows.map(function (r) { return r.map(normVal).join(', '); }).join(' / ');
  }
  // user y sol: { columns, rows } | { error }
  function compare(user, sol, ordered) {
    if (user.error) return { ok: false, msg: 'Error de SQL: ' + user.error };
    if (!user.columns || !user.columns.length) return { ok: false, msg: 'Tu consulta no devolvió resultados. ¿Falta el SELECT?' };
    if (user.columns.length !== sol.columns.length) return { ok: false, msg: 'Se esperaban ' + sol.columns.length + ' columna(s) y tu consulta devolvió ' + user.columns.length + '.' };
    if (user.rows.length !== sol.rows.length) return { ok: false, msg: 'Se esperaban ' + sol.rows.length + ' fila(s) y tu consulta devolvió ' + user.rows.length + '.' };
    var a = keys(user), b = keys(sol);
    if (ordered) {
      if (a.every(function (k, i) { return k === b[i]; })) return { ok: true };
      var sa = a.slice().sort(), sb = b.slice().sort();
      if (sa.every(function (k, i) { return k === sb[i]; })) return { ok: false, msg: 'Las filas son las correctas, pero el orden no coincide con el pedido.' };
      return { ok: false, msg: 'Las filas no coinciden con lo esperado. Revisá las condiciones y los valores.' };
    }
    var x = a.slice().sort(), y = b.slice().sort();
    if (x.every(function (k, i) { return k === y[i]; })) return { ok: true };
    return { ok: false, msg: 'Las filas no coinciden con lo esperado. Revisá las condiciones y los valores.' };
  }
  root.SQLCMP = { compare: compare, fmtResult: fmtResult, normVal: normVal };
})(typeof window !== 'undefined' ? window : globalThis);
