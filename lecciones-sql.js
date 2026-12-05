/* Mente en Marcha — Teoría de las rutas SQL y PostgreSQL. */
(function () {
  var L = window.MENTE.lecciones;
  L['sql-select'] = {
    resumen: 'SELECT es la pregunta que le hacés a una tabla: "mostrame estas columnas".',
    secciones: [
      { t: 'Qué es una base de datos relacional', p: 'Los datos viven en tablas: filas (cada registro) y columnas (cada dato). SQL es el idioma para pedirlos, cambiarlos y combinarlos. En esta ruta practicás sobre una tienda con clientes, productos, pedidos e items.' },
      { t: 'SELECT y FROM', p: 'SELECT dice qué columnas; FROM dice de qué tabla. SELECT * trae todas las columnas.', code: 'SELECT nombre, ciudad\nFROM clientes;' },
      { t: 'Ordenar y cortar', p: 'ORDER BY ordena (ASC de menor a mayor, DESC al revés). LIMIT se queda con las primeras filas. DISTINCT elimina repetidos. El orden de escritura es fijo: SELECT, FROM, WHERE, ORDER BY, LIMIT.', code: 'SELECT nombre, precio\nFROM productos\nORDER BY precio DESC\nLIMIT 3;' }
    ],
    recordar: 'SELECT columnas FROM tabla ORDER BY columna LIMIT n; — y tené presente que el orden de escritura no cambia.'
  };
  L['sql-filtros'] = {
    resumen: 'WHERE deja pasar solo las filas que cumplen una condición.',
    secciones: [
      { t: 'Comparar y combinar', p: 'Comparás con =, <>, <, >, <=, >=. Combinás con AND (las dos), OR (alguna) y NOT. Los textos van entre comillas simples.', code: "SELECT nombre, precio\nFROM productos\nWHERE categoria = 'Tecnología' AND precio < 20000;" },
      { t: 'Atajos útiles', p: 'BETWEEN a AND b para rangos (incluye los extremos), IN (...) para una lista de valores y LIKE para patrones: % es "cualquier cosa" y _ es "un carácter".', code: "WHERE precio BETWEEN 1000 AND 10000\nWHERE ciudad IN ('Córdoba', 'Salta')\nWHERE nombre LIKE 'C%'" },
      { t: 'NULL: "no se sabe"', p: 'NULL no es cero ni texto vacío: significa dato desconocido. Nada es igual a NULL, ni siquiera otro NULL, así que se pregunta con IS NULL o IS NOT NULL.', code: 'SELECT nombre FROM clientes\nWHERE edad IS NULL;' }
    ],
    recordar: 'Para NULL: IS NULL, nunca = NULL. Y el WHERE se escribe después del FROM.'
  };
  L['sql-agrupar'] = {
    resumen: 'Las funciones de agregación resumen muchas filas en un valor; GROUP BY lo hace por grupos.',
    secciones: [
      { t: 'Funciones de agregación', p: 'COUNT cuenta, SUM suma, AVG promedia, MIN y MAX dan el menor y el mayor. COUNT(*) cuenta filas; COUNT(columna) ignora los NULL.', code: 'SELECT COUNT(*), AVG(precio)\nFROM productos;' },
      { t: 'GROUP BY', p: 'Arma un grupo por cada valor distinto y calcula el resumen de cada grupo. Toda columna del SELECT que no sea una agregación debe ir en el GROUP BY.', code: 'SELECT categoria, COUNT(*) AS cantidad\nFROM productos\nGROUP BY categoria;' },
      { t: 'WHERE vs HAVING', p: 'WHERE filtra filas antes de agrupar. HAVING filtra los grupos ya calculados, por eso es el único que puede usar COUNT, SUM, etc.', code: 'SELECT categoria, SUM(stock) AS total\nFROM productos\nGROUP BY categoria\nHAVING SUM(stock) > 45;' }
    ],
    recordar: 'WHERE antes de agrupar, HAVING después. Y COUNT(columna) no cuenta los NULL.'
  };
  L['sql-modificar'] = {
    resumen: 'INSERT agrega, UPDATE cambia y DELETE borra. Los dos últimos exigen cuidado.',
    secciones: [
      { t: 'INSERT', p: 'Agrega filas. Nombrá las columnas y poné los valores en el mismo orden.', code: "INSERT INTO clientes (id, nombre, ciudad, edad)\nVALUES (9, 'Elena', 'Salta', 27);" },
      { t: 'UPDATE y DELETE', p: 'UPDATE cambia valores de las filas que cumplan el WHERE; DELETE borra esas filas. Sin WHERE afectan a TODA la tabla.', code: "UPDATE productos SET stock = 50 WHERE id = 6;\nDELETE FROM productos WHERE stock = 0;" },
      { t: 'Un hábito que salva datos', p: 'Antes de un UPDATE o DELETE, probá la misma condición con un SELECT para ver qué filas tocaría. En trabajos reales, además, se hace dentro de una transacción para poder deshacer.' }
    ],
    recordar: 'UPDATE y DELETE: siempre WHERE, y probalo antes con SELECT.'
  };
  L['sql-joins'] = {
    resumen: 'JOIN combina filas de tablas distintas usando un dato en común.',
    secciones: [
      { t: 'Claves que conectan tablas', p: 'En vez de repetir datos, cada tabla guarda lo suyo y se conectan con claves: pedidos.cliente_id apunta a clientes.id. JOIN ... ON arma esa unión.', code: 'SELECT c.nombre, p.fecha\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id;' },
      { t: 'INNER JOIN y LEFT JOIN', p: 'JOIN (INNER) deja solo las filas con pareja en las dos tablas. LEFT JOIN conserva todas las de la izquierda y rellena con NULL cuando no hay pareja: sirve para encontrar clientes sin pedidos.', code: 'SELECT c.nombre\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE p.id IS NULL;' },
      { t: 'Varias tablas', p: 'Podés encadenar JOIN uno tras otro. Usá alias cortos (c, p, i) para que la consulta se lea bien, y calificá las columnas (c.nombre) para evitar ambigüedades.' }
    ],
    recordar: 'JOIN descarta lo que no tiene pareja; LEFT JOIN lo conserva. Con LEFT JOIN contá con COUNT(columna_de_la_derecha).'
  };
  L['sql-sub'] = {
    resumen: 'Una subconsulta es un SELECT dentro de otro. CASE y COALESCE ayudan a calcular valores y manejar NULL.',
    secciones: [
      { t: 'Subconsultas', p: 'Entre paréntesis, pueden devolver un valor (para comparar), una lista (con IN) o una tabla temporal.', code: 'SELECT nombre, precio\nFROM productos\nWHERE precio > (SELECT AVG(precio) FROM productos);' },
      { t: 'CASE y COALESCE', p: 'CASE es el "si… entonces… sino" de SQL y siempre termina con END. COALESCE devuelve el primer valor que no sea NULL.', code: "SELECT nombre,\n  CASE WHEN precio >= 10000 THEN 'caro'\n       ELSE 'accesible' END AS etiqueta\nFROM productos;" },
      { t: 'La trampa de NOT IN y NULL', p: 'Si la lista de un NOT IN contiene un NULL, la comparación nunca es verdadera y no vuelve ninguna fila. Del mismo modo, una columna con NULL queda fuera de ciudad NOT IN (...). Pensá siempre en qué pasa con los NULL.' }
    ],
    recordar: 'NULL contagia: cualquier comparación con NULL no es ni verdadera ni falsa. CASE se cierra con END.'
  };
  L['sql-exp'] = {
    resumen: 'CTE y funciones de ventana ordenan consultas complejas; índices, normalización y transacciones cuidan los datos.',
    secciones: [
      { t: 'CTE: consultas en pasos', p: 'WITH nombre AS (consulta) define un paso intermedio con nombre. La consulta final lo usa como si fuera una tabla; queda más legible que anidar subconsultas.', code: 'WITH ventas AS (\n  SELECT producto_id, SUM(cantidad) AS u\n  FROM items GROUP BY producto_id\n)\nSELECT * FROM ventas;' },
      { t: 'Funciones de ventana', p: 'Calculan sobre un grupo de filas sin colapsarlas: RANK, ROW_NUMBER, LAG, LEAD, SUM(...) OVER. PARTITION BY arma los grupos y ORDER BY define el orden dentro de cada uno.', code: 'SELECT categoria, nombre,\n  RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS posicion\nFROM productos;' },
      { t: 'Índices, normalización y transacciones', p: 'Un índice acelera búsquedas pero ralentiza escrituras. Normalizar es guardar cada dato en un solo lugar. Una transacción (BEGIN … COMMIT/ROLLBACK) hace que varias operaciones se cumplan todas o ninguna.' }
    ],
    recordar: 'Las ventanas no se filtran con WHERE: calculalas en un CTE y filtrá afuera.'
  };

  L['pg-base'] = {
    resumen: 'PostgreSQL es una base de datos de servidor, potente y estricta, con extras muy cómodos.',
    secciones: [
      { t: 'Por qué PostgreSQL', p: 'Es una de las bases más usadas en backends (Spring Boot, Node, Django). Soporta muchos usuarios a la vez, tiene tipos ricos (arrays, JSONB, fechas con zona horaria) y herramientas de producción. Acá corre una versión real dentro de tu navegador.' },
      { t: 'Operadores propios', p: 'ILIKE busca sin distinguir mayúsculas. El operador :: convierte tipos. generate_series crea series de números o fechas.', code: "SELECT nombre FROM productos WHERE nombre ILIKE '%er%';\nSELECT precio::text FROM productos;\nSELECT * FROM generate_series(1, 5);" },
      { t: 'RETURNING y SERIAL', p: 'RETURNING devuelve las filas insertadas, actualizadas o borradas sin otra consulta. SERIAL (o GENERATED ... AS IDENTITY) numera ids automáticamente.', code: "INSERT INTO notas (texto) VALUES ('estudiar')\nRETURNING id;" }
    ],
    recordar: 'LIKE distingue mayúsculas en PostgreSQL; ILIKE no. Y PostgreSQL no mezcla tipos sin que lo pidas con ::.'
  };
  L['pg-fechas'] = {
    resumen: 'PostgreSQL trabaja muy bien con tiempo: fechas, intervalos y arrays.',
    secciones: [
      { t: 'Tipos de fecha', p: 'date (solo día), timestamp (fecha y hora sin zona) y timestamptz (instante exacto con zona horaria). Para eventos reales, usá timestamptz.' },
      { t: 'Operar con fechas', p: "Con INTERVAL sumás y restás tiempo, EXTRACT toma una parte (hora, mes…) y date_trunc corta a una unidad (día, semana, mes), ideal para reportes.", code: "SELECT date_trunc('week', inicio)::date, COUNT(*)\nFROM eventos GROUP BY 1;\nSELECT inicio + INTERVAL '2 days' FROM eventos;" },
      { t: 'Arrays', p: "Una columna puede guardar una lista: etiquetas TEXT[]. Se busca con ANY o con @> (contiene).", code: "SELECT titulo FROM eventos\nWHERE 'clase' = ANY(etiquetas);" }
    ],
    recordar: 'INTERVAL lleva número y unidad entre comillas: INTERVAL \'7 days\'.'
  };
  L['pg-json'] = {
    resumen: 'JSONB guarda datos flexibles dentro de una columna y permite consultarlos.',
    secciones: [
      { t: 'Extraer datos', p: '-> devuelve JSON; ->> devuelve texto; #>> sigue una ruta. Para comparar como número, convertí con ::int.', code: "SELECT datos->>'lugar' FROM eventos;\nWHERE (datos->>'duracion')::int > 60" },
      { t: 'Buscar y modificar', p: '@> pregunta si el JSON contiene ciertos pares; ? si existe una clave; || mezcla objetos; jsonb_build_object arma JSON desde columnas.', code: "WHERE datos @> '{\"obligatorio\": true}'\nUPDATE eventos SET datos = datos || '{\"revisado\": true}';" },
      { t: 'Índices y cuándo usarlo', p: 'Un índice GIN acelera @> y ? sobre JSONB. Pero si todos los registros tienen la misma forma, columnas normales son más simples y seguras.' }
    ],
    recordar: "Comparar texto con número es una trampa: '120' < '60' como texto. Convertí con ::int."
  };
  L['pg-consultas'] = {
    resumen: 'Herramientas de PostgreSQL que resuelven en una sentencia lo que en otras bases lleva varias.',
    secciones: [
      { t: 'DISTINCT ON y FILTER', p: 'DISTINCT ON (col) deja la primera fila de cada grupo según el ORDER BY. COUNT(*) FILTER (WHERE ...) cuenta solo lo que cumple, sin consultas extra.', code: 'SELECT DISTINCT ON (categoria) categoria, nombre\nFROM productos\nORDER BY categoria, precio DESC;' },
      { t: 'Upsert', p: 'INSERT ... ON CONFLICT (columna) DO UPDATE inserta, o actualiza si la fila ya existe. EXCLUDED es la fila que intentaste insertar.', code: 'INSERT INTO productos (id, nombre, categoria, precio, stock)\nVALUES (1, \'Cuaderno\', \'Papelería\', 900, 10)\nON CONFLICT (id) DO UPDATE SET precio = EXCLUDED.precio;' },
      { t: 'CTE que modifican datos', p: 'Un WITH puede contener INSERT, UPDATE o DELETE con RETURNING, y el resto de la consulta usa lo devuelto. STRING_AGG junta valores de un grupo en un solo texto.' }
    ],
    recordar: 'ON CONFLICT necesita el objetivo: (columna). DO NOTHING ignora; DO UPDATE actualiza.'
  };
  L['pg-ventanas'] = {
    resumen: 'Análisis por grupos con ventanas y consultas recursivas para jerarquías y series.',
    secciones: [
      { t: 'Ventanas en PostgreSQL', p: 'OVER (PARTITION BY ... ORDER BY ...) permite promedios por grupo, rankings, sumas acumuladas y comparar con la fila anterior (LAG) o siguiente (LEAD) sin perder filas.', code: 'SELECT n, SUM(n) OVER (ORDER BY n)\nFROM generate_series(1, 4) AS n;' },
      { t: 'Top-N por grupo', p: 'Numerá con ROW_NUMBER() dentro de cada grupo en un CTE y filtrá n <= N afuera. Es un clásico de entrevistas.' },
      { t: 'WITH RECURSIVE', p: 'Una parte inicial más una parte que se repite usando lo que acaba de producir, hasta que no haya filas nuevas. Recorre árboles (organigramas, categorías) y genera series. Siempre necesita una condición de corte.', code: 'WITH RECURSIVE t(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM t WHERE n < 5\n)\nSELECT n FROM t;' }
    ],
    recordar: 'Sin condición de corte, un WITH RECURSIVE no termina.'
  };
  L['pg-prod'] = {
    resumen: 'Lo que separa un ejercicio de una base real: velocidad, consistencia y seguridad.',
    secciones: [
      { t: 'Índices y EXPLAIN', p: 'EXPLAIN (ANALYZE) muestra el plan de ejecución. Seq Scan lee toda la tabla; Index Scan usa un índice. Creá índices en las columnas que filtran o unen mucho, sabiendo que cuestan espacio y velocidad de escritura.', code: 'CREATE INDEX idx_pedidos_cliente\n  ON pedidos (cliente_id);\nEXPLAIN ANALYZE\nSELECT * FROM pedidos WHERE cliente_id = 1;' },
      { t: 'Transacciones y MVCC', p: 'Una transacción hace que varias operaciones se cumplan todas o ninguna. Gracias a MVCC, PostgreSQL deja que quien lee no bloquee a quien escribe: cada transacción ve una foto consistente de los datos.' },
      { t: 'Vistas, permisos y seguridad', p: 'Una vista es una consulta guardada. Con roles y GRANT das solo los permisos necesarios (mínimo privilegio) y con Row Level Security cada usuario ve solo sus filas. Contra la inyección SQL: siempre consultas parametrizadas.' }
    ],
    recordar: 'Nunca armes SQL pegando texto del usuario: usá parámetros ($1, $2…).'
  };
})();
