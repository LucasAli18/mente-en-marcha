/* Mente en Marcha — Proyecto de entrega "Notas de la escuela" (Python: pandas y matplotlib).
   Los ejercicios con código se verifican ejecutando Python real en las pruebas del proyecto. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'intermedio'; })[0].subs.push(
    { id: 'pe-notas', nombre: 'Proyecto: notas de la escuela (Python)', icono: '🏫', intro: 'Dos tablas que hay que limpiar y unir: promedios, aprobados por curso y gráficos con pandas y matplotlib.' }
  );

  var X = [];
  var s = 'pe-notas';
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
  var IMP = 'import pandas as pd';
  var PLT = 'import matplotlib.pyplot as plt';
  var AL = 'alumnos = pd.DataFrame({"id": [1, 2, 3], "nombre": ["Ana", "Luis", "Marta"], "curso": ["1A", "1B", "1A"]})';
  var NO = 'notas = pd.DataFrame({"alumno_id": [1, 1, 2, 3, 9], "nota": [8, 6, 4, 10, 7]})';

  T('pno-01', 1, 'El proyecto', '¿Qué pide el proyecto de notas de la escuela?', 'Leer dos archivos (alumnos y notas), limpiar las notas, unir las tablas, calcular el promedio de cada alumno, el porcentaje de aprobados por curso, la mejor materia de cada curso y la evolución mensual, hacer tres gráficos y escribir un informe para la dirección.');
  T('pno-02', 1, 'Por qué dos tablas', '¿Por qué los alumnos y las notas están en archivos separados?', 'Para no repetir los datos del alumno (nombre y curso) en cada nota: la tabla de notas guarda solo el id del alumno. Para mostrar el nombre hay que unir las tablas con merge, como un JOIN de SQL.');
  P('pno-03', 2, 'merge inner', '¿Qué muestra este código? (cuántas filas tiene el resultado)', [IMP, AL, NO, 'm = pd.merge(notas, alumnos, left_on="alumno_id", right_on="id")', 'print(m.shape[0])'], '4', ['5', '3', '8'], 'El inner solo deja las filas con pareja. ¿Qué nota no tiene alumno?', 'La nota del alumno 9 no tiene pareja en la tabla de alumnos, así que el inner la descarta: quedan 4 filas.');
  P('pno-04', 2, 'Notas huérfanas', '¿Qué muestra este código? (cuántas notas son de alumnos que no existen)', [IMP, AL, NO, 'm = pd.merge(notas, alumnos, left_on="alumno_id", right_on="id", how="left")', 'print(m["nombre"].isna().sum())'], '1', ['0', '4', '5'], 'El left conserva todas las notas.', 'Con left se conservan las 5 notas; la del alumno 9 queda con el nombre vacío. Contar esos vacíos permite detectar las notas huérfanas.');
  P('pno-05', 2, 'Filtrar con isin', '¿Qué muestra este código?', [IMP, AL, NO, 'validas = notas[notas["alumno_id"].isin(alumnos["id"])]', 'print(validas.shape[0])'], '4', ['5', '3', '1'], 'isin pregunta si el valor está en la otra columna.', 'isin deja solo las notas cuyo alumno_id existe en alumnos: 4 de las 5.');
  P('pno-06', 2, 'Notas en rango', '¿Qué muestra este código? (between incluye los dos extremos)', [IMP, 'print(pd.Series([0, 5, 11, 10]).between(1, 10).tolist())'], '[False, True, False, True]', ['[True, True, True, True]', '[False, True, False, False]', '[0, 5, 11, 10]'], 'Los extremos 1 y 10 también valen.', 'El 0 y el 11 quedan fuera del rango 1 a 10; el 5 y el 10 entran (between incluye los extremos).');
  P('pno-07', 2, 'Promedio por alumno', '¿Qué muestra este código?', [IMP, NO, 'print(notas.groupby("alumno_id")["nota"].mean().to_dict())'], '{1: 7.0, 2: 4.0, 3: 10.0, 9: 7.0}', ['{1: 14, 2: 4, 3: 10, 9: 7}', '{1: 7.0, 2: 4.0, 3: 10.0}', '6.0'], 'El alumno 1 tiene dos notas: 8 y 6.', 'groupby agrupa por alumno y mean calcula el promedio de cada grupo: el alumno 1 promedia (8 + 6) / 2 = 7.');
  P('pno-08', 3, 'Porcentaje de aprobados', '¿Qué muestra este código? (el promedio de una serie de True y False es la proporción de True)', [IMP, 'aprobo = pd.Series([True, False, True, True])', 'print(aprobo.mean() * 100)'], '75.0', ['3', '0.75', '25.0'], 'True vale 1 y False vale 0.', 'La media de [1, 0, 1, 1] es 0.75; multiplicada por 100 da 75.0 %.');
  P('pno-09', 3, 'Aprobados por curso', '¿Qué muestra este código?', [IMP, 'p = pd.DataFrame({"curso": ["1A", "1A", "1B"], "promedio": [7.0, 5.0, 8.0]})', 'print((p["promedio"] >= 6).groupby(p["curso"]).mean().to_dict())'], "{'1A': 0.5, '1B': 1.0}", ["{'1A': 1, '1B': 1}", "{'1A': 2, '1B': 1}", "{'1A': 0.5, '1B': 0.5}"], 'En 1A aprobó uno de dos.', 'En 1A solo uno de los dos alumnos llega a 6 (0.5). En 1B el único alumno aprobó (1.0).');
  P('pno-10', 3, 'Mejor materia', '¿Qué muestra este código? (idxmax devuelve el nombre del grupo con el valor más alto)', [IMP, 'df = pd.DataFrame({"materia": ["Lengua", "Lengua", "Mate", "Mate"], "nota": [6, 8, 9, 7]})', 'print(df.groupby("materia")["nota"].mean().idxmax())'], 'Mate', ['Lengua', '8.0', '9'], 'Calculá el promedio de cada materia.', 'Lengua promedia 7.0 y Mate promedia 8.0: gana Mate.');
  P('pno-11', 2, 'Mes como texto', '¿Qué muestra este código?', [IMP, 'f = pd.to_datetime(["2024-03-05", "2024-04-01"])', 'print(f.strftime("%Y-%m").tolist())'], "['2024-03', '2024-04']", ["['03', '04']", "['2024-03-05', '2024-04-01']", '[3, 4]'], '%Y es el año y %m el mes con dos dígitos.', 'strftime("%Y-%m") da el año y el mes: es la clave para agrupar la evolución por mes.');
  P('pno-12', 3, 'Histograma con intervalos', '¿Qué muestra este código? (cantidad de barras del histograma)', [PLT, 'fig, ax = plt.subplots()', 'ax.hist([6, 7, 7, 8, 9], bins=4)', 'print(len(ax.patches))'], '4', ['5', '1', '2'], 'bins define cuántos intervalos hay.', 'Con bins=4 el histograma tiene 4 intervalos, y cada uno es una barra.');
  B('pno-13', 2, 'Cazar el error: nota con texto', BUGP + ' Falla con ValueError.', [IMP, 'df = pd.DataFrame({"nota": ["8", "s/n", "6"]})', 'df["nota"] = df["nota"].astype(float)', 'print(df["nota"].mean())'], 2, 'df["nota"] = pd.to_numeric(df["nota"], errors="coerce")', ['df["nota"] = df["nota"].astype(int)', 'df["nota"] = df["nota"].str.upper()'], 'Hay una nota que no es un número.', 'astype falla ante "s/n". to_numeric con errors="coerce" convierte lo que no se puede en vacío (NaN) y la media ignora los vacíos.');
  B('pno-14', 2, 'Cazar el error: and en vez de &', BUGP + ' Falla con ValueError.', [IMP, 'df = pd.DataFrame({"nota": [0, 5, 11, 9]})', 'validas = df[(df["nota"] >= 1) and (df["nota"] <= 10)]', 'print(len(validas))'], 2, 'validas = df[(df["nota"] >= 1) & (df["nota"] <= 10)]', ['validas = df[(df["nota"] >= 1) or (df["nota"] <= 10)]', 'validas = df[df["nota"] >= 1 & df["nota"] <= 10]'], 'Con columnas enteras se usan operadores especiales.', 'and y or no sirven con columnas: se combinan con & y | y cada condición va entre paréntesis.');
  B('pno-15', 2, 'Cazar el error: columnas que no se llaman igual', BUGP + ' Falla con KeyError.', [IMP, AL, NO, 'm = pd.merge(alumnos, notas, on="id")', 'print(m.shape)'], 3, 'm = pd.merge(alumnos, notas, left_on="id", right_on="alumno_id")', ['m = pd.merge(alumnos, notas, on="alumno_id")', 'm = pd.merge(alumnos, notas)'], 'La tabla de notas no tiene una columna id.', 'En alumnos la clave se llama id y en notas alumno_id: con nombres distintos hay que indicar left_on y right_on.');
  B('pno-16', 2, 'Cazar el error: limpieza sin guardar', BUGP + ' Después de limpiar siguen las notas repetidas.', [IMP, 'notas = pd.DataFrame({"alumno_id": [1, 1, 2], "nota": [8, 8, 5]})', 'notas.drop_duplicates()', 'print(len(notas))'], 2, 'notas = notas.drop_duplicates()', ['notas.drop_duplicates().copy()', 'notas = notas.drop_duplicates'], 'drop_duplicates devuelve una tabla nueva.', 'Hay que guardar el resultado. Sin la asignación, notas sigue igual y len vale 3.');
  H('pno-17', 3, 'Elegir el tipo de unión', 'Queremos ver todos los alumnos, aunque no tengan notas. Completá (la tabla de alumnos va a la derecha).', [IMP, 'alumnos = pd.DataFrame({"id": [1, 2, 3, 4], "nombre": ["Ana", "Luis", "Marta", "Pedro"]})', NO, 'm = pd.merge(notas, alumnos, left_on="alumno_id", right_on="id", how="___")', 'print(m["nombre"].nunique())'], 'right', ['inner', 'left', 'cross'], 'Se conserva la tabla de la derecha completa.', 'how="right" conserva todos los alumnos (4 nombres distintos, Pedro incluido) y solo las notas que tienen pareja. inner dejaría solo 3 nombres y left también.');
  D('pno-18', 2, 'Notas de 0 u 11', 'Aparecen notas de 0 y de 11 en una escala de 1 a 10. ¿Qué hacés?', 'Descartarlas o marcarlas, contar cuántas son y anotarlo en el informe', ['Dejarlas: son datos', 'Cambiarlas a 10 sin avisar', 'Borrar todo el archivo'], 'No se inventan datos; se explica qué se hizo.', 'Una nota fuera de la escala es un error de carga. Se excluye (o se corrige con una fuente confiable) y se documenta cuántas fueron.');
  D('pno-19', 3, 'Promedio de promedios', 'Querés el promedio general de un curso. Un alumno tiene 2 notas y otro tiene 20. ¿Qué conviene?', 'Aclarar qué calculás: el promedio de todas las notas o el promedio de los promedios de cada alumno', ['Mezclar los dos sin avisar', 'Usar solo el alumno con más notas', 'No calcularlo'], 'Los dos números pueden ser distintos.', 'El promedio de promedios da el mismo peso a cada alumno; el de todas las notas da más peso a quien tiene más. Hay que elegir y decir cuál se usó.');
  D('pno-20', 2, 'Qué gráfico para cada pregunta', '¿Qué gráficos elegís para: cómo se distribuyen los promedios, el % de aprobados por curso y cómo evoluciona el promedio mes a mes?', 'Histograma, barras y líneas', ['Tortas para los tres', 'Barras para los tres', 'Líneas para los tres'], 'Distribución, comparación y evolución piden gráficos distintos.', 'Un histograma muestra cómo se reparten los valores, las barras comparan categorías (cursos) y las líneas muestran la evolución en el tiempo.');

  X.push({ id: 'pno-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: las notas repetidas siguen',
    prompt: 'Después de limpiar, el programa sigue contando las notas repetidas. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'analisis.py', lines: ['import pandas as pd', '', 'def limpiar_notas(notas, alumnos):', '    notas = notas.copy()', '    notas.drop_duplicates()', '    notas["nota"] = pd.to_numeric(notas["nota"], errors="coerce")', '    notas = notas.dropna(subset=["nota"])', '    return notas[notas["alumno_id"].isin(alumnos["id"])]'] },
      { path: 'main.py', lines: ['from analisis import limpiar_notas', 'import pandas as pd', '', 'alumnos = pd.read_csv("datos/alumnos.csv")', 'notas = pd.read_csv("datos/notas.csv")', 'print(len(limpiar_notas(notas, alumnos)))'] },
      { path: 'datos/notas.csv', lines: ['alumno_id,materia,nota,fecha', '1,Lengua,8,2024-03-01', '1,Lengua,8,2024-03-01'] }
    ],
    bug: { file: 'analisis.py', line: 4 },
    options: ['    notas = notas.drop_duplicates()', '    notas.drop_duplicates(inplace=False)', '    notas.drop_duplicates'], answer: 0,
    hints: ['drop_duplicates devuelve una tabla nueva.', 'Hay que guardar el resultado en una variable.'],
    explain: 'notas.drop_duplicates() calcula la tabla sin repetidas pero no la guarda: notas sigue igual. Hay que asignar el resultado, como en las líneas siguientes.' });
  T('pno-22', 3, 'Cómo defender el criterio', '¿Cómo justificás haber descartado una nota de 11?', 'Explicás que la escala va de 1 a 10, que 11 es un error de carga evidente, cuántas notas descartaste y que el efecto sobre los promedios fue pequeño (podés mostrarlo calculando con y sin ellas).');

  Array.prototype.push.apply(M.ejercicios, X);
})();
