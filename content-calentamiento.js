/* Mente en Marcha — Contenido del calentamiento cerebral.
   mazos: pares término ↔ definición (el id de cada ítem se arma con el prefijo del mazo y su posición:
   solo se agregan ítems al final, así no se pierde el progreso guardado).
   explicar: conceptos para explicar con las propias palabras. procesos: pasos para ordenar. */
(function () {
  var M = window.MENTE;
  function deck(id, nombre, icono, pares) {
    return { id: id, nombre: nombre, icono: icono, terminos: pares.map(function (p, i) { return { id: id + '-' + String(i + 1).padStart(2, '0'), t: p[0], d: p[1] }; }) };
  }
  var mazos = [
    deck('prog', 'Programación', '💻', [
      ['Variable', 'Espacio con nombre donde se guarda un dato para usarlo después.'],
      ['Función', 'Bloque de código con nombre que recibe datos, hace una tarea y puede devolver un resultado.'],
      ['Bucle', 'Estructura que repite instrucciones mientras se cumpla una condición o para cada elemento.'],
      ['Condicional', 'Estructura que ejecuta un bloque solo si se cumple una condición.'],
      ['Array (lista)', 'Colección ordenada de valores a los que se accede por su posición.'],
      ['Objeto', 'Conjunto de datos relacionados guardados con una clave y un valor.'],
      ['Closure', 'Función que recuerda las variables del lugar donde fue creada.'],
      ['API', 'Conjunto de reglas que permite que dos programas se comuniquen entre sí.'],
      ['Base de datos', 'Lugar organizado donde se guardan datos para consultarlos y modificarlos.'],
      ['Clave primaria', 'Columna que identifica de forma única cada fila de una tabla.'],
      ['JOIN', 'Operación de SQL que combina filas de dos tablas a partir de un dato en común.'],
      ['Índice', 'Estructura que acelera las búsquedas en una tabla, a cambio de espacio y de escrituras más lentas.'],
      ['Transacción', 'Grupo de operaciones que se cumplen todas o ninguna.'],
      ['Bug', 'Error en un programa que produce un resultado inesperado.'],
      ['Backend', 'Parte de una aplicación que corre en el servidor: la lógica, los datos y la seguridad.'],
      ['Frontend', 'Parte de una aplicación que la persona ve y usa: pantallas, botones y formularios.'],
      ['Git', 'Sistema que guarda el historial de cambios de un proyecto y permite trabajar en equipo.'],
      ['HTTP', 'Protocolo con el que el navegador y el servidor intercambian pedidos y respuestas.'],
      ['Recursión', 'Cuando una función se llama a sí misma hasta llegar a un caso base.'],
      ['Inyección SQL', 'Ataque que mete código SQL dentro de un dato de entrada para alterar una consulta.']
    ]),
    deck('hist', 'Historia', '🏛️', [
      ['Revolución de Mayo', 'Movimiento de 1810 en Buenos Aires que formó la Primera Junta y abrió el camino a la independencia.'],
      ['Congreso de Tucumán', 'Reunión que declaró la independencia de las Provincias Unidas el 9 de julio de 1816.'],
      ['Constitución de 1853', 'Primera Constitución Nacional argentina: organizó el país como república federal.'],
      ['Ley Sáenz Peña (1912)', 'Ley que estableció el voto secreto y obligatorio para los varones argentinos.'],
      ['Voto femenino', 'Derecho de las mujeres a votar y ser elegidas: ley de 1947 y primeras elecciones nacionales con su voto en 1951.'],
      ['Revolución Francesa', 'Proceso iniciado en 1789 que terminó con la monarquía absoluta y proclamó libertad, igualdad y fraternidad.'],
      ['Revolución Industrial', 'Cambio iniciado en Gran Bretaña en el siglo XVIII: del trabajo artesanal a las máquinas y las fábricas.'],
      ['Primera Guerra Mundial', 'Conflicto mundial que se desarrolló entre 1914 y 1918.'],
      ['Segunda Guerra Mundial', 'Conflicto mundial que se desarrolló entre 1939 y 1945.'],
      ['Guerra Fría', 'Rivalidad entre Estados Unidos y la Unión Soviética después de la Segunda Guerra, sin guerra directa entre ambos.'],
      ['Caída del Muro de Berlín', 'Hecho de 1989 que simboliza el fin de la división de Alemania y el principio del fin del bloque soviético.'],
      ['Colonia', 'Territorio dominado y gobernado por otro país, que se beneficia de sus riquezas.'],
      ['Virreinato del Río de la Plata', 'Territorio creado por España en 1776, con capital en Buenos Aires.'],
      ['Guerra de Malvinas', 'Conflicto armado de 1982 entre Argentina y el Reino Unido por las islas Malvinas.'],
      ['Retorno de la democracia', 'Asunción de Raúl Alfonsín en 1983, tras la última dictadura militar.'],
      ['Renacimiento', 'Movimiento cultural europeo (siglos XIV al XVI) que revalorizó el arte, la ciencia y al ser humano.'],
      ['Imperio Romano', 'Estado que dominó el Mediterráneo; su parte occidental cayó en el año 476.'],
      ['Edad Media', 'Período de la historia europea que va desde la caída de Roma occidental (476) hasta fines del siglo XV.'],
      ['Independencia de Estados Unidos', 'Declaración de 1776 por la que trece colonias británicas se separaron de Gran Bretaña.'],
      ['Federalismo', 'Sistema que reparte el poder entre un gobierno nacional y los gobiernos de las provincias.']
    ]),
    deck('der', 'Derecho', '⚖️', [
      ['Constitución Nacional', 'Norma suprema del país: ninguna ley puede contradecirla.'],
      ['Ley', 'Norma general y obligatoria dictada por el Poder Legislativo.'],
      ['Jurisprudencia', 'Conjunto de sentencias de los jueces, que muestran cómo se interpreta y aplica el derecho.'],
      ['Doctrina', 'Opiniones y estudios de los juristas sobre el derecho.'],
      ['Persona humana', 'Todo ser humano, titular de derechos y obligaciones.'],
      ['Persona jurídica', 'Ente, como una sociedad o una asociación, al que la ley reconoce derechos y obligaciones.'],
      ['Capacidad de derecho', 'Aptitud de una persona para ser titular de derechos y deberes.'],
      ['Contrato', 'Acuerdo de voluntades entre dos o más partes para crear, modificar o extinguir obligaciones.'],
      ['Obligación', 'Vínculo por el cual un deudor debe dar, hacer o no hacer algo a favor de un acreedor.'],
      ['Prescripción', 'Pérdida de la posibilidad de reclamar un derecho por el paso del tiempo.'],
      ['Usucapión', 'Forma de adquirir la propiedad de una cosa poseyéndola durante el tiempo que fija la ley.'],
      ['Hábeas corpus', 'Garantía que protege la libertad física de quien es detenido de forma ilegal.'],
      ['Amparo', 'Acción rápida para proteger derechos constitucionales frente a actos ilegítimos.'],
      ['Dolo', 'Intención deliberada de causar un daño o de engañar.'],
      ['Culpa', 'Falta de la diligencia debida que causa un daño sin intención de producirlo.'],
      ['Competencia', 'Facultad de un juez o tribunal para intervenir en ciertos casos.'],
      ['Sentencia', 'Decisión del juez que resuelve el conflicto planteado en un proceso.'],
      ['Poder Ejecutivo', 'Poder que ejecuta las leyes y administra el Estado; en Argentina lo ejerce el presidente.'],
      ['Poder Judicial', 'Poder encargado de resolver los conflictos aplicando las leyes.'],
      ['Delito', 'Acción u omisión típica, antijurídica y culpable que castiga la ley penal.']
    ]),
    deck('est', 'Estudiar mejor', '🧠', [
      ['Repetición espaciada', 'Repasar un tema a intervalos cada vez más largos para fijarlo en la memoria.'],
      ['Recuerdo activo', 'Intentar recordar sin mirar el material; es más efectivo que releer.'],
      ['Técnica Pomodoro', 'Estudiar en bloques de unos 25 minutos con pausas cortas entre ellos.'],
      ['Mapa conceptual', 'Esquema que une ideas con flechas y palabras para mostrar cómo se relacionan.'],
      ['Método Feynman', 'Explicar un tema con palabras simples para descubrir lo que todavía no entendés.'],
      ['Memoria de trabajo', 'Capacidad de mantener y usar información durante unos segundos.'],
      ['Práctica intercalada', 'Mezclar temas distintos al estudiar, en vez de dedicarse a uno solo por vez.'],
      ['Mnemotecnia', 'Truco, como una frase o una imagen, que ayuda a recordar algo.'],
      ['Consolidación', 'Proceso, ayudado por el sueño, por el que lo aprendido se fija en la memoria.'],
      ['Autoevaluación', 'Ponerte a prueba con preguntas para saber qué recordás y qué no.']
    ])
  ];

  var explicar = [
    { id: 'e-prog-1', mazo: 'prog', t: '¿Qué es una función y para qué sirve?', modelo: 'Una función es un bloque de código con nombre. Recibe datos, hace una tarea con ellos y devuelve un resultado. Sirve para no repetir código: la escribís una vez y la usás las veces que haga falta.', claves: ['Recibe datos (parámetros)', 'Hace una tarea y puede devolver un resultado', 'Se escribe una vez y se reutiliza'] },
    { id: 'e-prog-2', mazo: 'prog', t: '¿Qué diferencia hay entre frontend y backend?', modelo: 'El frontend es lo que la persona ve y toca: pantallas, botones, formularios. El backend corre en el servidor: guarda los datos, aplica las reglas del negocio y cuida la seguridad. Se comunican con pedidos y respuestas.', claves: ['Frontend: lo que ve el usuario', 'Backend: servidor, datos y reglas', 'Se comunican entre sí'] },
    { id: 'e-prog-3', mazo: 'prog', t: '¿Qué hace un JOIN en SQL?', modelo: 'Un JOIN une filas de dos tablas usando un dato en común, por ejemplo cliente_id con id. Con INNER JOIN quedan solo las filas que tienen pareja; con LEFT JOIN quedan todas las de la tabla izquierda aunque no tengan pareja.', claves: ['Une dos tablas', 'Usa un dato en común (ON)', 'Diferencia entre INNER y LEFT'] },
    { id: 'e-prog-4', mazo: 'prog', t: '¿Para qué sirve una transacción en una base de datos?', modelo: 'Una transacción agrupa varias operaciones para que se cumplan todas o ninguna. Si algo falla en el medio, se deshace todo con ROLLBACK y los datos no quedan a medias.', claves: ['Agrupa varias operaciones', 'Todas se cumplen o ninguna', 'ROLLBACK deshace los cambios'] },
    { id: 'e-prog-5', mazo: 'prog', t: '¿Qué es una API?', modelo: 'Una API es un conjunto de reglas que permite que un programa le pida cosas a otro. Por ejemplo, tu aplicación le pide a un servidor la lista de productos y él responde con los datos.', claves: ['Permite que dos programas se comuniquen', 'Un programa pide y el otro responde', 'Tiene reglas definidas'] },
    { id: 'e-hist-1', mazo: 'hist', t: '¿Por qué fue importante la Revolución de Mayo de 1810?', modelo: 'En Buenos Aires se formó la Primera Junta de gobierno y dejó de obedecerse al virrey. Fue el primer paso de un proceso que llevó a la independencia de 1816.', claves: ['Ocurrió en Buenos Aires en 1810', 'Se formó la Primera Junta', 'Abrió el camino a la independencia'] },
    { id: 'e-hist-2', mazo: 'hist', t: '¿Qué fue la Revolución Industrial?', modelo: 'Fue un cambio que empezó en Gran Bretaña en el siglo XVIII: se pasó del trabajo artesanal a producir con máquinas en fábricas. Cambió la economía, las ciudades y la vida de los trabajadores.', claves: ['Empezó en Gran Bretaña (siglo XVIII)', 'De lo artesanal a las máquinas y fábricas', 'Cambió la sociedad y el trabajo'] },
    { id: 'e-hist-3', mazo: 'hist', t: '¿Qué estableció la Constitución de 1853?', modelo: 'Organizó la Argentina como república federal, con tres poderes (Ejecutivo, Legislativo y Judicial) y reconoció derechos y garantías. Es la base de nuestro sistema legal, con reformas posteriores.', claves: ['República federal', 'Tres poderes', 'Derechos y garantías'] },
    { id: 'e-der-1', mazo: 'der', t: '¿Qué es un contrato y qué necesita para existir?', modelo: 'Es un acuerdo de voluntades entre dos o más partes para crear, modificar o extinguir obligaciones. Necesita consentimiento de las partes, un objeto posible y lícito, y una causa.', claves: ['Acuerdo entre dos o más partes', 'Consentimiento', 'Crea o cambia obligaciones'] },
    { id: 'e-der-2', mazo: 'der', t: '¿Qué es la prescripción?', modelo: 'Es la pérdida de la posibilidad de reclamar un derecho por haber pasado el tiempo que fija la ley sin ejercerlo. Protege la seguridad jurídica: nadie queda expuesto a un reclamo para siempre.', claves: ['Pasa el tiempo sin reclamar', 'Se pierde la posibilidad de reclamar', 'Da seguridad jurídica'] },
    { id: 'e-der-3', mazo: 'der', t: '¿Cuál es la diferencia entre dolo y culpa?', modelo: 'En el dolo hay intención de causar el daño o de engañar. En la culpa no hay intención, pero sí falta de cuidado: negligencia, imprudencia o impericia.', claves: ['Dolo: hay intención', 'Culpa: no hay intención', 'Culpa: falta de cuidado o diligencia'] },
    { id: 'e-est-1', mazo: 'est', t: '¿Cómo funciona la repetición espaciada?', modelo: 'Se repasa un contenido a intervalos cada vez más largos: al día siguiente, a los 3 días, a la semana. Cada repaso a tiempo fija mejor el recuerdo y se invierte menos esfuerzo que estudiando todo junto.', claves: ['Se repasa a intervalos', 'Los intervalos son cada vez más largos', 'Fija mejor el recuerdo'] },
    { id: 'e-est-2', mazo: 'est', t: '¿Por qué conviene explicar un tema con tus propias palabras?', modelo: 'Porque obliga a recordar sin mirar y a ordenar las ideas. Si no podés explicarlo simple, descubrís qué parte todavía no entendiste y podés volver justo ahí.', claves: ['Obliga a recordar sin mirar', 'Ordena las ideas', 'Muestra lo que no entendiste'] }
  ];

  var procesos = [
    { id: 'p-cot-1', mazo: 'est', t: 'Cocinar fideos', pasos: ['Poner a hervir agua', 'Agregar sal', 'Echar los fideos', 'Cocinarlos el tiempo indicado', 'Colarlos', 'Servir con la salsa'] },
    { id: 'p-est-1', mazo: 'est', t: 'Un método de estudio con repaso', pasos: ['Leer el tema con atención', 'Subrayar las ideas principales', 'Hacer un resumen corto', 'Explicarlo sin mirar el resumen', 'Repasarlo al día siguiente', 'Repasarlo de nuevo a los tres días'] },
    { id: 'p-prog-1', mazo: 'prog', t: 'Qué pasa cuando abrís una página web', pasos: ['Escribís la dirección en el navegador', 'El navegador le pide la página al servidor', 'El servidor busca los datos en la base de datos', 'La base de datos devuelve los datos', 'El servidor arma la respuesta', 'El navegador muestra la página'] },
    { id: 'p-prog-2', mazo: 'prog', t: 'Guardar un cambio con Git', pasos: ['Modificar los archivos', 'Agregar los cambios con git add', 'Guardarlos con git commit', 'Subirlos con git push'] },
    { id: 'p-prog-3', mazo: 'prog', t: 'Resolver un error en un programa', pasos: ['Reproducir el error', 'Leer el mensaje que muestra', 'Ubicar la línea o el archivo del problema', 'Corregir el código', 'Probar de nuevo', 'Guardar el cambio'] },
    { id: 'p-hist-1', mazo: 'hist', t: 'Hitos de la historia argentina, del más antiguo al más reciente', pasos: ['Revolución de Mayo (1810)', 'Declaración de la Independencia (1816)', 'Constitución Nacional (1853)', 'Ley Sáenz Peña (1912)', 'Voto femenino (1947)', 'Retorno de la democracia (1983)'] },
    { id: 'p-hist-2', mazo: 'hist', t: 'Hechos mundiales, del más antiguo al más reciente', pasos: ['Independencia de Estados Unidos (1776)', 'Revolución Francesa (1789)', 'Primera Guerra Mundial (1914)', 'Segunda Guerra Mundial (1939)', 'Caída del Muro de Berlín (1989)'] },
    { id: 'p-der-1', mazo: 'der', t: 'Un juicio civil, paso a paso', pasos: ['Se presenta la demanda', 'Se notifica al demandado', 'El demandado contesta la demanda', 'Se produce la prueba', 'Las partes presentan sus alegatos', 'El juez dicta la sentencia', 'Se puede apelar la sentencia'] },
    { id: 'p-der-2', mazo: 'der', t: 'Cómo se sanciona una ley', pasos: ['Se presenta un proyecto de ley', 'Las comisiones lo estudian', 'Lo vota la cámara de origen', 'Lo vota la cámara revisora', 'El Poder Ejecutivo la promulga', 'Se publica en el Boletín Oficial'] }
  ];

  M.calentamiento = { mazos: mazos, explicar: explicar, procesos: procesos };
})();
