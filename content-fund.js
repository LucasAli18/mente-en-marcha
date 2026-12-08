/* Mente en Marcha — Ruta "Fundamentos": programación desde cero, de lo más conocido a lo más difícil.
   Sin código que ejecutar: conceptos, vocabulario y dibujos. Las lecciones están en lecciones-fund.js. */
(function () {
  var M = window.MENTE;

  M.temas[0].rutas.unshift({
    id: 'fund', nombre: 'Fundamentos (desde cero)', icono: '🧭',
    desc: 'Si recién empezás: qué es programar, qué es una API, un servidor, una base de datos… Con dibujos y palabras simples, de lo más conocido a lo más difícil.',
    niveles: [
      { id: 'basico', nombre: 'Básico', subs: [
        { id: 'fund-programar', nombre: '¿Qué es programar?', icono: '💡', intro: 'Programa, algoritmo, código y lenguaje: las palabras de partida.' },
        { id: 'fund-datos', nombre: 'Datos y variables', icono: '📦', intro: 'Cómo guarda información un programa.' },
        { id: 'fund-control', nombre: 'Decisiones y repeticiones', icono: '🔀', intro: 'Condicionales, bucles y diagramas de flujo.' },
        { id: 'fund-funciones', nombre: 'Funciones y errores', icono: '⚙️', intro: 'Bloques reutilizables y qué hacer cuando algo falla.' }
      ] },
      { id: 'intermedio', nombre: 'Intermedio', subs: [
        { id: 'fund-web', nombre: 'Internet y la web', icono: '🌐', intro: 'Cliente, servidor, URL, HTTP: cómo viaja una página.' },
        { id: 'fund-api', nombre: 'APIs y JSON', icono: '🍽️', intro: 'Qué es una API, con el ejemplo del restaurante.' },
        { id: 'fund-bd', nombre: 'Bases de datos', icono: '🗄️', intro: 'Tablas, filas, claves y SQL.' },
        { id: 'fund-oop', nombre: 'Objetos y clases', icono: '🧱', intro: 'El molde y las cosas que se fabrican con él.' },
        { id: 'fund-herr', nombre: 'Herramientas del programador', icono: '🧰', intro: 'Terminal, editor, Git, librerías y frameworks.' }
      ] },
      { id: 'experto', nombre: 'Experto', subs: [
        { id: 'fund-arq', nombre: 'Cómo se arma una aplicación', icono: '🏗️', intro: 'Frontend, backend, capas y arquitecturas.' },
        { id: 'fund-seg', nombre: 'Seguridad básica', icono: '🔐', intro: 'Contraseñas, tokens, HTTPS y ataques comunes.' },
        { id: 'fund-nube', nombre: 'Nube, despliegue y calidad', icono: '☁️', intro: 'Deploy, contenedores, CI/CD y pruebas.' },
        { id: 'fund-algo', nombre: 'Algoritmos y estructuras', icono: '🧠', intro: 'Pilas, colas, árboles, recursión y eficiencia.' }
      ] }
    ]
  });

  /* ---- ayudas para escribir ejercicios (la respuesta correcta se escribe primero; la app mezcla las opciones) ---- */
  var X = [];
  function T(id, sub, level, t, q, a) { X.push({ id: id, sub: sub, type: 'tarjeta', level: level, t: t, q: q, a: a }); }
  function D(id, sub, level, t, prompt, ok, bad, hint, explain) {
    X.push({ id: id, sub: sub, type: 'decidir', level: level, t: t, prompt: prompt, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function O(id, sub, level, t, prompt, lines, hint, explain) {
    X.push({ id: id, sub: sub, type: 'ordenar', level: level, t: t, prompt: prompt, lines: lines, hints: [hint], explain: explain });
  }

  /* ================= BÁSICO · ¿Qué es programar? ================= */
  var s = 'fund-programar';
  T('fp-01', s, 1, 'Qué es un programa', '¿Qué es un programa?', 'Una lista de instrucciones que una computadora sigue paso a paso para hacer una tarea: calcular, mostrar algo, guardar datos…');
  T('fp-02', s, 1, 'Qué es un algoritmo', '¿Qué es un algoritmo?', 'Los pasos ordenados para resolver un problema, sin importar el lenguaje. Una receta de cocina es un algoritmo.');
  D('fp-03', s, 1, 'Algoritmo en la vida diaria', '¿Cuál de estas cosas es un algoritmo?', 'Una receta con los pasos para preparar un mate', ['Una foto de un mate', 'El nombre de una marca de yerba', 'El color de la pava'], 'Buscá la que tiene pasos ordenados.', 'Un algoritmo es una secuencia de pasos que lleva a un resultado. La receta lo es; una foto, un nombre o un color no dicen qué hacer.');
  D('fp-04', s, 1, 'Código y lenguaje', '¿Qué es el "código fuente"?', 'El texto que escribe una persona, en un lenguaje de programación, con las instrucciones del programa', ['El número de serie de la computadora', 'La contraseña del programa', 'Un virus'], 'Es lo que escribe quien programa.', 'El código fuente son las instrucciones escritas en un lenguaje (Python, Java, JavaScript…). La computadora lo traduce para poder ejecutarlo.');
  T('fp-05', s, 2, 'Lenguaje de programación', '¿Qué es un lenguaje de programación?', 'Un idioma con reglas muy estrictas para escribir instrucciones que una computadora entienda. Hay muchos (Python, Java, JavaScript…) y cada uno sirve mejor para ciertas tareas.');
  D('fp-06', s, 2, 'Compilador e intérprete', '¿Qué hace un compilador o un intérprete?', 'Traduce el código que escribimos a algo que la computadora puede ejecutar', ['Corrige solo los errores de lógica', 'Hace copias de seguridad', 'Descarga programas de internet'], 'Piensá en un traductor.', 'La computadora no entiende Python ni Java directamente. El compilador traduce todo antes de ejecutar; el intérprete va traduciendo mientras ejecuta.');
  T('fp-07', s, 2, 'Qué es un bug', '¿Qué es un bug?', 'Un error en un programa que hace que falle o que haga algo distinto de lo esperado. Buscarlos y arreglarlos se llama depurar (debug).');
  O('fp-08', s, 2, 'Del problema al programa', 'Ordená las etapas para crear un programa.', ['Entender el problema', 'Pensar los pasos (el algoritmo)', 'Escribir el código', 'Ejecutarlo y probarlo', 'Corregir los errores'], 'Primero se piensa, después se escribe.', 'Antes de escribir código conviene entender el problema y pensar los pasos. Después se escribe, se prueba y se corrige.');
  D('fp-09', s, 3, 'La computadora hace lo que le decís', 'Tu programa hace algo distinto de lo que querías, sin mostrar ningún error. ¿Cuál es la causa más probable?', 'Las instrucciones están bien escritas, pero el algoritmo (la lógica) es incorrecto', ['La computadora se equivocó', 'El lenguaje no funciona hoy', 'Hay un virus en el teclado'], 'La computadora no interpreta intenciones: obedece al pie de la letra.', 'Un programa sin errores de sintaxis puede tener un error de lógica: hace exactamente lo que escribiste, pero no lo que querías. Son los bugs más difíciles de encontrar.');

  /* ================= BÁSICO · Datos y variables ================= */
  s = 'fund-datos';
  T('fd-01', s, 1, 'Qué es una variable', '¿Qué es una variable?', 'Una cajita con nombre donde el programa guarda un dato para usarlo después. El valor puede cambiar (por eso "variable").');
  T('fd-02', s, 1, 'Tipos de datos', '¿Cuáles son los tipos de datos más básicos?', 'Números (enteros y con decimales), texto (cadenas o strings) y verdadero/falso (booleanos).');
  D('fd-03', s, 1, 'Elegir el tipo', '¿De qué tipo es el dato "Lucas" (con comillas)?', 'Texto (string)', ['Número entero', 'Verdadero/falso', 'Lista'], 'Las comillas indican texto.', 'Todo lo que va entre comillas es texto, aunque parezca otra cosa: "25" es un texto, mientras que 25 es un número.');
  D('fd-04', s, 1, 'Booleano', '¿Cuál de estos valores es un booleano?', 'true', ['"true" entre comillas, como texto', '1.5', 'hola'], 'Un booleano solo tiene dos valores posibles.', 'Un booleano vale verdadero o falso (true / false), y sirve para responder preguntas de sí o no. Entre comillas sería un texto común.');
  T('fd-05', s, 2, 'Qué es una lista', '¿Qué es una lista (o array)?', 'Una colección ordenada de valores. Cada elemento tiene una posición, y en casi todos los lenguajes se empieza a contar desde 0.');
  D('fd-06', s, 2, 'Posiciones de una lista', 'En la lista ["a", "b", "c"], ¿en qué posición está "a" en la mayoría de los lenguajes?', 'En la posición 0', ['En la posición 1', 'En la posición 3', 'No tiene posición'], 'Programar cuenta desde cero.', 'Casi todos los lenguajes numeran las posiciones desde 0: "a" está en la 0, "b" en la 1 y "c" en la 2.');
  T('fd-07', s, 2, 'Objeto o diccionario', '¿Qué es un objeto (o diccionario)?', 'Una colección de datos con nombre: pares clave y valor. Por ejemplo, una persona con nombre = "Ana" y edad = 30.');
  D('fd-08', s, 2, 'Lista u objeto', 'Querés guardar los datos de UNA persona (nombre, edad, ciudad). ¿Qué estructura se adapta mejor?', 'Un objeto con clave y valor', ['Una lista de números', 'Un solo número', 'Un booleano'], 'Cada dato tiene un nombre propio.', 'Cuando cada dato tiene un nombre (nombre, edad, ciudad), conviene un objeto. Una lista es mejor para muchos elementos del mismo tipo.');
  D('fd-09', s, 3, 'Constante', '¿Qué es una constante?', 'Un valor con nombre que no cambia durante el programa', ['Una variable que cambia todo el tiempo', 'Un error del programa', 'Un tipo de bucle'], 'Lo opuesto a variable.', 'Una constante se define una vez y no se modifica (por ejemplo, IVA = 0.21). Usarlas evita números "mágicos" repetidos por todo el código.');

  /* ================= BÁSICO · Decisiones y repeticiones ================= */
  s = 'fund-control';
  T('fc-01', s, 1, 'Condicional', '¿Qué es un condicional (if)?', 'Una instrucción que ejecuta un bloque solo si se cumple una condición: "si llueve, llevo paraguas".');
  D('fc-02', s, 1, 'Cuándo usar un condicional', '¿En cuál de estos casos usarías un condicional?', 'Mostrar "Bienvenido" solo si la contraseña es correcta', ['Mostrar 100 veces el mismo saludo', 'Guardar un número', 'Apagar la computadora'], 'Buscá algo que depende de una condición.', 'Un condicional decide según una condición (¿es correcta la contraseña?). Repetir 100 veces sería un bucle.');
  T('fc-03', s, 1, 'Bucle', '¿Qué es un bucle?', 'Una forma de repetir instrucciones varias veces: una cantidad fija (for) o mientras se cumpla una condición (while).');
  D('fc-04', s, 2, 'for o while', 'Necesitás pedir una contraseña hasta que la persona acierte (no sabés cuántos intentos serán). ¿Qué bucle conviene?', 'while: repite mientras no acierte', ['for con exactamente 5 vueltas', 'Un condicional sin bucle', 'Una constante'], 'No sabés cuántas vueltas habrá.', 'while repite mientras una condición sea cierta, ideal cuando no se sabe cuántas veces. for se usa cuando la cantidad de vueltas es conocida.');
  D('fc-05', s, 2, 'Operador lógico', 'Un cine deja pasar si la persona tiene entrada Y es mayor de 13. ¿Qué operador lógico une las dos condiciones?', 'AND (y): deben cumplirse las dos', ['OR (o): alcanza con una', 'NOT (no): invierte una condición', 'Ninguno'], '"Y" exige las dos cosas a la vez.', 'AND solo da verdadero si las dos condiciones son verdaderas. OR da verdadero si alcanza con una, y NOT invierte el resultado.');
  O('fc-06', s, 2, 'Ordenar: un semáforo', 'Ordená los pasos de este algoritmo para cruzar la calle.', ['Llegar a la esquina', 'Mirar el semáforo', 'Si está en verde, cruzar', 'Si está en rojo, esperar y volver a mirar', 'Llegar a la otra vereda'], 'Primero mirar, después decidir.', 'El orden importa: mirás el semáforo antes de decidir. Fíjate que la espera usa una repetición: volver a mirar hasta que cambie.');
  D('fc-07', s, 3, 'Bucle infinito', '¿Qué es un bucle infinito?', 'Un bucle cuya condición nunca deja de cumplirse, y por eso no termina', ['Un bucle que termina muy rápido', 'Un bucle que no hace nada nunca', 'Un tipo de variable'], 'Piensá en una condición que nada cambia.', 'Si dentro del bucle nada modifica la condición, se repite para siempre y el programa se cuelga. Es uno de los errores más clásicos.');
  T('fc-08', s, 3, 'Diagrama de flujo', '¿Para qué sirve un diagrama de flujo?', 'Para dibujar un algoritmo: rectángulos para acciones, rombos para decisiones y flechas para el camino. Ayuda a pensar antes de escribir código.');

  /* ================= BÁSICO · Funciones y errores ================= */
  s = 'fund-funciones';
  T('ff-01', s, 1, 'Qué es una función', '¿Qué es una función?', 'Un bloque de código con nombre que recibe datos, hace una tarea y puede devolver un resultado. Se escribe una vez y se usa las veces que haga falta.');
  D('ff-02', s, 1, 'Parámetro y resultado', 'En la función doble(5) que devuelve 10, ¿cuál es el parámetro (la entrada)?', '5', ['10', 'doble', 'Ninguno'], 'Es el dato que le damos a la función.', 'El parámetro (o argumento) es lo que entra: 5. El resultado que devuelve es 10, y "doble" es el nombre de la función.');
  D('ff-03', s, 1, 'Para qué sirven', '¿Cuál es la principal ventaja de usar funciones?', 'No repetir código: se escribe una vez y se reutiliza', ['Que el programa sea más lento', 'Que el código sea imposible de leer', 'Evitar tener variables'], 'Piensá en la palabra "reutilizar".', 'Una función evita repetir el mismo código en varios lugares, y si hay que corregirlo, se cambia en un solo sitio.');
  T('ff-04', s, 2, 'Devolver (return)', '¿Qué significa que una función "devuelve" un valor?', 'Que entrega un resultado a quien la llamó para que lo use (guardarlo, mostrarlo o seguir calculando). Es distinto de mostrar algo en pantalla.');
  D('ff-05', s, 2, 'Tipos de error', 'Escribís una instrucción con una coma de menos y el programa ni arranca. ¿Qué tipo de error es?', 'Error de sintaxis (reglas del lenguaje mal escritas)', ['Error de lógica', 'Error de la computadora', 'Un virus'], 'El programa no llega ni a ejecutarse.', 'Los errores de sintaxis rompen las reglas de escritura del lenguaje y se detectan enseguida. Los de lógica no avisan: el programa corre, pero hace algo distinto de lo esperado.');
  T('ff-06', s, 2, 'Excepción', '¿Qué es una excepción?', 'Un error que aparece mientras el programa está corriendo (por ejemplo, dividir por cero o abrir un archivo que no existe). Se puede atrapar con try/catch para que el programa reaccione sin caerse.');
  D('ff-07', s, 3, 'Depurar', 'Un programa da un resultado incorrecto. ¿Qué es lo más efectivo para encontrar el error?', 'Seguir el programa paso a paso, mirando el valor de las variables', ['Cambiar líneas al azar hasta que funcione', 'Borrar todo y empezar de cero', 'Ignorar el problema'], 'Un método ordenado vale más que la suerte.', 'Depurar es observar qué pasa realmente: imprimir valores o usar un depurador paso a paso. Cambiar cosas al azar suele empeorar el problema.');
  O('ff-08', s, 3, 'Ordenar: arreglar un bug', 'Ordená los pasos para resolver un error.', ['Reproducir el error', 'Leer el mensaje de error', 'Ubicar la línea del problema', 'Corregir el código', 'Volver a probar'], 'Primero hay que poder repetir el error.', 'Un método ordenado: reproducir, leer el mensaje, ubicar, corregir y volver a probar para confirmar que quedó arreglado.');

  /* ================= INTERMEDIO · Internet y la web ================= */
  s = 'fund-web';
  T('fw-01', s, 1, 'Cliente y servidor', '¿Qué son el cliente y el servidor?', 'El cliente es quien pide (tu navegador, tu celular). El servidor es una computadora que está siempre encendida y responde esos pedidos con páginas o datos.');
  D('fw-02', s, 1, 'Quién es quién', 'Abrís una página web desde tu celular. ¿Quién es el cliente?', 'Tu celular (con su navegador)', ['La página web', 'El cable de internet', 'El servidor que la aloja'], 'El cliente es el que pide.', 'El cliente hace el pedido: tu navegador. El servidor es la computadora remota que tiene la página y te la envía.');
  T('fw-03', s, 1, 'URL', '¿Qué es una URL?', 'La dirección de algo en internet, por ejemplo https://ejemplo.com/productos. Dice cómo conectarse (https), a qué servidor (ejemplo.com) y qué recurso pedir (/productos).');
  T('fw-04', s, 2, 'DNS', '¿Qué es el DNS?', 'La "agenda de contactos" de internet: traduce un nombre fácil de recordar (ejemplo.com) a la dirección numérica (IP) del servidor.');
  D('fw-05', s, 2, 'HTTP', '¿Qué es HTTP?', 'El conjunto de reglas con el que el cliente pide y el servidor responde en la web', ['Un lenguaje para dibujar páginas', 'Un tipo de base de datos', 'Un antivirus'], 'Es un protocolo de comunicación.', 'HTTP define cómo se arman los pedidos (GET, POST…) y las respuestas (200, 404…). HTTPS es la versión cifrada, que protege lo que viaja.');
  D('fw-06', s, 2, 'HTML, CSS y JS', '¿Qué hace el CSS en una página?', 'Define el aspecto: colores, tamaños y posiciones', ['Guarda los datos de los usuarios', 'Define el contenido y la estructura', 'Hace que la página responda con lógica'], 'Pensá en "estilo".', 'HTML es la estructura, CSS el aspecto y JavaScript el comportamiento. Los tres trabajan juntos en el navegador.');
  D('fw-07', s, 2, 'Código 404', 'Entrás a una dirección y aparece "404". ¿Qué significa?', 'El servidor no encontró lo que pediste', ['Todo salió bien', 'El servidor se rompió', 'Te bloquearon la cuenta'], 'Es el código más famoso de los errores.', '404 significa "no encontrado". 200 es éxito y los 500 indican un fallo del servidor.');
  O('fw-08', s, 3, 'Ordenar: abrir una página', 'Ordená lo que pasa cuando escribís una dirección y apretás Enter.', ['Escribís la URL en el navegador', 'El DNS traduce el nombre a una dirección IP', 'El navegador envía el pedido (request) al servidor', 'El servidor prepara y envía la respuesta (response)', 'El navegador dibuja la página'], 'Antes de pedir, hay que saber dónde está el servidor.', 'Primero se averigua la dirección con el DNS, luego se hace el pedido, el servidor responde y recién ahí el navegador muestra la página.');
  D('fw-09', s, 3, 'GET y POST', 'Un formulario de registro envía datos nuevos al servidor. ¿Qué verbo HTTP corresponde?', 'POST (enviar datos para crear algo)', ['GET (solo leer)', 'DELETE (borrar)', 'Ninguno'], 'GET lee; otro verbo crea.', 'GET sirve para pedir información sin cambiar nada. POST envía datos para crear algo nuevo, como un usuario.');

  /* ================= INTERMEDIO · APIs y JSON ================= */
  s = 'fund-api';
  T('fa-01', s, 1, 'Qué es una API', '¿Qué es una API?', 'Es la "ventanilla" de un programa: define qué cosas se le pueden pedir y cómo. Como el mozo de un restaurante: vos pedís al mozo, la cocina trabaja y el mozo te trae el plato; nunca entrás a la cocina.');
  D('fa-02', s, 1, 'Analogía del restaurante', 'En la analogía del restaurante, ¿quién hace de API?', 'El mozo (recibe el pedido y trae la respuesta)', ['El cliente que come', 'El plato', 'La mesa'], 'Es el intermediario.', 'La API es el intermediario: recibe lo que pedís, se lo comunica a la cocina (el servidor) y te devuelve el resultado sin que veas cómo se prepara.');
  D('fa-03', s, 1, 'Un uso real', 'Una app del clima muestra la temperatura de tu ciudad. ¿Cómo la obtiene?', 'Le pide los datos a una API de un servicio meteorológico', ['Mide la temperatura con el celular', 'La inventa', 'La saca de un libro'], 'Otros programas ya tienen esos datos.', 'La app no mide el clima: consulta la API de un servicio que sí lo hace. Casi todas las apps combinan APIs de otros servicios (mapas, pagos, clima).');
  T('fa-04', s, 2, 'Endpoint', '¿Qué es un endpoint?', 'Una dirección concreta de una API a la que se le puede hacer un pedido. Por ejemplo, GET /productos devuelve la lista de productos.');
  T('fa-05', s, 2, 'Request y response', '¿Qué son request y response?', 'Request es el pedido que hace el cliente (verbo + dirección + datos opcionales). Response es la respuesta del servidor (un código como 200 o 404 + los datos).');
  T('fa-06', s, 2, 'JSON', '¿Qué es JSON?', 'Un formato de texto para intercambiar datos entre programas, con pares clave y valor, como {"nombre": "Ana", "edad": 30}. Lo entienden casi todos los lenguajes.');
  D('fa-07', s, 2, 'Leer un JSON', 'Dado {"nombre": "Ana", "edad": 30}, ¿cuál es el valor de "edad"?', '30', ['"nombre"', 'Ana', 'No tiene'], 'El valor está a la derecha de la clave.', 'En JSON cada dato es clave: valor. La clave "edad" tiene el valor 30.');
  D('fa-08', s, 2, 'REST', '¿Qué caracteriza a una API REST?', 'Trabaja con recursos y URLs (/usuarios/5) y usa los verbos HTTP para indicar la acción', ['Funciona solo sin internet', 'No usa ningún formato de datos', 'Solo sirve para videojuegos'], 'La URL nombra la cosa y el verbo, la acción.', 'REST organiza todo como recursos con su dirección: GET lee, POST crea, PUT cambia y DELETE borra.');
  D('fa-09', s, 3, 'Clave de API', 'Una API pide una "API key". ¿Para qué sirve?', 'Para identificar quién hace los pedidos y poder controlar el acceso', ['Para acelerar internet', 'Para cifrar el JSON', 'Para dibujar la pantalla'], 'Piensá en una llave o credencial.', 'La clave identifica a quien consulta, permite limitar el uso y bloquear abusos. Por seguridad no debe publicarse en el código ni en repositorios públicos.');
  O('fa-10', s, 3, 'Ordenar: una consulta a una API', 'Ordená lo que pasa cuando una app pide datos a una API.', ['La app arma el pedido (request) con el verbo y la dirección', 'El pedido viaja por internet hasta el servidor', 'El servidor consulta su base de datos', 'El servidor responde con un código y datos en JSON', 'La app lee el JSON y muestra los datos'], 'Los datos se consultan antes de responder.', 'Pedido, viaje, consulta a la base, respuesta en JSON y, por último, la app muestra los datos.');

  /* ================= INTERMEDIO · Bases de datos ================= */
  s = 'fund-bd';
  T('fb-01', s, 1, 'Qué es una base de datos', '¿Qué es una base de datos?', 'Un sistema que guarda información organizada para poder buscarla, cambiarla y protegerla. Es la memoria permanente de una aplicación.');
  T('fb-02', s, 1, 'Tabla, fila y columna', 'En una base de datos relacional, ¿qué son tabla, fila y columna?', 'La tabla es el conjunto (por ejemplo, clientes). Cada fila es un registro (un cliente). Cada columna es un dato de ese registro (nombre, email…).');
  D('fb-03', s, 1, 'Dónde guardar', 'Una tienda online quiere recordar los pedidos de sus clientes aunque se apague el servidor. ¿Dónde los guarda?', 'En una base de datos', ['Solo en variables del programa', 'En la pantalla', 'En el teclado'], 'Tiene que sobrevivir al apagado.', 'Las variables viven solo mientras el programa corre. Para que los datos persistan hace falta una base de datos.');
  T('fb-04', s, 2, 'Clave primaria', '¿Qué es una clave primaria?', 'Una columna (casi siempre un id) cuyo valor es único para cada fila y la identifica sin confusión.');
  D('fb-05', s, 2, 'Clave primaria', '¿Cuál sería la mejor clave primaria para la tabla de clientes?', 'Un id numérico único para cada cliente', ['El nombre (puede repetirse)', 'La ciudad (se repite mucho)', 'La fecha de hoy'], 'Tiene que ser distinta para cada fila.', 'Los nombres y las ciudades se repiten. Un id único identifica a cada cliente sin ambigüedad.');
  T('fb-06', s, 2, 'Qué es SQL', '¿Qué es SQL?', 'El lenguaje para consultar y modificar bases de datos relacionales: SELECT (leer), INSERT (agregar), UPDATE (cambiar) y DELETE (borrar).');
  D('fb-07', s, 2, 'Instrucción SQL', '¿Qué instrucción SQL usarías para leer datos?', 'SELECT', ['INSERT', 'DELETE', 'DROP'], 'Es la palabra que "elige" columnas.', 'SELECT lee. INSERT agrega filas, DELETE las borra y DROP elimina tablas completas.');
  T('fb-08', s, 3, 'Clave foránea', '¿Qué es una clave foránea?', 'Una columna que apunta al id de otra tabla para relacionarlas. Por ejemplo, pedidos.cliente_id apunta a clientes.id.');
  D('fb-09', s, 3, 'SQL o NoSQL', 'Tus datos son filas muy relacionadas (clientes, pedidos, productos) y necesitás consultas flexibles y consistencia. ¿Qué elegís?', 'Una base relacional con SQL (PostgreSQL, MySQL)', ['Una libreta de papel', 'Un solo archivo de texto sin estructura', 'Ninguna base de datos'], 'Son datos con muchas relaciones.', 'Las bases relacionales son ideales para datos conectados que exigen consistencia. Las NoSQL (como MongoDB) sirven para otros casos, por ejemplo, documentos flexibles o muchísimo volumen.');

  /* ================= INTERMEDIO · Objetos y clases ================= */
  s = 'fund-oop';
  T('fo-01', s, 1, 'Clase y objeto', '¿Qué diferencia hay entre clase y objeto?', 'La clase es el molde (plano de un auto). El objeto es cada cosa concreta que se fabrica con ese molde (mi auto rojo, tu auto azul).');
  D('fo-02', s, 1, 'Molde o cosa', '"Auto" es una clase y "el Fiat rojo de Ana" es…', 'Un objeto (una instancia de la clase)', ['Otra clase', 'Una variable booleana', 'Un bucle'], 'Es una cosa concreta.', 'Un objeto es una instancia concreta. Podés crear muchos objetos de la misma clase, cada uno con sus propios datos.');
  T('fo-03', s, 1, 'Atributos y métodos', '¿Qué son atributos y métodos?', 'Los atributos son los datos del objeto (color, velocidad). Los métodos son sus acciones (acelerar, frenar).');
  D('fo-04', s, 2, 'Atributo o método', 'En un objeto Perro, ¿cuál es un método?', 'ladrar()', ['nombre', 'edad', 'color'], 'Los métodos son acciones.', 'Nombre, edad y color son datos (atributos). ladrar() es algo que el perro hace: un método.');
  T('fo-05', s, 2, 'Encapsulamiento', '¿Qué es el encapsulamiento?', 'Ocultar los datos internos de un objeto y permitir cambiarlos solo mediante sus métodos, para evitar errores (por ejemplo, un saldo negativo).');
  T('fo-06', s, 2, 'Herencia', '¿Qué es la herencia?', 'Que una clase hija reciba los datos y acciones de una clase padre y agregue los suyos. Un Perro hereda de Animal. Sirve cuando existe una relación "es un".');
  D('fo-07', s, 3, 'Herencia o composición', 'Un Auto necesita un Motor. ¿Cómo lo modelás?', 'El Auto tiene un Motor (composición)', ['El Auto hereda del Motor', 'El Motor hereda del Auto', 'Son lo mismo'], 'Un auto no "es" un motor.', 'Cuando la relación es "tiene un", se usa composición: un objeto contiene a otro. La herencia se reserva para el "es un".');
  T('fo-08', s, 3, 'Polimorfismo', '¿Qué es el polimorfismo?', 'Que objetos distintos respondan de forma propia al mismo mensaje: Perro y Gato tienen ambos hacerSonido(), pero cada uno suena diferente.');

  /* ================= INTERMEDIO · Herramientas ================= */
  s = 'fund-herr';
  T('fh-01', s, 1, 'Editor e IDE', '¿Qué es un editor de código o un IDE?', 'El programa donde se escribe el código. Un IDE (como IntelliJ o VS Code con extensiones) suma ayudas: autocompletar, detectar errores, ejecutar y depurar.');
  T('fh-02', s, 1, 'Terminal', '¿Qué es la terminal (o consola)?', 'Una ventana donde le das órdenes a la computadora escribiendo texto, en lugar de hacer clic. Los programadores la usan para ejecutar programas, instalar paquetes y usar Git.');
  T('fh-03', s, 2, 'Qué es Git', '¿Qué es Git?', 'Un sistema que guarda la historia de los cambios de tu proyecto. Permite volver atrás, ver quién cambió qué y trabajar en equipo sin pisarse.');
  D('fh-04', s, 2, 'Commit', '¿Qué es un commit en Git?', 'Un punto guardado en la historia del proyecto, con un mensaje que explica el cambio', ['Un error de compilación', 'Una copia del sistema operativo', 'Un tipo de variable'], 'Es como "guardar una partida".', 'Cada commit es una foto del proyecto en un momento. Con ellos podés volver atrás y entender cómo evolucionó el código.');
  T('fh-05', s, 2, 'Repositorio y GitHub', '¿Qué es un repositorio y qué es GitHub?', 'Un repositorio es la carpeta del proyecto con toda su historia. GitHub es un sitio donde se guardan repositorios en la nube para compartirlos y colaborar.');
  D('fh-06', s, 2, 'Rama', 'Querés probar una idea sin romper la versión que funciona. ¿Qué hacés en Git?', 'Creás una rama (branch) aparte', ['Borrás el proyecto', 'Copiás los archivos a mano en cualquier lado', 'Esperás que nadie lo note'], 'Es una línea de trabajo paralela.', 'Una rama es una línea de trabajo independiente. Si la idea funciona, se une (merge) a la principal; si no, se descarta sin consecuencias.');
  T('fh-07', s, 3, 'Librería y framework', '¿Qué diferencia hay entre una librería y un framework?', 'Una librería es una caja de herramientas que vos llamás cuando la necesitás. Un framework define la estructura de la aplicación y te llama a vos para completar partes (Spring, React).');
  D('fh-08', s, 3, 'Gestor de paquetes', '¿Para qué sirven npm, pip o Maven?', 'Para instalar y mantener las librerías que usa un proyecto', ['Para escribir código por vos', 'Para acelerar internet', 'Para dibujar interfaces'], 'Piensá en "tienda de librerías".', 'Los gestores de paquetes descargan librerías y sus versiones, y las anotan en un archivo (package.json, requirements.txt, pom.xml) para que otros puedan reproducir el proyecto.');

  /* ================= EXPERTO · Cómo se arma una aplicación ================= */
  s = 'fund-arq';
  T('fx-01', s, 2, 'Frontend y backend', '¿Qué es el frontend y qué es el backend?', 'Frontend: lo que ves y tocás (pantallas, botones), corre en tu dispositivo. Backend: lo que corre en el servidor (reglas, seguridad, acceso a la base de datos).');
  D('fx-02', s, 2, 'Dónde va cada cosa', '¿Dónde se debe validar sí o sí que un usuario puede comprar algo?', 'En el backend: el frontend se puede manipular', ['Solo en el frontend', 'En ninguna parte', 'En el CSS'], 'No confíes en lo que corre en el dispositivo del usuario.', 'Todo lo que corre en el navegador puede modificarse. Las reglas importantes y la seguridad siempre se verifican en el servidor.');
  T('fx-03', s, 2, 'Arquitectura en capas', '¿Qué es una arquitectura en capas?', 'Dividir la aplicación en partes con una responsabilidad cada una: presentación (lo que se ve), lógica de negocio (las reglas) y datos (la base). Cada capa solo habla con la vecina.');
  D('fx-04', s, 3, 'MVC', 'En el patrón MVC, ¿qué es el "Modelo"?', 'Los datos y las reglas de la aplicación', ['El diseño visual', 'Las rutas del navegador', 'El servidor web'], 'M de datos, V de vista, C de controlador.', 'Modelo: datos y reglas. Vista: lo que se muestra. Controlador: recibe las acciones del usuario y coordina a los otros dos.');
  D('fx-05', s, 3, 'Monolito o microservicios', 'Un equipo de dos personas empieza un proyecto nuevo. ¿Qué suele convenir?', 'Un monolito bien ordenado, que es más simple de construir y operar', ['Cincuenta microservicios desde el primer día', 'Ninguna arquitectura', 'Un servicio por cada línea de código'], 'Empezar simple suele ser lo sensato.', 'Los microservicios resuelven problemas de equipos y sistemas grandes, pero agregan mucha complejidad. Se parte de un monolito y se divide si hace falta.');
  T('fx-06', s, 3, 'Caché', '¿Qué es un caché?', 'Una copia temporal de datos que se piden seguido, guardada en un lugar rápido, para no recalcularlos o pedirlos de nuevo cada vez.');
  D('fx-07', s, 3, 'Escalar', 'Tu app crece y un solo servidor no alcanza. ¿Qué es "escalar horizontalmente"?', 'Sumar más servidores que reparten el trabajo', ['Agrandar la pantalla', 'Borrar usuarios', 'Escribir más comentarios'], 'Más máquinas, no una máquina más grande.', 'Escalar horizontalmente es repartir la carga entre varias máquinas. Escalar verticalmente es poner una máquina más potente.');

  /* ================= EXPERTO · Seguridad básica ================= */
  s = 'fund-seg';
  T('fs-01', s, 2, 'Autenticación y autorización', '¿Qué diferencia hay entre autenticación y autorización?', 'Autenticación: comprobar quién sos (usuario y contraseña). Autorización: decidir qué podés hacer una vez identificado (un usuario común no entra al panel de administración).');
  D('fs-02', s, 2, 'Guardar contraseñas', '¿Cómo debe guardar un sistema las contraseñas?', 'Como hash con sal (bcrypt, argon2), nunca en texto plano', ['En texto plano para poder recuperarlas', 'En Base64', 'En un archivo público'], 'Si roban la base, no deberían poder leerlas.', 'Un hash no se puede revertir y la sal evita que dos contraseñas iguales den el mismo resultado. Base64 solo es una codificación, no protege.');
  T('fs-03', s, 2, 'HTTPS', '¿Para qué sirve HTTPS?', 'Cifra la comunicación entre tu navegador y el servidor para que nadie en el medio pueda leer ni modificar lo que viaja (contraseñas, datos personales).');
  T('fs-04', s, 3, 'Token', '¿Qué es un token de acceso (por ejemplo, JWT)?', 'Un código firmado que el servidor entrega al iniciar sesión. Después, el cliente lo envía en cada pedido para demostrar quién es sin mandar la contraseña de nuevo.');
  D('fs-05', s, 3, 'Inyección SQL', '¿Cómo se evita la inyección SQL?', 'Usando consultas parametrizadas en vez de pegar texto del usuario dentro del SQL', ['Escondiendo la base de datos', 'Usando mayúsculas', 'Con un antivirus'], 'Los datos del usuario no deben mezclarse con el código SQL.', 'Con parámetros, el motor trata lo que escribe el usuario siempre como dato, nunca como instrucción.');
  D('fs-06', s, 3, 'XSS', 'Un comentario de un usuario contiene un script y se ejecuta en el navegador de otros visitantes. ¿Cómo se llama el ataque?', 'XSS (Cross-Site Scripting)', ['Phishing', 'Fuerza bruta', 'DDoS'], 'Se inyecta código en la página de otros.', 'Se evita escapando o sanitizando todo lo que viene de usuarios antes de mostrarlo.');
  D('fs-07', s, 3, 'Mínimo privilegio', '¿Qué dice el principio de mínimo privilegio?', 'Dar a cada usuario o programa solo los permisos que necesita', ['Dar permisos de administrador a todos', 'No usar contraseñas', 'Compartir una sola cuenta'], 'Menos permisos, menos daño si algo se filtra.', 'Si una cuenta es comprometida, el daño se limita a lo que esa cuenta podía hacer. Por eso conviene empezar con lo mínimo.');
  D('fs-08', s, 3, 'Secretos en el repositorio', 'Subiste por error una clave de API a un repositorio público. ¿Qué hacés primero?', 'Revocarla y generar una nueva (borrar el archivo no alcanza)', ['Borrar el archivo y listo', 'Esperar a ver si alguien la usa', 'Cambiar el nombre del repositorio'], 'Asumí que ya la copiaron.', 'El historial de Git conserva el secreto y hay robots que buscan claves filtradas en minutos. Se revoca y se reemplaza.');

  /* ================= EXPERTO · Nube, despliegue y calidad ================= */
  s = 'fund-nube';
  T('fn-01', s, 2, 'Qué es desplegar', '¿Qué es desplegar (deploy) una aplicación?', 'Publicarla en un servidor para que otras personas puedan usarla desde internet.');
  T('fn-02', s, 2, 'La nube', '¿Qué es "la nube"?', 'Computadoras de otras empresas (AWS, Google, Azure…) que alquilás por uso para correr tu aplicación o guardar datos, sin comprar ni mantener servidores propios.');
  T('fn-03', s, 3, 'Contenedor', '¿Qué es un contenedor (Docker)?', 'Un paquete que lleva la aplicación con todo lo que necesita para correr, de modo que funcione igual en tu computadora y en el servidor.');
  D('fn-04', s, 3, 'Funciona en mi máquina', '"En mi computadora funciona, pero en el servidor no." ¿Qué ayuda a evitar esto?', 'Contenedores y configuración idéntica entre ambientes', ['Subir menos código', 'Usar nombres cortos', 'Reiniciar la computadora'], 'La diferencia está en el entorno.', 'Los problemas suelen venir de versiones y configuraciones distintas. Un contenedor empaqueta el entorno completo para que sea el mismo en todos lados.');
  T('fn-05', s, 3, 'CI/CD', '¿Qué es CI/CD?', 'Automatizar el camino del código al usuario: cada cambio se prueba y se compila solos (integración continua) y, si todo sale bien, se publica automáticamente (entrega/despliegue continuo).');
  D('fn-06', s, 3, 'Tipos de prueba', '¿Qué prueba verifica una pieza pequeña de código, de forma aislada y rápida?', 'Una prueba unitaria', ['Una prueba de carga', 'Una encuesta de usuarios', 'Una auditoría contable'], 'Es la base de la pirámide de pruebas.', 'Las unitarias prueban funciones o clases individuales. Hay también pruebas de integración (varias piezas juntas) y end-to-end (el recorrido completo del usuario).');
  O('fn-07', s, 3, 'Ordenar: un pipeline', 'Ordená las etapas de un pipeline de CI/CD.', ['Un programador sube un cambio al repositorio', 'Se ejecutan las pruebas automáticas', 'Se construye (build) la aplicación', 'Se despliega en el servidor', 'Se monitorea que todo funcione'], 'Primero se prueba, después se publica.', 'Un buen pipeline detecta los errores antes de llegar a los usuarios: prueba, construye, despliega y monitorea.');
  D('fn-08', s, 3, 'Ambientes', '¿Para qué existe un ambiente de "staging"?', 'Para probar los cambios en un entorno parecido a producción antes de publicarlos', ['Para borrar datos', 'Para que los usuarios reales jueguen', 'Para ahorrar electricidad'], 'Es un ensayo general.', 'Staging replica producción para detectar problemas sin afectar a usuarios reales.');

  /* ================= EXPERTO · Algoritmos y estructuras ================= */
  s = 'fund-algo';
  T('fg-01', s, 2, 'Pila', '¿Qué es una pila (stack)?', 'Una estructura donde lo último que entra es lo primero que sale (LIFO), como una pila de platos. Se usa en el botón "deshacer".');
  T('fg-02', s, 2, 'Cola', '¿Qué es una cola (queue)?', 'Una estructura donde lo primero que entra es lo primero que sale (FIFO), como la fila del supermercado. Se usa para tareas pendientes.');
  D('fg-03', s, 2, 'Pila o cola', 'Una impresora recibe documentos y los imprime en el orden en que llegaron. ¿Qué estructura usa?', 'Una cola (FIFO)', ['Una pila (LIFO)', 'Un árbol', 'Ninguna'], 'El primero que llega es el primero en salir.', 'Una cola atiende por orden de llegada. Una pila haría lo contrario: atendería primero al último.');
  T('fg-04', s, 3, 'Recursión', '¿Qué es la recursión?', 'Cuando una función se llama a sí misma para resolver una versión más chica del problema. Necesita siempre un caso base que detenga las llamadas.');
  D('fg-05', s, 3, 'Caso base', '¿Qué pasa si una función recursiva no tiene caso base?', 'Se llama infinitas veces y el programa falla (desbordamiento de pila)', ['Termina más rápido', 'Devuelve cero', 'No pasa nada'], 'Nada la detiene.', 'Sin un punto de parada, la función se llama a sí misma sin fin hasta agotar la memoria (stack overflow).');
  T('fg-06', s, 3, 'Árbol', '¿Qué es un árbol en programación?', 'Una estructura jerárquica: un nodo raíz con hijos, que a su vez tienen hijos. Ejemplo: las carpetas de tu computadora o el HTML de una página.');
  T('fg-07', s, 3, 'Notación Big O', '¿Qué mide la notación Big O?', 'Cómo crece el tiempo (o la memoria) que usa un algoritmo cuando crecen los datos. O(1) es constante, O(n) crece en proporción y O(n²) crece mucho más rápido.');
  D('fg-08', s, 3, 'Comparar eficiencia', 'Buscar un nombre recorriendo una lista elemento por elemento es O(n). Buscar en una lista ordenada partiéndola a la mitad en cada paso (búsqueda binaria) es:', 'O(log n): mucho más rápido con muchos datos', ['O(n²): más lento', 'O(n): igual', 'Imposible'], 'Cada paso descarta la mitad.', 'Con 1.000.000 de elementos, la búsqueda lineal puede necesitar hasta 1.000.000 de pasos; la binaria, unos 20.');
  D('fg-09', s, 3, 'Tabla hash', '¿Por qué un diccionario (tabla hash) encuentra un valor por su clave tan rápido?', 'Calcula directamente la posición a partir de la clave', ['Recorre todos los elementos uno por uno', 'Usa magia', 'Los guarda ordenados alfabéticamente y busca de a uno'], 'No recorre: salta directo.', 'Una función hash convierte la clave en una posición, por eso buscar suele ser O(1) en promedio.');

  Array.prototype.push.apply(M.ejercicios, X);

  /* ================= Calentamiento: mazo de Fundamentos ================= */
  var C = M.calentamiento;
  if (C) {
    var pares = [
      ['Programa', 'Lista de instrucciones que una computadora sigue para hacer una tarea.'],
      ['Algoritmo', 'Pasos ordenados para resolver un problema, como una receta.'],
      ['Código fuente', 'Texto con las instrucciones de un programa, escrito en un lenguaje.'],
      ['Lenguaje de programación', 'Idioma con reglas estrictas para dar instrucciones a una computadora.'],
      ['Bug', 'Error que hace que un programa falle o haga algo distinto de lo esperado.'],
      ['Variable', 'Cajita con nombre donde se guarda un dato que puede cambiar.'],
      ['Tipo de dato', 'Clase de valor: número, texto o verdadero/falso.'],
      ['Booleano', 'Valor que solo puede ser verdadero o falso.'],
      ['Lista (array)', 'Colección ordenada de valores accesibles por su posición.'],
      ['Condicional', 'Instrucción que ejecuta un bloque solo si se cumple una condición.'],
      ['Bucle', 'Estructura que repite instrucciones varias veces.'],
      ['Función', 'Bloque con nombre que recibe datos, hace una tarea y puede devolver un resultado.'],
      ['Excepción', 'Error que ocurre mientras el programa corre y puede atraparse.'],
      ['Cliente', 'Quien hace los pedidos: un navegador o una app.'],
      ['Servidor', 'Computadora siempre encendida que responde los pedidos de los clientes.'],
      ['URL', 'Dirección de un recurso en internet.'],
      ['DNS', 'Sistema que traduce nombres de sitios en direcciones IP.'],
      ['HTTP', 'Reglas con las que el cliente pide y el servidor responde en la web.'],
      ['API', 'Ventanilla de un programa: define qué se le puede pedir y cómo.'],
      ['Endpoint', 'Dirección concreta de una API a la que se le hace un pedido.'],
      ['JSON', 'Formato de texto con pares clave y valor para intercambiar datos.'],
      ['Base de datos', 'Sistema que guarda información organizada de forma permanente.'],
      ['Clave primaria', 'Columna cuyo valor identifica de forma única cada fila.'],
      ['SQL', 'Lenguaje para consultar y modificar bases de datos relacionales.'],
      ['Clase', 'Molde a partir del cual se crean objetos.'],
      ['Objeto', 'Cosa concreta creada desde una clase, con sus datos y acciones.'],
      ['Herencia', 'Una clase hija recibe los datos y métodos de una clase padre.'],
      ['Commit', 'Punto guardado en la historia de un proyecto con Git.'],
      ['Framework', 'Estructura base que define cómo se arma una aplicación y llama a tu código.'],
      ['Frontend', 'Parte de la aplicación que el usuario ve y toca.'],
      ['Backend', 'Parte que corre en el servidor: reglas, datos y seguridad.'],
      ['Autenticación', 'Comprobar quién es una persona.'],
      ['Autorización', 'Decidir qué puede hacer una persona ya identificada.'],
      ['Hash', 'Resultado irreversible de transformar un dato, usado para guardar contraseñas.'],
      ['Token', 'Código firmado que prueba que ya iniciaste sesión.'],
      ['Contenedor', 'Paquete con la aplicación y todo lo que necesita para correr igual en cualquier lado.'],
      ['CI/CD', 'Automatizar las pruebas y la publicación de cada cambio.'],
      ['Recursión', 'Función que se llama a sí misma para resolver un problema más chico.'],
      ['Big O', 'Notación que mide cómo crece el costo de un algoritmo con los datos.']
    ];
    C.mazos.unshift({ id: 'fund', nombre: 'Fundamentos', icono: '🧭', terminos: pares.map(function (p, i) { return { id: 'fund-' + String(i + 1).padStart(2, '0'), t: p[0], d: p[1] }; }) });
    C.explicar.push(
      { id: 'e-fund-1', mazo: 'fund', t: '¿Qué es una API? Explicalo con la analogía del restaurante.', modelo: 'Una API es como el mozo de un restaurante: vos hacés el pedido, el mozo se lo lleva a la cocina y te trae el plato. No entrás a la cocina ni sabés cómo se cocina. Un programa pide algo a otro por la API y recibe una respuesta, sin ver cómo funciona por dentro.', claves: ['Es un intermediario entre dos programas', 'Define qué se puede pedir y cómo', 'Oculta cómo funciona por dentro'] },
      { id: 'e-fund-2', mazo: 'fund', t: '¿Qué diferencia hay entre cliente y servidor?', modelo: 'El cliente es quien hace el pedido, como tu navegador o una app. El servidor es una computadora siempre encendida que recibe el pedido y devuelve una respuesta: una página, datos o un error.', claves: ['El cliente pide', 'El servidor responde', 'Se comunican por internet con reglas como HTTP'] },
      { id: 'e-fund-3', mazo: 'fund', t: '¿Qué diferencia hay entre autenticación y autorización?', modelo: 'Autenticación es comprobar quién sos, por ejemplo con usuario y contraseña. Autorización es decidir qué podés hacer después: un usuario común no puede entrar al panel de administrador.', claves: ['Autenticación: quién sos', 'Autorización: qué podés hacer', 'Primero se identifica y después se decide el permiso'] }
    );
    C.procesos.push(
      { id: 'p-fund-1', mazo: 'fund', t: 'Qué pasa cuando una app consulta una API', pasos: ['La app arma el pedido con el verbo y la dirección', 'El pedido viaja por internet hasta el servidor', 'El servidor consulta su base de datos', 'El servidor responde con un código y datos en JSON', 'La app lee el JSON y muestra los datos'] },
      { id: 'p-fund-2', mazo: 'fund', t: 'De la idea al programa', pasos: ['Entender el problema', 'Pensar los pasos (el algoritmo)', 'Escribir el código', 'Ejecutarlo y probarlo', 'Corregir los errores'] }
    );
  }
})();
