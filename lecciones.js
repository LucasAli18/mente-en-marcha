/* Mente en Marcha — Teoría. Una lección corta por tema: ideas, ejemplos y "para recordar".
   Formato: { resumen, secciones: [{ t, p, code? }], recordar } */
window.MENTE.lecciones = {
  /* ---------------- JAVASCRIPT ---------------- */
  'variables': {
    resumen: 'Una variable es una cajita con nombre donde guardás un dato para usarlo después.',
    secciones: [
      { t: 'Crear variables', p: 'Con let creás una variable. El = guarda el valor adentro.', code: 'let edad = 25;\nlet nombre = "Ana";\nconsole.log(nombre, edad);' },
      { t: 'Tipos de datos', p: 'Un número (5) se puede sumar. Un texto ("5") va entre comillas y se pega con +. Mezclarlos da sorpresas.', code: 'console.log(5 + 5);     // 10\nconsole.log("5" + "5"); // "55"\nconsole.log("5" + 5);   // "55"' }
    ],
    recordar: 'let crea la variable, = guarda el valor, y los textos siempre llevan comillas.'
  },
  'condicionales': {
    resumen: 'Un condicional ejecuta código solo si algo es verdadero.',
    secciones: [
      { t: 'if / else', p: 'Si la condición entre paréntesis es verdadera se ejecuta el primer bloque; si no, el else.', code: 'let edad = 20;\nif (edad >= 18) {\n  console.log("Mayor");\n} else {\n  console.log("Menor");\n}' },
      { t: 'Comparar y combinar', p: '=== compara (con tipo). && significa "y", || significa "o". Un solo = NO compara: asigna.', code: 'if (x > 3 && x < 10) { ... }\nif (a === 3 || b === 3) { ... }' }
    ],
    recordar: 'Para comparar usá ===. Un solo = guarda un valor y es el error más común.'
  },
  'bucles': {
    resumen: 'Un bucle repite un bloque de código sin que lo escribas muchas veces.',
    secciones: [
      { t: 'for: cuando sabés cuántas veces', p: 'Tiene tres partes: dónde empieza, hasta cuándo sigue y cómo avanza.', code: 'for (let i = 1; i <= 3; i++) {\n  console.log(i); // 1, 2, 3\n}' },
      { t: 'while: mientras algo sea verdadero', p: 'Cuidado: si la condición nunca deja de ser verdadera, el bucle es infinito.', code: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}' },
      { t: 'Acumular un resultado', p: 'Un patrón muy usado: una variable que va juntando algo en cada vuelta.', code: 'let suma = 0;\nfor (let i = 1; i <= 4; i++) {\n  suma = suma + i;\n}\n// suma vale 10' }
    ],
    recordar: 'i++ suma 1. Revisá siempre que el bucle avance hacia el final, o nunca termina.'
  },
  'funciones': {
    resumen: 'Una función es un bloque con nombre que podés reutilizar. Recibe datos y devuelve un resultado.',
    secciones: [
      { t: 'Definir y llamar', p: 'Los parámetros son los datos que recibe. return entrega el resultado.', code: 'function sumar(a, b) {\n  return a + b;\n}\nconsole.log(sumar(2, 3)); // 5' },
      { t: 'Sin return no hay resultado', p: 'Si olvidás el return, la función devuelve undefined: error clásico.', code: 'function resta(a, b) {\n  a - b;   // ← falta el return\n}' }
    ],
    recordar: 'Parámetro: el nombre al definir. Argumento: el valor al llamar. return entrega el resultado.'
  },
  'listas': {
    resumen: 'Una lista (array) guarda varios valores en orden. Cada uno tiene una posición, y la primera es la 0.',
    secciones: [
      { t: 'Crear y leer', p: 'Se escribe entre corchetes. length dice cuántos elementos hay.', code: 'let frutas = ["pera", "uva", "kiwi"];\nconsole.log(frutas[0]);     // pera\nconsole.log(frutas.length); // 3' },
      { t: 'Agregar y recorrer', p: 'push agrega al final. for...of recorre cada elemento.', code: 'frutas.push("mango");\nfor (let f of frutas) {\n  console.log(f);\n}' }
    ],
    recordar: 'La posición del último elemento es length - 1. Pedir una posición que no existe da undefined.'
  },
  'js-obj': {
    resumen: 'Un objeto agrupa datos relacionados con pares clave: valor.',
    secciones: [
      { t: 'Crear y usar', p: 'Se accede con punto o con corchetes. JavaScript distingue mayúsculas: edad no es Edad.', code: 'let persona = { nombre: "Ana", edad: 30 };\nconsole.log(persona.nombre);\npersona.edad = 31;\npersona.ciudad = "Salta";' },
      { t: 'Listas de objetos', p: 'Lo más común en el trabajo real: recorrer una lista donde cada elemento es un objeto.', code: 'let items = [{ precio: 10 }, { precio: 5 }];\nfor (let it of items) {\n  console.log(it.precio);\n}' }
    ],
    recordar: 'Una propiedad que no existe devuelve undefined: revisá cómo está escrita.'
  },
  'js-ho': {
    resumen: 'map, filter y reduce transforman listas sin escribir bucles a mano.',
    secciones: [
      { t: 'map: transformar', p: 'Aplica una función a cada elemento y devuelve una lista nueva.', code: '[1, 2, 3].map(n => n * 2); // [2, 4, 6]' },
      { t: 'filter: quedarse con algunos', p: 'Deja solo los elementos que cumplen una condición.', code: '[1, 2, 3, 4].filter(n => n % 2 === 0); // [2, 4]' },
      { t: 'reduce: juntar todo en uno', p: 'Va acumulando un resultado. El segundo argumento es el valor inicial.', code: '[1, 2, 3, 4].reduce((acc, n) => acc + n, 0); // 10' }
    ],
    recordar: 'map transforma, filter selecciona, reduce resume. Ninguno modifica la lista original.'
  },
  'js-exp': {
    resumen: 'Closures y asincronía: lo que más se pregunta en entrevistas de nivel avanzado.',
    secciones: [
      { t: 'Closures', p: 'Una función recuerda las variables del lugar donde nació, aunque la uses después.', code: 'function contador() {\n  let c = 0;\n  return () => ++c;\n}\nconst a = contador();\na(); a(); // 1, 2' },
      { t: 'El event loop', p: 'Primero corre todo el código normal; después las promesas (microtareas); al final los setTimeout, aunque tengan 0 ms.', code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n// A, D, C, B' },
      { t: 'var vs. let', p: 'var tiene alcance de función; let, de bloque. Dentro de un for con temporizadores, esa diferencia cambia el resultado.' }
    ],
    recordar: 'Orden: síncrono → promesas → temporizadores. Una función async siempre devuelve una Promise.'
  },

  /* ---------------- PYTHON ---------------- */
  'py-variables': {
    resumen: 'En Python una variable se crea simplemente asignándole un valor.',
    secciones: [
      { t: 'Crear variables', p: 'Sin palabras especiales: nombre = valor. Python deduce el tipo.', code: 'edad = 25\nnombre = "Ana"\nprint(nombre, edad)' },
      { t: 'Tipos y conversiones', p: 'int, float, str y bool (True/False). No se puede sumar un texto con un número: hay que convertir.', code: 'x = "7"\nprint(int(x) + 1)  # 8\nprint(7 // 2, 7 % 2, 7 / 2)  # 3 1 3.5' }
    ],
    recordar: '/ siempre da decimales; // es la división entera; % es el resto.'
  },
  'py-condicionales': {
    resumen: 'if, elif y else deciden qué bloque se ejecuta. En Python la sangría es parte de la sintaxis.',
    secciones: [
      { t: 'Estructura', p: 'La condición termina con dos puntos, y el bloque va con 4 espacios de sangría.', code: 'edad = 20\nif edad >= 18:\n    print("Mayor")\nelif edad >= 13:\n    print("Adolescente")\nelse:\n    print("Niño")' },
      { t: 'Operadores', p: '== compara, and / or / not combinan. Un solo = asigna.', code: 'if x > 3 and x < 10:\n    ...' }
    ],
    recordar: 'Dos puntos al final y sangría adentro. Python no usa llaves ni ===.'
  },
  'py-bucles': {
    resumen: 'for recorre una secuencia; while repite mientras algo sea verdadero.',
    secciones: [
      { t: 'for con range', p: 'range(n) genera 0 hasta n-1. range(a, b) va de a hasta b-1: el final nunca se incluye.', code: 'for i in range(3):\n    print(i)   # 0, 1, 2\nfor i in range(1, 4):\n    print(i)   # 1, 2, 3' },
      { t: 'while', p: 'Asegurate de modificar la variable de la condición, o será infinito.', code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1' }
    ],
    recordar: 'range(1, n + 1) incluye al n. Para acumular: total += i.'
  },
  'py-funciones': {
    resumen: 'Una función agrupa código reutilizable: def, parámetros y return.',
    secciones: [
      { t: 'Definir y llamar', p: 'El cuerpo va con sangría. Sin return, la función devuelve None.', code: 'def sumar(a, b):\n    return a + b\n\nprint(sumar(2, 3))  # 5' },
      { t: 'Valores por defecto', p: 'Un parámetro puede traer un valor si no lo pasás.', code: 'def potencia(x, y=2):\n    return x ** y\n\npotencia(3)     # 9\npotencia(3, 3)  # 27' }
    ],
    recordar: 'Olvidar el return es el error clásico: el resultado sale como None.'
  },
  'py-listas': {
    resumen: 'Una lista guarda valores ordenados y modificables. Python tiene atajos muy cómodos para trabajar con ellas.',
    secciones: [
      { t: 'Índices', p: 'Empiezan en 0. Con índices negativos se cuenta desde el final.', code: 'nums = [10, 20, 30, 40]\nnums[0]    # 10\nnums[-1]   # 40\nlen(nums)  # 4' },
      { t: 'Slicing y métodos', p: 'lista[a:b] corta desde a hasta antes de b. append agrega al final.', code: 'nums[1:3]        # [20, 30]\nnums.append(50)\nnums[::-1]       # al revés' }
    ],
    recordar: 'Pedir una posición que no existe lanza IndexError. nums[-1] es el último.'
  },
  'py-dict': {
    resumen: 'Un diccionario guarda pares clave: valor y busca por clave muy rápido.',
    secciones: [
      { t: 'Crear y leer', p: 'Si la clave no existe, [] lanza KeyError; .get evita el error y permite un valor por defecto.', code: 'p = {"nombre": "Ana", "edad": 30}\np["edad"]            # 30\np.get("ciudad", "?") # "?"' },
      { t: 'Contar con un diccionario', p: 'Patrón clásico de entrevistas: contar cuántas veces aparece cada cosa.', code: 'cuenta = {}\nfor c in "banana":\n    cuenta[c] = cuenta.get(c, 0) + 1\n# {"b": 1, "a": 3, "n": 2}' }
    ],
    recordar: '.get(clave, por_defecto) es más seguro que [clave]. .values() da los valores.'
  },
  'py-comp': {
    resumen: 'Las comprensiones construyen listas en una línea, y los métodos de texto resuelven muchas tareas.',
    secciones: [
      { t: 'List comprehension', p: 'Forma corta de transformar y filtrar listas.', code: '[n * 2 for n in range(4)]            # [0, 2, 4, 6]\n[n for n in range(6) if n % 2 == 0]  # [0, 2, 4]' },
      { t: 'Métodos de texto', p: 'split separa en palabras; join une; lower pasa a minúsculas.', code: '"Hola Mundo".lower().split()  # ["hola", "mundo"]\n"-".join(["a", "b", "c"])     # "a-b-c"' }
    ],
    recordar: 'Si la comprensión se vuelve difícil de leer, usá un for normal: claridad primero.'
  },
  'py-exp': {
    resumen: 'Generadores, decoradores y trampas clásicas: material típico de entrevistas senior.',
    secciones: [
      { t: 'Generadores', p: 'yield entrega los valores de a uno, sin armar toda la lista en memoria.', code: 'def gen():\n    yield 1\n    yield 2\n\nlist(gen())  # [1, 2]' },
      { t: 'Argumento mutable por defecto', p: 'Una lista como valor por defecto se crea UNA sola vez y se comparte entre llamadas. La solución es usar None.', code: 'def agregar(x, lista=None):\n    if lista is None:\n        lista = []\n    lista.append(x)\n    return lista' },
      { t: 'with y decoradores', p: 'with cierra recursos automáticamente (archivos). Un decorador (@algo) envuelve una función para agregarle comportamiento.' }
    ],
    recordar: 'Nunca uses [] o {} como valor por defecto de un parámetro.'
  },

  /* ---------------- JAVA ---------------- */
  'java-tipos': {
    resumen: 'En Java cada variable declara su tipo y no puede cambiarlo. Si no coincide, ni compila.',
    secciones: [
      { t: 'Tipos básicos', p: 'int (enteros), double (decimales), boolean (true/false) y String (texto, con comillas dobles).', code: 'int edad = 25;\ndouble precio = 9.5;\nboolean activo = true;\nString nombre = "Ana";' },
      { t: 'Cuidado con la división', p: 'Entre dos enteros, la división descarta los decimales.', code: 'System.out.println(7 / 2);   // 3\nSystem.out.println(7 / 2.0); // 3.5' }
    ],
    recordar: 'Cada línea termina con ; y el tipo va antes del nombre. String.length() lleva paréntesis.'
  },
  'java-metodos': {
    resumen: 'Una clase es un molde de objetos; un método es una acción que esos objetos pueden hacer.',
    secciones: [
      { t: 'Clase y método', p: 'El tipo de retorno va antes del nombre. void significa que no devuelve nada.', code: 'public class Calculadora {\n  public int sumar(int a, int b) {\n    return a + b;\n  }\n  public void saludar() {\n    System.out.println("Hola");\n  }\n}' },
      { t: 'Encapsulamiento', p: 'Los atributos suelen ser private: solo se tocan a través de métodos de la clase.', code: 'private double saldo;' }
    ],
    recordar: 'Un método con tipo de retorno (int, String…) tiene que terminar en return.'
  },
  'java-colecciones': {
    resumen: 'List y Map guardan datos que crecen; las excepciones manejan los errores en ejecución.',
    secciones: [
      { t: 'List y Map', p: 'Las colecciones guardan objetos: List<Integer>, no List<int>. En un Map las claves no se repiten.', code: 'List<String> l = new ArrayList<>();\nl.add("a");\nl.size();\n\nMap<String, Integer> m = new HashMap<>();\nm.put("x", 1);\nm.get("x");' },
      { t: 'Excepciones', p: 'try / catch captura el error. Las checked (IOException) hay que declararlas o capturarlas; las unchecked (NullPointerException) no.', code: 'try {\n  int x = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println("Error");\n}' }
    ],
    recordar: 'Borrar elementos mientras recorrés una lista lanza ConcurrentModificationException.'
  },
  'java-backend': {
    resumen: 'En backend importa tanto escribir código como decidir bien y detectar fallas.',
    secciones: [
      { t: 'Elegir la estructura correcta', p: 'Para buscar por clave rápido: HashMap. Recorrer una lista cada vez se vuelve lento al crecer.' },
      { t: 'API REST', p: '200 = todo bien, 404 = el recurso no existe, 500 = falla interna del servidor.' },
      { t: 'Seguridad básica', p: 'Nunca armes SQL pegando texto del usuario (inyección SQL): usá consultas parametrizadas. Las contraseñas se guardan con un hash con sal (bcrypt/argon2), jamás en texto plano.', code: 'PreparedStatement ps = con.prepareStatement(\n    "SELECT * FROM users WHERE name = ?");\nps.setString(1, nombre);' }
    ],
    recordar: 'Llamar a un método sobre null lanza NullPointerException: compila, pero falla al ejecutar.'
  },
  'java-exp': {
    resumen: 'Streams, concurrencia y diseño: lo que se evalúa en entrevistas senior.',
    secciones: [
      { t: 'Streams', p: 'Permiten filtrar y transformar colecciones de forma declarativa.', code: 'long pares = lista.stream()\n    .filter(n -> n % 2 == 0)\n    .count();' },
      { t: 'equals y hashCode', p: 'Si sobrescribís equals, sobrescribí hashCode de forma coherente: si no, el HashMap puede no encontrar tus claves.' },
      { t: 'Concurrencia', p: 'contador++ no es atómico (leer, sumar, escribir): dos hilos pueden perder incrementos. Se resuelve con synchronized o AtomicInteger.' },
      { t: 'finally y Optional', p: 'finally se ejecuta siempre, incluso después de un return. Optional<T> hace explícito que puede no haber valor, en vez de devolver null.' }
    ],
    recordar: 'Los genéricos no aceptan primitivos: List<Integer>, no List<int>.'
  },

  /* ---------------- PÁGINAS WEB ---------------- */
  'web-base': {
    resumen: 'Una página web se arma con tres piezas que trabajan juntas.',
    secciones: [
      { t: 'HTML, CSS y JavaScript', p: 'HTML es la estructura (títulos, párrafos, botones). CSS es el aspecto (colores, tamaños). JavaScript es el comportamiento (qué pasa al hacer clic).' },
      { t: 'Esqueleto de una página', p: 'En <head> va la información; en <body>, lo que se ve.', code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Hola</title>\n</head>\n<body>\n  <p>Hola mundo</p>\n</body>\n</html>' },
      { t: 'Carpetas', p: 'Un proyecto ordenado separa: index.html en la raíz, estilos en css/ y scripts en js/. Las rutas (href, src) tienen que apuntar a la carpeta correcta.' }
    ],
    recordar: 'Cuando algo "no se ve", casi siempre es una ruta mal escrita o un nombre que no coincide.'
  },
  'web-proyecto': {
    resumen: 'Cómo detectar errores en un proyecto con varios archivos: revisá de afuera hacia adentro.',
    secciones: [
      { t: 'Método de búsqueda', p: '1) ¿Se carga el archivo? Revisá la ruta. 2) ¿El nombre coincide (id, clase)? 3) ¿El código se ejecuta en el momento correcto?' },
      { t: 'Errores clásicos', p: 'Ruta de CSS o JS mal escrita; un script que corre antes de que exista el elemento (se arregla con defer); # para id y . para clase en CSS; propiedades con mayúsculas equivocadas, como textContent.', code: '<script src="js/app.js" defer></script>\n\n#titulo { color: red; }   /* id */\n.titulo { color: red; }   /* clase */' }
    ],
    recordar: 'Abrí la consola del navegador (F12): casi siempre te dice en qué archivo y línea falla.'
  },
  'web-eventos': {
    resumen: 'Los eventos hacen que la página responda al usuario; el DOM es el árbol que JavaScript modifica.',
    secciones: [
      { t: 'Eventos', p: 'addEventListener ejecuta una función cuando pasa algo (click, submit). En un formulario, preventDefault() evita que la página se recargue.', code: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  ...\n});' },
      { t: 'Leer y cambiar el DOM', p: 'En un input se lee lo escrito con .value. Para cambiar un texto se usa .textContent. Las clases se manejan con classList.add("nombre").', code: 'const nombre = input.value;\nmensaje.textContent = "Hola " + nombre;\nbtn.classList.add("active");' },
      { t: 'Pedir datos', p: 'fetch trae datos de un archivo o una API. La ruta se escribe desde la raíz del sitio.', code: 'fetch("datos/usuarios.json")\n  .then((r) => r.json())\n  .then((lista) => console.log(lista));' }
    ],
    recordar: 'Los nombres de las clases en CSS y en JavaScript tienen que ser idénticos.'
  }
};
