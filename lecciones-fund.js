/* Mente en Marcha — Teoría de "Fundamentos (desde cero)", con dibujos (SVG propios, sin imágenes externas). */
(function () {
  var L = window.MENTE.lecciones;

  /* ---------- mini herramientas de dibujo ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svg(w, h, alt, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(alt) + '"><defs><marker id="dgah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-ah"/></marker></defs>' + body + '</svg>';
  }
  function text(x, y, s, cls) {
    var ls = String(s).split('\n'), o = '';
    ls.forEach(function (l, i) { o += '<tspan x="' + x + '" dy="' + (i ? 15 : 0) + '">' + esc(l) + '</tspan>'; });
    return '<text class="dg-t ' + (cls || '') + '" x="' + x + '" y="' + y + '">' + o + '</text>';
  }
  function box(x, y, w, h, s, cls) {
    var n = String(s).split('\n').length;
    return '<rect class="dg-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + text(x + w / 2, y + h / 2 + 5 - (n - 1) * 7.5, s);
  }
  function diamond(cx, cy, w, h, s) {
    var n = String(s).split('\n').length;
    return '<polygon class="dg-box b" points="' + cx + ',' + (cy - h / 2) + ' ' + (cx + w / 2) + ',' + cy + ' ' + cx + ',' + (cy + h / 2) + ' ' + (cx - w / 2) + ',' + cy + '"/>' + text(cx, cy + 5 - (n - 1) * 7.5, s);
  }
  function arrow(x1, y1, x2, y2, label, lx, ly) {
    return '<line class="dg-a" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#dgah)"/>' + (label ? text(lx !== undefined ? lx : (x1 + x2) / 2, ly !== undefined ? ly : (y1 + y2) / 2 - 6, label, 'm') : '');
  }
  function line(points) { return '<polyline class="dg-a" points="' + points + '" marker-end="url(#dgah)"/>'; }
  function circle(cx, cy, r, s, cls) { return '<circle class="dg-box ' + (cls || '') + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' + (s ? text(cx, cy + 4, s, 'm') : ''); }

  /* ---------- 1 · ¿Qué es programar? ---------- */
  L['fund-programar'] = {
    resumen: 'Programar es darle instrucciones muy claras a una computadora para que haga una tarea. No hace falta ser bueno en matemática: hace falta pensar en pasos ordenados.',
    secciones: [
      { t: 'Una computadora hace exactamente lo que le decís', p: ['Una computadora es muy rápida, pero no piensa por sí sola: solo obedece instrucciones. Si le pedís algo ambiguo, no adivina qué querías decir.', 'Imaginá explicarle a alguien que nunca vio un mate cómo prepararlo: tendrías que decir cada paso, en orden y sin dejar nada librado a la imaginación. Eso es programar.'] },
      { t: 'Del problema al programa', p: 'Todo programa nace de la misma cadena: un problema, un algoritmo (los pasos para resolverlo), el código (esos pasos escritos en un lenguaje que la computadora entiende) y finalmente el programa funcionando.',
        dibujo: svg(340, 96, 'Cuatro cajas con flechas: problema, algoritmo, código, programa funcionando',
          box(2, 20, 74, 54, 'Problema\n(la idea)') + arrow(76, 47, 92, 47) + box(92, 20, 74, 54, 'Algoritmo\n(los pasos)') + arrow(166, 47, 182, 47) + box(182, 20, 74, 54, 'Código\n(escrito)') + arrow(256, 47, 272, 47) + box(272, 20, 66, 54, 'Programa\ncorriendo', 'g') + text(170, 92, 'Siempre se piensa antes de escribir', 'm')) },
      { t: 'Qué es un algoritmo', p: 'Un algoritmo es una lista ordenada de pasos para resolver un problema. Existe fuera de la computadora: una receta de cocina, las instrucciones de un mueble o el camino para llegar a una dirección son algoritmos. Lo importante es que los pasos sean claros, ordenados y terminen en algún momento.', code: '1. Calentar el agua\n2. Poner yerba en el mate\n3. Echar el agua\n4. Tomar' },
      { t: 'Código y lenguajes de programación', p: ['El código es el texto en el que escribimos el algoritmo. Se escribe en un lenguaje de programación: un idioma con reglas muy estrictas (una coma de menos puede romper todo).', 'Hay muchos lenguajes porque cada uno sirve mejor para algo distinto:'], lista: ['JavaScript: páginas web, que se mueven y reaccionan.', 'Python: automatizar tareas, análisis de datos, inteligencia artificial.', 'Java: sistemas grandes de empresas y backend.', 'SQL: preguntarle cosas a una base de datos.'] },
      { t: 'Compilar e interpretar', p: 'La computadora solo entiende números (ceros y unos). Un traductor convierte nuestro código a ese idioma. El compilador traduce todo el programa antes de ejecutarlo. El intérprete va traduciendo línea por línea mientras se ejecuta. No hace falta que lo manejes ahora: solo saber que existe ese traductor.' },
      { t: 'Qué es un bug', p: ['Un bug es un error. Hay dos grandes tipos: los de sintaxis (escribiste algo que el lenguaje no entiende y el programa ni arranca) y los de lógica (el programa corre, pero hace otra cosa que la que querías).', 'Equivocarse es parte del oficio: los programadores con años de experiencia también tienen bugs todos los días. Lo que se aprende es a encontrarlos con calma.'], nota: 'Un mensaje de error no es un reto: es una pista que te dice dónde mirar.' }
    ],
    errores: ['Empezar a escribir código sin pensar los pasos antes.', 'Pensar que "la computadora entiende lo que quise decir".', 'Asustarse con los mensajes de error en lugar de leerlos.', 'Querer aprender todos los lenguajes a la vez en lugar de uno.'],
    probalo: 'Escribí en papel los pasos exactos para hacerte un mate o un té, como si se lo explicaras a alguien que nunca lo hizo. Después fijate: ¿hay algún paso que da algo por sabido?',
    recordar: 'Programar es pensar pasos ordenados (algoritmo) y escribirlos en un lenguaje (código) para que la computadora los siga.'
  };

  /* ---------- 2 · Datos y variables ---------- */
  L['fund-datos'] = {
    resumen: 'Un programa trabaja con datos: números, textos, respuestas de sí o no. Para recordarlos los guarda en variables, y los agrupa en listas y objetos.',
    secciones: [
      { t: 'Variables: cajitas con nombre', p: ['Una variable es un espacio con nombre donde el programa guarda un dato. Se llama "variable" porque su valor puede cambiar durante el programa.', 'Imaginá cajas con una etiqueta: la etiqueta es el nombre y lo de adentro, el valor.'],
        dibujo: svg(340, 110, 'Tres cajas etiquetadas: edad con 25, nombre con Ana, activo con verdadero',
          box(10, 24, 92, 52, '25') + text(56, 18, 'edad', 'm') + text(56, 96, 'número', 'm') +
          box(124, 24, 92, 52, '"Ana"') + text(170, 18, 'nombre', 'm') + text(170, 96, 'texto', 'm') +
          box(238, 24, 92, 52, 'verdadero') + text(284, 18, 'activo', 'm') + text(284, 96, 'booleano', 'm')),
        code: 'edad = 25\nnombre = "Ana"\nactivo = true' },
      { t: 'Tipos de datos', p: 'Cada dato tiene un tipo, que dice qué clase de cosa es y qué se puede hacer con ella:', lista: ['Número: enteros (25) o con decimales (3,14). Se pueden sumar y multiplicar.', 'Texto (string): letras entre comillas ("Hola"). Se pueden unir y cortar.', 'Booleano: solo verdadero o falso. Responde preguntas de sí o no.'], nota: '"25" con comillas es un texto, no un número. Parece igual, pero no se comporta igual.' },
      { t: 'Listas', p: 'Cuando tenés muchos datos del mismo tipo (las notas de un curso, los productos de un carrito), los guardás en una lista. Cada elemento tiene una posición, y casi siempre se empieza a contar desde 0.',
        dibujo: svg(340, 96, 'Una lista de tres elementos con posiciones 0, 1 y 2',
          box(30, 24, 80, 44, '"pan"') + box(130, 24, 80, 44, '"leche"') + box(230, 24, 80, 44, '"café"') + text(70, 86, 'posición 0', 'm') + text(170, 86, 'posición 1', 'm') + text(270, 86, 'posición 2', 'm')),
        code: 'compras = ["pan", "leche", "café"]\ncompras[0]    // "pan"\ncompras[2]    // "café"' },
      { t: 'Objetos (o diccionarios)', p: 'Para describir UNA cosa con varias características, se usa un objeto: una colección de pares nombre y valor. Es como una ficha.', code: 'persona = {\n  nombre: "Ana",\n  edad: 30,\n  ciudad: "Rosario"\n}\npersona.nombre   // "Ana"' },
      { t: 'Lista u objeto: cómo elegir', p: 'Si tenés muchas cosas parecidas, una lista. Si tenés una sola cosa con muchos datos distintos, un objeto. Y se pueden combinar: una lista de objetos es, por ejemplo, la agenda de contactos.' },
      { t: 'Constantes', p: 'Una constante es un valor con nombre que no cambia (el IVA, el número de días de la semana). Ponerles nombre evita repetir números "mágicos" por todo el programa: si el IVA cambia, lo corregís en un solo lugar.', code: 'IVA = 0.21\nprecioFinal = precio * (1 + IVA)' }
    ],
    errores: ['Confundir el número 25 con el texto "25".', 'Empezar a contar las posiciones de una lista desde 1 en vez de 0.', 'Usar nombres de variable poco claros como x1 o dato.', 'Guardar varios datos de una misma cosa en variables sueltas en vez de un objeto.'],
    probalo: 'Elegí algo de tu vida (un libro, una materia, un amigo) y escribí en papel cómo lo guardarías como objeto: ¿qué nombres de datos usarías y de qué tipo sería cada uno?',
    recordar: 'Las variables guardan datos con nombre; los datos tienen tipo (número, texto, booleano); las listas agrupan muchos y los objetos describen una cosa.'
  };

  /* ---------- 3 · Decisiones y repeticiones ---------- */
  L['fund-control'] = {
    resumen: 'Dos herramientas hacen inteligente a un programa: decidir (si pasa esto, hacé aquello) y repetir (hacelo muchas veces). Con ellas se arma casi cualquier algoritmo.',
    secciones: [
      { t: 'Decidir: el condicional', p: ['Un condicional ejecuta un bloque solo si se cumple una condición. Es el "si… entonces… si no…" que usás todos los días: si llueve, llevo paraguas; si no, salgo así.', 'Los diagramas de flujo dibujan estas decisiones: el rombo es la pregunta y de él salen dos caminos.'],
        dibujo: svg(340, 150, 'Diagrama de flujo: si llueve llevo paraguas, si no salgo igual',
          box(120, 4, 100, 30, 'Inicio', 'g') + arrow(170, 34, 170, 50) + diamond(170, 78, 130, 52, '¿Llueve?') +
          arrow(105, 78, 76, 78) + text(90, 70, 'Sí', 'm') + box(2, 62, 74, 32, 'Llevo\nparaguas') +
          arrow(235, 78, 264, 78) + text(250, 70, 'No', 'm') + box(264, 62, 74, 32, 'Salgo\nigual') +
          '<polyline class="dg-a" points="39,94 39,132 118,132" marker-end="url(#dgah)"/>' + '<polyline class="dg-a" points="301,94 301,132 222,132" marker-end="url(#dgah)"/>' + box(120, 118, 100, 28, 'Fin', 'g')),
        code: 'si (llueve) {\n  llevar paraguas\n} si no {\n  salir igual\n}' },
      { t: 'Combinar condiciones', p: 'A veces hay que mirar varias cosas a la vez. Para eso están los operadores lógicos:', lista: ['Y (AND): se tienen que cumplir las dos. "Tiene entrada Y es mayor de 13".', 'O (OR): alcanza con que se cumpla una. "Es feriado O es domingo".', 'NO (NOT): invierte la condición. "NO está lloviendo".'], nota: 'Los símbolos cambian según el lenguaje (&&, ||, !, and, or, not), pero la idea es la misma.' },
      { t: 'Repetir: los bucles', p: ['Un bucle repite instrucciones. Hay dos formas básicas: repetir una cantidad conocida de veces (for: "hacelo 10 veces") o repetir mientras algo se cumpla (while: "seguí mientras queden platos sucios").', 'La clave: la condición tiene que cambiar en algún momento. Si nada la cambia, el bucle no termina nunca (bucle infinito) y el programa se cuelga.'],
        dibujo: svg(340, 150, 'Diagrama de flujo de un bucle: mientras queden platos, lavar uno y volver a preguntar',
          diamond(130, 40, 150, 56, '¿Quedan\nplatos?') + arrow(205, 40, 262, 40) + text(233, 32, 'No', 'm') + box(262, 24, 70, 32, 'Fin', 'g') +
          arrow(130, 68, 130, 96) + text(144, 84, 'Sí', 'm') + box(60, 96, 140, 34, 'Lavar un plato') + line('60,113 20,113 20,40 55,40') +
          text(170, 146, 'se vuelve a preguntar hasta que no queden', 'm')),
        code: 'mientras (queden platos) {\n  lavar un plato\n}\n\npara cada número de 1 a 10 {\n  mostrar el número\n}' },
      { t: 'Combinar decisiones y repeticiones', p: 'Los algoritmos reales mezclan las dos cosas. Por ejemplo, para encontrar el mayor de una lista: recorrés todos los elementos (bucle) y, en cada uno, preguntás si es mayor que el mejor encontrado hasta ahora (condicional).', code: 'mayor = primer elemento de la lista\npara cada elemento de la lista {\n  si (elemento > mayor) {\n    mayor = elemento\n  }\n}' },
      { t: 'Pensar antes de programar', p: 'Un diagrama de flujo o una lista de pasos en papel te ayuda a ver el camino completo y a detectar casos olvidados (¿qué pasa si la lista está vacía? ¿y si la contraseña es incorrecta tres veces?). Los programadores con experiencia lo hacen mucho.' }
    ],
    errores: ['Olvidar el caso "si no": ¿qué pasa cuando la condición es falsa?', 'Confundir Y con O al combinar condiciones.', 'Crear un bucle cuya condición nunca cambia (infinito).', 'Equivocarse por uno: repetir 9 o 11 veces en lugar de 10.'],
    probalo: 'Dibujá un diagrama de flujo (rectángulos, rombos y flechas) para "preparar el desayuno": incluí al menos una decisión (¿hay leche?) y una repetición (revolver hasta que se disuelva).',
    recordar: 'El condicional decide, el bucle repite, y todo bucle necesita algo que lo termine.'
  };

  /* ---------- 4 · Funciones y errores ---------- */
  L['fund-funciones'] = {
    resumen: 'Una función es una receta con nombre: recibe ingredientes, hace una tarea y devuelve un resultado. Y cuando algo sale mal, hay formas ordenadas de encontrar el error.',
    secciones: [
      { t: 'Qué es una función', p: ['Una función es un bloque de código con nombre que hace una tarea. La escribís una vez y la usás todas las veces que quieras, simplemente llamándola por su nombre.', 'Sirve para no repetir código, para que el programa se lea mejor y para que, si hay un error, lo arregles en un solo lugar.'] },
      { t: 'Entrada, proceso y salida', p: 'Una función recibe datos de entrada (parámetros), los procesa y devuelve un resultado (retorno). Como una máquina: ponés algo, hace su trabajo y sale otra cosa.',
        dibujo: svg(340, 100, 'Una máquina llamada doble: entra 5, sale 10',
          text(24, 52, 'Entrada', 'm') + box(60, 28, 40, 40, '5') + arrow(100, 48, 130, 48) + box(130, 20, 90, 56, 'función\ndoble', 'b') + arrow(220, 48, 250, 48) + box(250, 28, 44, 40, '10', 'g') + text(318, 52, 'Salida', 'm')),
        code: 'función doble(n) {\n  devolver n * 2\n}\n\ndoble(5)    // 10\ndoble(21)   // 42' },
      { t: 'Mostrar no es lo mismo que devolver', p: 'Una función puede mostrar algo en pantalla o puede devolver un valor para que otra parte del programa lo use. Devolver es más flexible: el resultado se puede guardar, sumar con otra cosa o pasar a otra función.' },
      { t: 'Tipos de errores', p: 'No todos los errores son iguales. Distinguirlos ayuda a saber dónde buscar:', lista: ['Sintaxis: rompiste una regla del lenguaje (falta una coma o un paréntesis). El programa ni arranca y suele decirte la línea.', 'Ejecución (excepción): el programa arranca, pero falla en un momento (dividir por cero, abrir un archivo que no existe).', 'Lógica: el programa corre sin quejarse, pero el resultado es incorrecto. Son los más difíciles porque nadie avisa.'] },
      { t: 'Excepciones: atrapar el error', p: 'Muchos lenguajes permiten "intentar" una acción y definir qué hacer si falla, para que el programa no se caiga.', code: 'intentar {\n  leer el archivo\n} si falla {\n  mostrar "No se encontró el archivo"\n}' },
      { t: 'Cómo depurar con método', p: 'Depurar (debug) es encontrar la causa de un error. Un método sencillo:', lista: ['1. Reproducilo: ¿qué hiciste para que falle?', '2. Leé el mensaje de error completo: suele decir el archivo y la línea.', '3. Observá los valores de las variables paso a paso (imprimiéndolos o con un depurador).', '4. Cambiá una sola cosa por vez.', '5. Probá de nuevo para confirmar que quedó arreglado.'] }
    ],
    errores: ['Cambiar cosas al azar hasta que "ande".', 'No leer el mensaje de error.', 'Escribir una función enorme que hace diez cosas en lugar de varias chicas.', 'Confundir mostrar un valor con devolverlo.', 'Dar por sabido que el dato de entrada siempre va a ser correcto.'],
    probalo: 'Inventá en papel una función llamada promedio que reciba tres notas y devuelva su promedio. Escribí el paso a paso con un ejemplo: promedio(6, 8, 10). ¿Qué devuelve?',
    recordar: 'Las funciones evitan repetir y se piensan como entrada → proceso → salida; para depurar, reproducí, leé el error y cambiá una cosa por vez.'
  };

  /* ---------- 5 · Internet y la web ---------- */
  L['fund-web'] = {
    resumen: 'Cada vez que abrís una página, tu dispositivo (cliente) le hace un pedido a otra computadora (servidor) que te contesta. Todo internet funciona con esa conversación.',
    secciones: [
      { t: 'Cliente y servidor', p: ['El cliente es quien pide: tu navegador o una app del celular. El servidor es una computadora que está siempre encendida y conectada, esperando pedidos para contestarlos con una página, una imagen o datos.', 'Es como un bar: vos (cliente) pedís un café y la barra (servidor) lo prepara y te lo entrega.'],
        dibujo: svg(340, 130, 'El cliente envía un pedido (request) al servidor y el servidor devuelve una respuesta (response)',
          box(2, 36, 100, 56, 'Cliente\n(navegador)') + box(238, 36, 100, 56, 'Servidor\n(otra compu)', 'b') +
          arrow(102, 52, 238, 52, 'Pedido (request)', 170, 44) + arrow(238, 78, 102, 78, 'Respuesta (response)', 170, 100) + text(170, 122, 'Siempre empieza el cliente', 'm')) },
      { t: 'Dirección: URL, IP y DNS', p: 'Para pedir algo hay que saber dónde está. Una URL es la dirección completa (https://ejemplo.com/productos). Cada servidor tiene una dirección numérica llamada IP. Como nadie recuerda números, el DNS funciona como una agenda: traduce "ejemplo.com" al IP correspondiente.', code: 'https://ejemplo.com/productos\n└─┬─┘ └───┬─────┘ └───┬────┘\n  │       │           └ qué recurso pedir\n  │       └ en qué servidor está\n  └ cómo conectarse (https = cifrado)' },
      { t: 'HTTP: el idioma del pedido', p: 'HTTP son las reglas con las que se arman los pedidos y las respuestas. El pedido lleva un verbo que dice qué querés hacer:', lista: ['GET: leer o pedir información.', 'POST: enviar datos para crear algo (un registro, un comentario).', 'PUT / PATCH: modificar algo que ya existe.', 'DELETE: borrar.'] },
      { t: 'Códigos de respuesta', p: 'El servidor siempre contesta con un número que resume cómo salió:', lista: ['200: todo bien.', '301/302: lo que buscás se movió.', '404: no se encontró lo que pediste.', '401/403: no estás identificado / no tenés permiso.', '500: se rompió algo en el servidor.'], nota: 'La primera cifra ayuda: 2xx salió bien, 4xx el error es del pedido, 5xx el error es del servidor.' },
      { t: 'Qué recibe el navegador', p: 'Lo que llega es un conjunto de archivos que el navegador interpreta. Tres lenguajes trabajan juntos:', lista: ['HTML: la estructura y el contenido (títulos, párrafos, botones).', 'CSS: el aspecto (colores, tamaños, posición).', 'JavaScript: el comportamiento (qué pasa al hacer clic).'] },
      { t: 'Qué pasa cuando abrís una página', p: 'Escribís la dirección; el DNS averigua dónde está el servidor; el navegador le hace el pedido; el servidor busca lo necesario (a veces en una base de datos) y responde; el navegador junta HTML, CSS y JavaScript y dibuja la página. Todo en menos de un segundo.' }
    ],
    errores: ['Creer que "internet" y "la web" son lo mismo (la web es solo una parte).', 'Pensar que el servidor es una máquina misteriosa: es una computadora como cualquier otra.', 'Confundir un error 404 (no existe) con un 500 (falló el servidor).', 'No notar si una página usa http (sin cifrar) o https.'],
    probalo: 'Abrí cualquier página en tu navegador, apretá F12 y elegí la pestaña Red (Network). Recargá la página y mirá los pedidos que aparecen: ¿cuántos hay? ¿Qué código de respuesta tiene el primero?',
    recordar: 'El cliente pide, el servidor responde; el DNS ubica el servidor, HTTP define el pedido y el código dice cómo salió.'
  };

  /* ---------- 6 · APIs y JSON ---------- */
  L['fund-api'] = {
    resumen: 'Una API es la forma que tiene un programa de pedirle cosas a otro. Funciona como el mozo de un restaurante: vos pedís, la cocina trabaja y el mozo te trae el resultado.',
    secciones: [
      { t: 'La analogía del restaurante', p: ['En un restaurante no entrás a la cocina a buscar tu comida. Mirás el menú, se lo pedís al mozo, él se lo lleva al cocinero y te trae el plato.', 'En el mundo del software es igual: tu aplicación (el cliente) mira "el menú" de lo que puede pedir, le hace el pedido a la API y el servidor (la cocina) prepara la respuesta. No necesitás saber cómo se cocina.'],
        dibujo: svg(340, 150, 'Analogía: cliente pide al mozo (API), el mozo lleva el pedido a la cocina (servidor y base de datos) y trae el plato (respuesta)',
          box(2, 42, 72, 54, 'Cliente\n(tu app)') + box(140, 42, 66, 54, 'API\n(el mozo)', 'b') + box(272, 42, 66, 54, 'Servidor\ny datos', 'g') +
          arrow(74, 58, 140, 58, 'pedido', 107, 52) + arrow(206, 58, 272, 58, 'pedido', 239, 52) + arrow(272, 80, 206, 80) + arrow(140, 80, 74, 80, 'respuesta', 107, 100) +
          text(38, 22, 'Comensal', 'm') + text(173, 22, 'Mozo', 'm') + text(305, 22, 'Cocina', 'm') + text(170, 138, 'Quien pide nunca entra a la cocina', 'm')) },
      { t: 'Para qué sirven las APIs', p: 'Las usás todo el tiempo sin saberlo. Cuando una app muestra el clima, no lo mide: le pregunta a la API de un servicio meteorológico. Cuando pagás online, la tienda le pide a la API del banco que cobre. Los mapas, el login con Google y los chatbots también funcionan así.', lista: ['Permiten usar servicios de otros sin copiar su código.', 'Ocultan la complejidad interna.', 'Permiten que un mismo servidor atienda a una web, a una app y a otros programas.'] },
      { t: 'Endpoint, request y response', p: 'Un endpoint es una dirección concreta de la API a la que se le puede hacer un pedido (por ejemplo, /productos). El pedido se llama request: lleva un verbo (GET, POST…), la dirección y, a veces, datos. La respuesta se llama response: trae un código (200, 404…) y normalmente datos.', code: 'Pedido:    GET /productos/7\nRespuesta: 200 OK\n           { "id": 7, "nombre": "Mate", "precio": 4500 }' },
      { t: 'JSON: el formato de los datos', p: 'Las APIs intercambian datos en JSON, un formato de texto simple con pares clave y valor. Es fácil de leer para las personas y casi todos los lenguajes lo entienden. Se ve igual que un objeto:', code: '{\n  "id": 7,\n  "nombre": "Mate",\n  "precio": 4500,\n  "disponible": true,\n  "colores": ["rojo", "azul"]\n}' },
      { t: 'REST: ordenar la API', p: 'REST es una forma muy usada de diseñar APIs: cada cosa (usuario, producto, pedido) es un recurso con su dirección, y el verbo dice la acción. Así, /productos es la colección, /productos/7 es uno en particular, y GET lo lee, POST crea, PUT lo cambia y DELETE lo borra.' },
      { t: 'Claves y límites', p: 'Muchas APIs piden una API key: un código que te identifica. Sirve para saber quién consulta y para limitar el uso. Es como una llave y tiene que mantenerse en secreto: nunca la subas a un repositorio público.' }
    ],
    errores: ['Creer que una API es un programa o una página: es un conjunto de reglas para comunicarse.', 'Confundir la API (el mozo) con la base de datos (la despensa).', 'Subir una API key a un repositorio público.', 'Armar URLs con verbos (/borrarUsuario) en lugar de usar DELETE sobre el recurso.'],
    probalo: 'Pensá en tres aplicaciones de tu celular (clima, mapas, delivery) y escribí qué datos crees que le piden a una API y a qué servicio. ¿Qué enviaría la app y qué recibiría de vuelta?',
    recordar: 'Una API es el mozo entre dos programas: recibe el pedido (request), lo lleva al servidor y trae la respuesta (response), casi siempre en JSON.'
  };

  /* ---------- 7 · Bases de datos ---------- */
  L['fund-bd'] = {
    resumen: 'Una base de datos es la memoria permanente de una aplicación: guarda información ordenada en tablas para poder buscarla, cambiarla y protegerla.',
    secciones: [
      { t: 'Por qué hace falta', p: ['Las variables de un programa desaparecen cuando se cierra. Si una tienda quiere recordar los pedidos de ayer, los tiene que guardar en un lugar permanente: una base de datos.', 'Una base de datos además permite buscar rápido entre millones de registros y evitar que dos personas se pisen al modificar lo mismo.'] },
      { t: 'Tablas, filas y columnas', p: 'En las bases relacionales (las más comunes) los datos viven en tablas, parecidas a una planilla. Cada columna es un dato (nombre, edad) y cada fila es un registro completo (un cliente).',
        dibujo: svg(340, 130, 'Tabla clientes con columnas id, nombre y ciudad y tres filas',
          '<rect class="dg-box" x="30" y="12" width="280" height="30" rx="4"/>' + text(70, 32, 'id', 'm') + text(170, 32, 'nombre', 'm') + text(260, 32, 'ciudad', 'm') +
          '<rect class="dg-box" x="30" y="42" width="280" height="26"/>' + text(70, 60, '1') + text(170, 60, 'Ana') + text(260, 60, 'Rosario') +
          '<rect class="dg-box" x="30" y="68" width="280" height="26"/>' + text(70, 86, '2') + text(170, 86, 'Luis') + text(260, 86, 'Salta') +
          '<rect class="dg-box" x="30" y="94" width="280" height="26"/>' + text(70, 112, '3') + text(170, 112, 'Marta') + text(260, 112, 'Córdoba') + text(8, 26, '', 'm')) },
      { t: 'Clave primaria', p: 'Cada fila necesita algo que la identifique sin confusión. Eso es la clave primaria, casi siempre una columna id con un número distinto para cada registro. Con el nombre no alcanza: puede haber dos Anas.' },
      { t: 'Relaciones entre tablas', p: ['Los datos se reparten en tablas distintas para no repetir información. Los pedidos no copian los datos del cliente: guardan solo su id. Esa columna que apunta a otra tabla se llama clave foránea.', 'Para juntar los datos de las dos tablas se usa un JOIN (lo vas a practicar en la ruta de SQL).'], code: 'clientes: id | nombre\n          1  | Ana\n\npedidos:  id | cliente_id | total\n          10 | 1          | 4500   ← apunta al cliente 1' },
      { t: 'SQL: preguntarle a la base', p: 'SQL es el lenguaje para hablar con las bases relacionales. Estas son las cuatro operaciones básicas (conocidas como CRUD):', lista: ['SELECT: leer datos.', 'INSERT: agregar filas.', 'UPDATE: modificar filas.', 'DELETE: borrar filas.'], code: 'SELECT nombre FROM clientes WHERE ciudad = \'Rosario\';' },
      { t: 'Relacionales y NoSQL', p: 'Las bases relacionales (PostgreSQL, MySQL) son ideales cuando los datos están muy conectados y hay que mantenerlos consistentes. Las NoSQL (como MongoDB) guardan documentos flexibles y se usan para otros casos: mucho volumen o datos sin estructura fija. No hay una mejor: depende del problema.' }
    ],
    errores: ['Usar el nombre como identificador en lugar de un id único.', 'Repetir los mismos datos en muchas tablas en vez de relacionarlas.', 'Borrar sin condición: un DELETE sin WHERE borra todo.', 'Creer que una base de datos es una planilla de Excel (se parecen, pero una base maneja concurrencia, seguridad y volumen).'],
    probalo: 'Diseñá en papel una tabla "libros" con cuatro columnas y tres filas inventadas. ¿Cuál sería la clave primaria? Después imaginá una segunda tabla "prestamos": ¿qué columna usaría para apuntar al libro?',
    recordar: 'Las tablas guardan filas, cada fila se identifica con una clave primaria, las tablas se relacionan con claves foráneas y SQL permite consultarlas.'
  };

  /* ---------- 8 · Objetos y clases ---------- */
  L['fund-oop'] = {
    resumen: 'La programación orientada a objetos organiza el código como cosas del mundo real: una clase es el molde y los objetos son las unidades concretas que se fabrican con ese molde.',
    secciones: [
      { t: 'Clase: el molde', p: ['Una clase describe cómo es una cosa: qué datos tiene y qué sabe hacer. Es el plano de una casa, el molde de las masitas, la ficha en blanco de un formulario.', 'La clase no es una cosa concreta: es la descripción para fabricar muchas.'] },
      { t: 'Objeto: la cosa concreta', p: 'Cada objeto se crea a partir de la clase y tiene sus propios valores. Se dice que es una instancia de la clase. Con una sola clase Auto podés tener un auto rojo y otro azul, con velocidades distintas.',
        dibujo: svg(340, 150, 'Una clase Auto (molde) de la que salen dos objetos: un auto rojo y un auto azul',
          box(100, 8, 140, 48, 'Clase Auto\ncolor, velocidad', 'b') + arrow(140, 56, 80, 92) + arrow(200, 56, 260, 92) +
          box(14, 92, 130, 48, 'miAuto\ncolor = rojo', 'g') + box(196, 92, 130, 48, 'tuAuto\ncolor = azul', 'g')) },
      { t: 'Atributos y métodos', p: 'Los atributos son los datos del objeto (color, velocidad, saldo). Los métodos son lo que sabe hacer (acelerar, frenar, depositar). Los métodos trabajan con los atributos del propio objeto.', code: 'clase Cuenta {\n  saldo = 0                  // atributo\n  depositar(monto) {          // método\n    saldo = saldo + monto\n  }\n}\n\nmiCuenta = nueva Cuenta()\nmiCuenta.depositar(100)' },
      { t: 'Encapsulamiento', p: 'El objeto protege sus datos internos: desde afuera solo se puede cambiar el saldo a través de sus métodos, que pueden validar (por ejemplo, rechazar montos negativos). Así los errores no se cuelan por cualquier lado.' },
      { t: 'Herencia', p: 'Una clase hija toma lo de una clase padre y le agrega lo suyo. Si Perro y Gato heredan de Animal, ambos tienen nombre y edad sin volver a escribirlo. Solo se usa cuando existe una relación de "es un": un perro es un animal.' },
      { t: 'Polimorfismo y composición', p: ['Polimorfismo: objetos distintos responden de manera propia al mismo mensaje. Perro y Gato tienen hacerSonido(), pero cada uno suena diferente.', 'Cuando la relación no es "es un" sino "tiene un" (un auto tiene un motor), se usa composición: un objeto guarda a otro dentro. Suele ser más flexible que heredar.'] }
    ],
    errores: ['Confundir la clase (el molde) con el objeto (la cosa).', 'Heredar solo para reutilizar código, aunque no exista una relación "es un".', 'Dejar todos los datos accesibles desde cualquier parte del programa.', 'Crear clases enormes que hacen de todo.'],
    probalo: 'Elegí algo que conozcas bien (un celular, una materia, una mascota). Escribí qué atributos tendría su clase y tres métodos. Después inventá dos objetos concretos con valores distintos.',
    recordar: 'La clase es el molde, el objeto es la cosa; los atributos son datos, los métodos son acciones, y la herencia solo se usa para relaciones "es un".'
  };

  /* ---------- 9 · Herramientas ---------- */
  L['fund-herr'] = {
    resumen: 'Un programador no escribe solo código: usa un editor, una terminal, Git para guardar la historia y librerías para no reinventar lo que otros ya resolvieron.',
    secciones: [
      { t: 'Editor e IDE', p: 'El editor de código es el programa donde escribís. Los IDE (como IntelliJ para Java o VS Code con extensiones) suman ayudas: completan lo que escribís, marcan errores antes de ejecutar, permiten correr el programa y encontrar fallas paso a paso.' },
      { t: 'La terminal', p: 'La terminal (o consola) es una ventana donde le das órdenes a la computadora con texto en vez de con el mouse. Parece intimidante, pero se usa para pocas cosas muy repetidas: ejecutar programas, instalar paquetes y trabajar con Git.', code: 'cd proyectos        # entrar a una carpeta\nls                  # ver qué hay adentro\nnode app.js         # ejecutar un programa' },
      { t: 'Git: la historia de tu proyecto', p: ['Git guarda cada versión de tu proyecto. Cada punto guardado se llama commit y lleva un mensaje que explica el cambio. Podés volver a cualquier versión anterior, ver qué cambió y quién lo hizo.', 'Las ramas (branches) permiten probar una idea sin tocar la versión que funciona; si sale bien, se unen (merge).'],
        dibujo: svg(340, 120, 'Línea de commits de la rama principal y una rama paralela que se une de nuevo',
          '<line class="dg-a" x1="20" y1="40" x2="320" y2="40"/>' + circle(40, 40, 11, 'C1') + circle(120, 40, 11, 'C2') + circle(280, 40, 11, 'C5') +
          '<polyline class="dg-a" points="120,51 150,90 190,90"/>' + '<line class="dg-a" x1="190" y1="90" x2="230" y2="90"/>' + '<polyline class="dg-a" points="230,90 270,51"/>' +
          circle(165, 90, 11, 'C3', 'g') + circle(215, 90, 11, 'C4', 'g') + text(170, 25, 'rama principal (main)', 'm') + text(190, 114, 'rama de prueba', 'm')) },
      { t: 'Repositorio y GitHub', p: 'Un repositorio es la carpeta del proyecto con toda su historia. GitHub es un sitio que guarda repositorios en la nube: sirve de copia de seguridad, permite compartir y colaborar con otras personas, y hasta publicar páginas gratis.', code: 'git add .                      # preparo los cambios\ngit commit -m "Agrego el login" # los guardo con un mensaje\ngit push                       # los subo a GitHub' },
      { t: 'Librerías y frameworks', p: 'Casi nadie programa todo desde cero. Una librería es un conjunto de funciones ya hechas que usás cuando las necesitás (por ejemplo, para manejar fechas). Un framework es más grande: define la estructura de tu aplicación y vos completás las partes (Spring en Java, React en JavaScript).' },
      { t: 'Gestores de paquetes', p: 'Para instalar librerías se usa un gestor de paquetes: npm (JavaScript), pip (Python) o Maven (Java). Anotan en un archivo (package.json, requirements.txt, pom.xml) qué librerías y versiones necesita el proyecto, así otra persona puede instalar lo mismo con un solo comando.' }
    ],
    errores: ['Guardar versiones copiando carpetas ("proyecto_final_v2_ahora_si") en lugar de usar Git.', 'Hacer commits enormes con mensajes como "cambios".', 'Subir contraseñas o claves a GitHub.', 'Instalar librerías sin saber para qué sirven.', 'Evitar la terminal por miedo: se aprende con cinco comandos.'],
    probalo: 'Creá una cuenta gratis en GitHub (si no la tenés) y un repositorio de prueba. Subí un archivo de texto desde la web y mirá cómo queda guardado como un commit con su mensaje.',
    recordar: 'El IDE ayuda a escribir, la terminal ejecuta órdenes, Git guarda la historia y las librerías evitan reinventar la rueda.'
  };

  /* ---------- 10 · Cómo se arma una aplicación ---------- */
  L['fund-arq'] = {
    resumen: 'Una aplicación real tiene varias partes que se reparten el trabajo: lo que ves (frontend), lo que decide (backend) y donde se guarda todo (base de datos).',
    secciones: [
      { t: 'Frontend y backend', p: ['El frontend es lo que se ve y se toca: pantallas, botones, formularios. Corre en el dispositivo de la persona (navegador o celular).', 'El backend corre en el servidor, donde nadie lo ve: aplica las reglas del negocio, controla la seguridad y habla con la base de datos. Los dos se comunican por una API.'],
        dibujo: svg(340, 190, 'Tres capas: frontend, backend con su API, y la base de datos, conectadas con flechas',
          box(60, 6, 220, 44, 'FRONTEND\nlo que ves (pantallas)') + arrow(170, 50, 170, 72, 'API / JSON', 214, 66) +
          box(60, 72, 220, 44, 'BACKEND\nreglas y seguridad', 'b') + arrow(170, 116, 170, 138, 'SQL', 192, 132) +
          box(60, 138, 220, 44, 'BASE DE DATOS\nlos datos guardados', 'g')) },
      { t: 'Qué va en cada lado', p: 'Una regla de oro: todo lo que corre en el dispositivo del usuario puede ser manipulado. Por eso el frontend sirve para mostrar y mejorar la experiencia, pero las validaciones importantes (¿puede comprar esto? ¿tiene saldo?) siempre se repiten en el backend.' },
      { t: 'Arquitectura en capas', p: 'Dentro del backend también se separa por responsabilidades. Cada capa solo se relaciona con la de abajo:', lista: ['Controlador: recibe el pedido y arma la respuesta.', 'Servicio: contiene las reglas de negocio.', 'Repositorio: lee y escribe en la base de datos.'], nota: 'Separar así permite cambiar la base de datos sin tocar las reglas, y probar cada parte por separado.' },
      { t: 'El patrón MVC', p: 'MVC es una forma clásica de organizar una aplicación: el Modelo guarda los datos y reglas, la Vista muestra la información y el Controlador recibe lo que hace el usuario y coordina a los otros dos. Muchos frameworks lo usan o lo adaptan.' },
      { t: 'Monolito y microservicios', p: 'Un monolito es una sola aplicación que hace todo. Los microservicios son muchas aplicaciones chicas que se comunican entre sí, cada una con una tarea. Los microservicios ayudan a equipos grandes pero agregan mucha complejidad: lo recomendable es empezar con un monolito ordenado y dividirlo recién si hace falta.' },
      { t: 'Caché y escalabilidad', p: 'Si una consulta se repite mucho, se guarda su resultado en un caché (una memoria rápida) para no recalcularla. Y si un solo servidor no alcanza, se escala: horizontalmente (sumando más servidores que se reparten el trabajo) o verticalmente (una máquina más potente).' }
    ],
    errores: ['Confiar solo en las validaciones del frontend.', 'Mezclar reglas de negocio con el código que habla con la base de datos.', 'Adoptar microservicios en un proyecto chico "porque está de moda".', 'Olvidar que el frontend y el backend se comunican con un contrato (la API) que hay que respetar.'],
    probalo: 'Elegí una app que uses a diario (delivery, banco, red social). Dibujá en papel qué parte es frontend, qué cosas imaginás que hace el backend y qué datos guardaría la base. ¿Dónde pondrías la regla "no se puede pedir sin dirección"?',
    recordar: 'Frontend muestra, backend decide, la base guarda; las reglas importantes siempre se validan en el servidor.'
  };

  /* ---------- 11 · Seguridad básica ---------- */
  L['fund-seg'] = {
    resumen: 'La seguridad no es un agregado final: se piensa desde el principio. Estas son las ideas que todo programador debe conocer para no exponer a sus usuarios.',
    secciones: [
      { t: 'Autenticación y autorización', p: 'Son dos preguntas distintas. Autenticación: ¿quién sos? (usuario y contraseña, huella, código por mensaje). Autorización: ¿qué podés hacer? (un usuario común no entra al panel de administración). Primero se identifica a la persona y después se decide su permiso.' },
      { t: 'Cómo se guardan las contraseñas', p: ['Nunca se guardan tal cual: si alguien roba la base de datos, tendría todas las claves. Se guarda un hash, el resultado de pasar la contraseña por una función matemática que no se puede revertir. Para login, se calcula el hash de lo que escribe la persona y se compara con el guardado.', 'Además se le agrega una "sal" (un dato aleatorio) para que dos personas con la misma contraseña no tengan el mismo hash. Algoritmos recomendados: bcrypt o argon2.'] },
      { t: 'Tokens: no mandar la contraseña en cada pedido', p: 'Cuando iniciás sesión, el servidor te entrega un token: un código firmado que prueba que ya te identificaste. En los pedidos siguientes lo enviás en lugar de la contraseña. Tiene fecha de vencimiento, así que si se filtra deja de servir.',
        dibujo: svg(340, 150, 'Login: el usuario envía usuario y contraseña, el servidor devuelve un token y luego el usuario lo usa en cada pedido',
          box(6, 40, 90, 60, 'Usuario') + box(244, 40, 90, 60, 'Servidor', 'b') +
          arrow(96, 54, 244, 54, '1. usuario + clave', 170, 46) + arrow(244, 72, 96, 72, '2. token', 170, 68) + arrow(96, 90, 244, 90, '3. pedido + token', 170, 108) + text(170, 140, 'La contraseña viaja una sola vez', 'm')) },
      { t: 'HTTPS: cifrar el viaje', p: 'HTTPS cifra todo lo que viaja entre tu navegador y el servidor. Sin él, cualquiera en la misma red (el wifi de un bar, por ejemplo) podría leer o modificar tus datos. Hoy es obligatorio para cualquier sitio con login o datos personales.' },
      { t: 'Ataques que se repiten', p: 'Hay ataques tan comunes que conviene tenerlos presentes desde el principio:', lista: ['Inyección SQL: el atacante escribe código SQL en un campo de texto. Se evita con consultas parametrizadas.', 'XSS: se inyecta un script en una página que ven otros usuarios. Se evita escapando todo lo que viene de usuarios.', 'Fuerza bruta: probar miles de contraseñas. Se limita con bloqueos temporales y contraseñas largas.', 'Phishing: engañar a la persona para que entregue su contraseña. Se combate con educación y verificación en dos pasos.'] },
      { t: 'Principios que protegen', p: 'Mínimo privilegio: cada persona y programa debe tener solo los permisos que necesita. Secretos fuera del código: claves y contraseñas van en variables de entorno, nunca en el repositorio. Si una clave se filtra, se revoca y se cambia de inmediato: borrar el archivo no alcanza porque el historial de Git la conserva.' }
    ],
    errores: ['Guardar contraseñas en texto plano o "cifradas" con una clave fija.', 'Armar consultas SQL pegando texto del usuario.', 'Subir claves de API a un repositorio público.', 'Confiar en que "nadie va a probar eso".', 'Mostrar errores técnicos completos a los usuarios.'],
    probalo: 'Entrá a un sitio que uses seguido y fijate si empieza con https y si ofrece verificación en dos pasos. Activala en una cuenta importante (correo o redes) y anotá cómo se siente.',
    recordar: 'Hash con sal para las contraseñas, HTTPS en todos lados, consultas parametrizadas, secretos fuera del código y permisos mínimos.'
  };

  /* ---------- 12 · Nube, despliegue y calidad ---------- */
  L['fund-nube'] = {
    resumen: 'Escribir el programa es la mitad del trabajo: falta publicarlo, mantenerlo funcionando y asegurarse de que cada cambio nuevo no rompa lo anterior.',
    secciones: [
      { t: 'Desplegar y la nube', p: ['Desplegar (deploy) es publicar tu aplicación en un servidor para que otras personas la usen desde internet.', 'No hace falta tener un servidor propio: "la nube" son computadoras de empresas como Amazon, Google o Microsoft que alquilás por el tiempo y la potencia que usás. También hay opciones gratuitas para páginas estáticas, como GitHub Pages.'] },
      { t: 'Ambientes', p: 'Una aplicación seria vive en varios ambientes, para no experimentar con los usuarios reales:', lista: ['Desarrollo: tu computadora, donde probás libremente.', 'Staging (pruebas): un ensayo general parecido a producción.', 'Producción: la versión real que usa la gente.'] },
      { t: 'Contenedores', p: 'El clásico "en mi computadora funciona" ocurre cuando el servidor tiene otras versiones o configuraciones. Un contenedor (Docker) empaqueta la aplicación junto con todo lo que necesita para correr, de modo que funciona igual en cualquier lado, como un contenedor de barco que se mueve sin abrir su contenido.' },
      { t: 'Pruebas automáticas', p: 'Las pruebas son código que verifica que otro código haga lo esperado. Se organizan en una pirámide: muchas pruebas unitarias (una función o clase aislada, muy rápidas), algunas de integración (varias piezas juntas) y pocas end-to-end (el recorrido completo de una persona usuaria).', code: 'prueba: sumar(2, 2) debe devolver 4\nprueba: sumar(-1, 1) debe devolver 0' },
      { t: 'CI/CD: automatizar el camino', p: 'La integración continua (CI) hace que cada cambio subido al repositorio se pruebe y compile automáticamente. La entrega continua (CD) lo publica solo si todo salió bien. Así se detectan los errores en minutos y no cuando los descubre un usuario.',
        dibujo: svg(340, 120, 'Pipeline: código, pruebas, build, deploy, monitoreo',
          box(2, 36, 58, 44, 'Código') + arrow(60, 58, 70, 58) + box(70, 36, 58, 44, 'Pruebas') + arrow(128, 58, 138, 58) + box(138, 36, 58, 44, 'Build') + arrow(196, 58, 206, 58) + box(206, 36, 58, 44, 'Deploy', 'g') + arrow(264, 58, 274, 58) + box(274, 36, 62, 44, 'Monitor', 'b') + text(170, 106, 'Si una etapa falla, el cambio no avanza', 'm')) },
      { t: 'Monitorear y registrar', p: 'Una vez publicada, hay que enterarse si algo falla antes de que se quejen. Los logs (registros de lo que pasó) y las alertas permiten ver errores y lentitud. Un buen backend deja registros claros, pero nunca guarda contraseñas ni datos privados en ellos.' }
    ],
    errores: ['Subir cambios directo a producción sin probar.', 'No tener pruebas y depender de la memoria.', 'Tener la configuración de producción distinta de la de pruebas.', 'No saber que algo falla hasta que avisa un usuario.', 'Guardar datos sensibles en los logs.'],
    probalo: 'Publicá una página simple gratis con GitHub Pages (o mirá la de esta misma app): ¿qué pasos tuviste que dar para que otra persona la vea con una dirección web?',
    recordar: 'Desplegar es publicar; los contenedores igualan los ambientes, las pruebas protegen cada cambio y CI/CD automatiza el camino hasta el usuario.'
  };

  /* ---------- 13 · Algoritmos y estructuras ---------- */
  L['fund-algo'] = {
    resumen: 'Las estructuras de datos son formas de organizar la información y los algoritmos son formas de trabajar con ella. Elegir bien marca la diferencia entre un programa rápido y uno que se cuelga.',
    secciones: [
      { t: 'Pila y cola', p: 'Son dos formas de ordenar los elementos según cómo entran y salen:', lista: ['Pila (stack): el último que entra es el primero que sale (LIFO), como una pila de platos. Se usa en el botón "deshacer".', 'Cola (queue): el primero que entra es el primero que sale (FIFO), como la fila del supermercado. Se usa para tareas pendientes.'],
        dibujo: svg(340, 150, 'A la izquierda una pila de tres elementos con entrada y salida por arriba; a la derecha una cola con entrada por la derecha y salida por la izquierda',
          text(70, 14, 'PILA (LIFO)', 'm') + box(30, 102, 80, 24, 'A') + box(30, 78, 80, 24, 'B') + box(30, 54, 80, 24, 'C', 'g') + arrow(70, 22, 70, 52) + text(122, 70, 'entra y sale\npor arriba', 'm l') +
          text(260, 14, 'COLA (FIFO)', 'm') + box(190, 70, 36, 30, 'A', 'g') + box(228, 70, 36, 30, 'B') + box(266, 70, 36, 30, 'C') + arrow(190, 118, 190, 102) + text(190, 134, 'sale', 'm') + arrow(302, 118, 302, 102) + text(302, 134, 'entra', 'm')) },
      { t: 'Árboles', p: 'Un árbol es una estructura jerárquica: un nodo raíz con hijos, que a su vez tienen hijos. Las carpetas de tu computadora forman un árbol, y el código HTML de una página también. Son muy usados para buscar y ordenar rápido.' },
      { t: 'Tablas hash (diccionarios)', p: 'Un diccionario guarda pares clave y valor y encuentra un valor casi al instante a partir de su clave, sin recorrer todo. Usa una función hash que convierte la clave en una posición. Es una de las estructuras más usadas.' },
      { t: 'Recursión', p: ['Una función es recursiva cuando se llama a sí misma para resolver una versión más pequeña del mismo problema. Es como las muñecas rusas: abrís una y adentro hay otra igual, pero más chica, hasta llegar a la última.', 'Siempre necesita un caso base que corte las llamadas; si no, se llama infinitas veces y el programa falla.'], code: 'función factorial(n) {\n  si (n == 0) devolver 1          // caso base\n  devolver n * factorial(n - 1)   // se llama a sí misma\n}\nfactorial(4)   // 4 * 3 * 2 * 1 = 24' },
      { t: 'Eficiencia: Big O', p: 'No alcanza con que un algoritmo funcione: importa cuánto tarda cuando los datos crecen. La notación Big O describe ese crecimiento:', lista: ['O(1): constante. Tarda lo mismo con 10 datos que con un millón (leer una posición de una lista).', 'O(log n): crece muy despacio (búsqueda binaria: se descarta la mitad en cada paso).', 'O(n): crece en proporción a los datos (recorrer la lista una vez).', 'O(n²): crece muy rápido (comparar cada elemento con todos los demás).'] },
      { t: 'Búsqueda lineal y binaria', p: 'Si buscás un nombre en una lista desordenada, tenés que revisar uno por uno: O(n). Si la lista está ordenada, podés abrir por la mitad, decidir de qué lado está y repetir: así con 1.000.000 de elementos alcanzan unos 20 pasos. Por eso ordenar y elegir la estructura correcta importa tanto.' }
    ],
    errores: ['Olvidar el caso base en una función recursiva.', 'Usar una lista cuando un diccionario encontraría el dato al instante.', 'Optimizar sin medir: primero que funcione, después que sea rápido.', 'Creer que Big O mide segundos: mide cómo crece el costo.'],
    probalo: 'Con un mazo de cartas (o papelitos numerados) ordenado, probá encontrar un número abriendo siempre por la mitad. ¿En cuántos pasos lo encontrás con 16 cartas? ¿Y recorriéndolas una por una en el peor caso?',
    recordar: 'Pila: último en entrar, primero en salir. Cola: primero en entrar, primero en salir. La recursión necesita caso base y Big O mide cómo crece el costo.'
  };
})();
