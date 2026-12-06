/* Mente en Marcha — Teoría ampliada de Java (backend) y Páginas web. */
(function () {
  var L = window.MENTE.lecciones;

  L['java-tipos'] = {
    resumen: 'En Java cada variable declara su tipo y no puede cambiarlo. Si no coincide, ni siquiera compila: el error aparece antes de ejecutar.',
    secciones: [
      { t: 'Tipado estático', p: ['Java verifica los tipos al compilar. Eso evita muchos errores antes de que el programa corra, a cambio de escribir un poco más.', 'Una variable se declara con su tipo, un nombre y un valor.'], code: 'int edad = 25;\ndouble precio = 19.99;\nboolean activo = true;\nString nombre = "Ana";   // String va con mayúscula y comillas dobles\nchar letra = \'A\';        // un solo carácter, comillas simples' },
      { t: 'Tipos primitivos', p: 'Los tipos básicos guardan el valor directamente:', lista: ['int: enteros (hasta unos 2.100 millones).', 'long: enteros más grandes (se escribe 5L).', 'double: decimales.', 'boolean: true o false.', 'char: un carácter.'] },
      { t: 'String es una clase', p: 'String no es primitivo: es un objeto con métodos. Se compara con equals, no con ==.', code: 'String a = "hola";\nSystem.out.println(a.length());          // 4\nSystem.out.println(a.toUpperCase());     // HOLA\nSystem.out.println(a.equals("hola"));    // true\nSystem.out.println(a.charAt(0));         // h' },
      { t: 'Cuidado con la división', p: 'Entre dos enteros, la división descarta los decimales. Si querés decimales, al menos uno de los dos tiene que ser double.', code: 'System.out.println(7 / 2);     // 3\nSystem.out.println(7 / 2.0);   // 3.5\nSystem.out.println(7 % 2);     // 1' },
      { t: 'Conversiones (casting)', p: 'Pasar de un tipo chico a uno grande es automático. Al revés, hay que pedirlo y podés perder información.', code: 'double d = 5;           // automático: 5.0\nint n = (int) 3.99;     // manual: 3 (se pierde el .99)' },
      { t: 'Estructura de un programa', p: 'Todo programa Java vive dentro de una clase, y empieza en el método main.', code: 'public class Hola {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}' }
    ],
    errores: ['Asignar un texto a un int (no compila).', 'Comparar Strings con == en lugar de equals.', 'Creer que 7 / 2 da 3.5.', 'Olvidar el punto y coma al final de cada instrucción.'],
    probalo: 'Declarí un int, un double y un String. Mostrá el resultado de dividir el int por 2 y por 2.0, y comprobá la diferencia.',
    recordar: 'Declarás el tipo, no se puede cambiar, y los Strings se comparan con equals. Entero dividido entero da entero.'
  };

  L['java-metodos'] = {
    resumen: 'Una clase es un molde de objetos; un método es una acción que esos objetos pueden hacer. Es la base de la programación orientada a objetos.',
    secciones: [
      { t: 'Clases y objetos', p: 'Una clase define cómo es algo (atributos) y qué puede hacer (métodos). Un objeto es una copia concreta, creada con new.', code: 'public class Persona {\n    String nombre;\n    int edad;\n\n    void saludar() {\n        System.out.println("Hola, soy " + nombre);\n    }\n}\n// uso:\n// Persona p = new Persona();\n// p.nombre = "Ana";\n// p.saludar();' },
      { t: 'Métodos: partes y tipo de retorno', p: 'Un método declara qué tipo devuelve. Si no devuelve nada, es void. Si devuelve algo, necesita return.', code: 'static int sumar(int a, int b) {\n    return a + b;\n}\nstatic void mostrar(String texto) {\n    System.out.println(texto);\n}' },
      { t: 'Constructores', p: 'Un constructor es un método especial que se ejecuta al crear el objeto y deja sus datos listos.', code: 'public class Persona {\n    String nombre;\n    Persona(String nombre) {\n        this.nombre = nombre;   // this = este objeto\n    }\n}\n// Persona p = new Persona("Ana");' },
      { t: 'Encapsulamiento', p: 'Los atributos suelen ser private (solo la clase puede tocarlos) y se accede con métodos get y set. Así la clase controla qué valores acepta.', code: 'public class Cuenta {\n    private double saldo;\n    public double getSaldo() { return saldo; }\n    public void depositar(double monto) {\n        if (monto > 0) saldo += monto;\n    }\n}' },
      { t: 'static: de la clase, no del objeto', p: 'Un método static se llama sobre la clase, sin crear objetos (por ejemplo Math.max). Los métodos normales necesitan un objeto.', code: 'int mayor = Math.max(3, 9);   // static: no hace falta new\nSystem.out.println(mayor);    // 9' },
      { t: 'Sobrecarga', p: 'Podés tener varios métodos con el mismo nombre si reciben parámetros distintos.', code: 'static int sumar(int a, int b) { return a + b; }\nstatic double sumar(double a, double b) { return a + b; }' }
    ],
    errores: ['Olvidar el return en un método que no es void.', 'Llamar a un método no estático sin crear un objeto.', 'Dejar los atributos public: se rompe el encapsulamiento.', 'Olvidar this cuando el parámetro tiene el mismo nombre que el atributo.'],
    probalo: 'Creá una clase Rectangulo con base y altura privados, un constructor y un método area() que devuelva la superficie.',
    recordar: 'Clase = molde, objeto = copia concreta (new). void no devuelve nada; private protege los datos.'
  };

  L['java-colecciones'] = {
    resumen: 'List y Map guardan datos que crecen y se buscan; las excepciones manejan los errores que ocurren al ejecutar.',
    secciones: [
      { t: 'Arrays vs. ArrayList', p: 'Un array tiene tamaño fijo. Un ArrayList crece solo y trae muchos métodos útiles. En el código del día a día se usa casi siempre List.', code: 'int[] fijo = new int[3];          // tamaño 3 para siempre\nList<String> nombres = new ArrayList<>();\nnombres.add("Ana");\nnombres.add("Luis");\nSystem.out.println(nombres.size());   // 2\nSystem.out.println(nombres.get(0));   // Ana' },
      { t: 'Los genéricos: <Tipo>', p: 'Entre los símbolos < > declarás qué tipo guarda la colección. Java no te deja meter otra cosa. Las colecciones guardan objetos, no primitivos: List<Integer>, no List<int>.' },
      { t: 'Map: clave y valor', p: 'Un Map asocia claves con valores y busca por clave muy rápido. Una clave no se repite: si la ponés de nuevo, pisa el valor anterior.', code: 'Map<String, Integer> stock = new HashMap<>();\nstock.put("manzana", 5);\nstock.put("pera", 2);\nstock.put("manzana", 9);   // pisa el 5\nSystem.out.println(stock.get("manzana"));        // 9\nSystem.out.println(stock.getOrDefault("uva", 0)); // 0' },
      { t: 'Recorrer colecciones', p: 'Con for-each recorrés los elementos. En un Map, entrySet te da los pares.', code: 'for (String n : nombres) {\n    System.out.println(n);\n}\nfor (Map.Entry<String, Integer> e : stock.entrySet()) {\n    System.out.println(e.getKey() + ": " + e.getValue());\n}' },
      { t: 'Set: sin repetidos', p: 'Un Set no admite elementos repetidos. Es la forma más simple de quitar duplicados.', code: 'Set<Integer> unicos = new HashSet<>(List.of(1, 2, 2, 3));\nSystem.out.println(unicos.size());   // 3' },
      { t: 'Excepciones', p: 'Cuando algo sale mal al ejecutar se lanza una excepción. Con try/catch la atrapás y el programa sigue; con finally hacés limpieza pase lo que pase.', code: 'try {\n    int n = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("No es un número");\n} finally {\n    System.out.println("Esto siempre se ejecuta");\n}' },
      { t: 'Checked y unchecked', p: 'Las checked (como IOException) el compilador te obliga a manejarlas o declararlas. Las unchecked (como NullPointerException) son errores de programación y no obligan.' }
    ],
    errores: ['Borrar elementos de una lista mientras la recorrés con for-each (ConcurrentModificationException).', 'Usar tipos primitivos en los genéricos (List<int>).', 'Atrapar Exception en general y no hacer nada.', 'Olvidar que get(i) falla si i es igual al tamaño.'],
    probalo: 'Con un Map<String, Integer>, contá cuántas veces aparece cada palabra en una lista de textos.',
    recordar: 'List crece, Map busca por clave, Set no repite. try/catch atrapa el error y finally corre siempre.'
  };

  L['java-backend'] = {
    resumen: 'En backend importa tanto escribir código como decidir bien, detectar fallas y cuidar los datos.',
    secciones: [
      { t: 'Qué hace un backend', p: 'Recibe pedidos (de una página o una app), aplica reglas, guarda y lee datos de una base de datos y devuelve respuestas. Es la parte que corre en el servidor.' },
      { t: 'Elegir la estructura correcta', p: 'Para buscar por clave rápido, usá HashMap. Recorrer una lista cada vez se vuelve lento al crecer: con 1.000.000 de usuarios, la diferencia es enorme.', code: 'Map<Integer, Usuario> porId = new HashMap<>();\nporId.put(7, new Usuario("Ana"));\nUsuario u = porId.get(7);   // directo, sin recorrer' },
      { t: 'API REST y códigos de estado', p: 'Una API REST usa los verbos HTTP: GET (leer), POST (crear), PUT (reemplazar), PATCH (cambiar una parte), DELETE (borrar). La respuesta incluye un código:', lista: ['200 OK: salió bien.', '201 Created: se creó un recurso.', '400 Bad Request: el pedido está mal formado.', '401 / 403: no autenticado / sin permiso.', '404 Not Found: el recurso no existe.', '500: falla interna del servidor.'] },
      { t: 'Capas: controlador, servicio, repositorio', p: 'Un backend ordenado separa responsabilidades: el controlador recibe el pedido, el servicio tiene la lógica y el repositorio habla con la base de datos. Así cada parte se prueba y se cambia por separado.' },
      { t: 'Seguridad básica', p: 'Dos reglas que nunca se rompen:', lista: ['Nunca armes SQL pegando texto del usuario (inyección SQL): usá consultas parametrizadas.', 'Las contraseñas se guardan con un hash con sal (bcrypt o argon2), jamás en texto plano.'], code: 'PreparedStatement ps = con.prepareStatement(\n    "SELECT * FROM usuarios WHERE email = ?");\nps.setString(1, email);   // el dato nunca se mezcla con el SQL\nResultSet rs = ps.executeQuery();' },
      { t: 'NullPointerException', p: 'Llamar a un método sobre null lanza NullPointerException: compila, pero falla al ejecutar. Validá los datos o usá Optional.', code: 'String s = null;\n// s.length();   // NullPointerException\nif (s != null) {\n    System.out.println(s.length());\n}' }
    ],
    errores: ['Devolver siempre 200 aunque haya habido un error.', 'Guardar contraseñas sin cifrar.', 'Confiar en los datos que llegan: siempre hay que validarlos.', 'Mezclar la lógica del negocio dentro del controlador.'],
    probalo: 'Pensá en una API de una biblioteca: ¿qué verbo y qué ruta usarías para listar libros, crear uno, y borrar uno? ¿Qué código devolverías si el libro no existe?',
    recordar: 'GET lee, POST crea, DELETE borra. 404 = no existe, 500 = falla del servidor. Nunca concatenes SQL con datos del usuario.'
  };

  L['java-exp'] = {
    resumen: 'Streams, igualdad de objetos, concurrencia y diseño: lo que se evalúa en entrevistas de nivel avanzado.',
    secciones: [
      { t: 'Streams: procesar colecciones', p: 'Un stream permite describir qué querés hacer con los datos (filtrar, transformar, juntar) en lugar de cómo, con bucles.', code: 'List<Integer> n = List.of(1, 2, 3, 4, 5, 6);\nint sumaPares = n.stream()\n    .filter(x -> x % 2 == 0)\n    .mapToInt(Integer::intValue)\n    .sum();\nSystem.out.println(sumaPares);   // 12' },
      { t: 'Operaciones intermedias y finales', p: 'filter, map y sorted construyen la receta; collect, count, sum o forEach la ejecutan. Hasta que no hay una operación final, no se procesa nada.', code: 'List<String> nombres = List.of("ana", "luis", "ema");\nList<String> mayus = nombres.stream()\n    .map(String::toUpperCase)\n    .collect(Collectors.toList());\nSystem.out.println(mayus);   // [ANA, LUIS, EMA]' },
      { t: 'equals y hashCode', p: 'Dos objetos son "iguales" solo si vos lo definís con equals. Si sobrescribís equals, tenés que sobrescribir hashCode también; si no, los HashMap y HashSet se comportan mal.', nota: 'Regla de oro: si dos objetos son equals, deben tener el mismo hashCode.' },
      { t: 'Concurrencia y condiciones de carrera', p: 'Si dos hilos modifican la misma variable a la vez, pueden pisarse y el resultado depende del azar (condición de carrera). Se resuelve con synchronized, locks o clases atómicas.', code: 'AtomicInteger contador = new AtomicInteger();\ncontador.incrementAndGet();   // seguro entre hilos' },
      { t: 'finally y Optional', p: 'finally se ejecuta siempre, incluso si hay return o excepción. Optional evita devolver null: obliga a quien usa el resultado a pensar en el caso vacío.', code: 'Optional<String> buscar(String id) {\n    return Optional.ofNullable(mapa.get(id));\n}\nString nombre = buscar("7").orElse("sin dato");' },
      { t: 'Principios de diseño', p: 'Dos ideas que se preguntan mucho: programar contra interfaces (no contra clases concretas) y favorecer la composición sobre la herencia.' }
    ],
    errores: ['Sobrescribir equals sin hashCode.', 'Esperar que un stream haga algo sin operación final.', 'Compartir variables mutables entre hilos sin sincronizar.', 'Devolver null donde un Optional sería más claro.'],
    probalo: 'Con streams, de una lista de nombres, obtené los que tienen más de 3 letras, en mayúsculas y ordenados alfabéticamente.',
    recordar: 'equals y hashCode van de a pares. Un stream no corre hasta la operación final. finally siempre se ejecuta.'
  };

  L['web-base'] = {
    resumen: 'Una página web se arma con tres piezas que trabajan juntas: HTML es la estructura, CSS el aspecto y JavaScript el comportamiento.',
    secciones: [
      { t: 'Las tres piezas', p: 'Pensá en una casa: el HTML son las paredes y habitaciones, el CSS la pintura y los muebles, y el JavaScript la electricidad que hace que las cosas funcionen.', lista: ['HTML: qué hay en la página (títulos, textos, imágenes, botones).', 'CSS: cómo se ve (colores, tamaños, posiciones).', 'JavaScript: qué hace (responder a un clic, validar un formulario).'] },
      { t: 'Esqueleto de una página', p: 'Toda página HTML tiene la misma estructura básica:', code: '<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <title>Mi página</title>\n  <link rel="stylesheet" href="css/estilos.css">\n</head>\n<body>\n  <h1>Hola</h1>\n  <script src="js/app.js"></script>\n</body>\n</html>' },
      { t: 'Etiquetas más usadas', p: 'Cada etiqueta tiene un significado:', lista: ['h1 a h6: títulos.', 'p: párrafos.', 'a: enlaces (con href).', 'img: imágenes (con src y alt).', 'ul / ol / li: listas.', 'div: un contenedor genérico.', 'button, input, form: botones y formularios.'] },
      { t: 'CSS: selectores y propiedades', p: 'Una regla CSS elige elementos con un selector y les aplica propiedades.', code: 'h1 {\n  color: crimson;\n}\n.tarjeta {\n  background: #f5f5f5;\n  padding: 16px;\n}\n#principal {\n  max-width: 600px;\n}' },
      { t: 'Cómo se conectan los archivos', p: 'El HTML enlaza al CSS con link y al JavaScript con script. Las rutas se escriben desde la carpeta donde está cada archivo.' },
      { t: 'Organización de carpetas', p: 'Una estructura típica:', code: 'mi-sitio/\n  index.html\n  css/\n    estilos.css\n  js/\n    app.js\n  img/\n    logo.png' }
    ],
    errores: ['Escribir mal la ruta del archivo CSS o JS: no carga y no da error visible.', 'Olvidar cerrar una etiqueta.', 'Poner el script antes de que exista el elemento que usa.', 'Confundir clase (.nombre) con identificador (#nombre) en CSS.'],
    probalo: 'Armá un index.html con un título, un párrafo y un botón, enlazado a un estilos.css que pinte el título de azul.',
    recordar: 'HTML estructura, CSS estilo, JavaScript comportamiento. Si algo no se ve, revisá primero la ruta del archivo.'
  };

  L['web-proyecto'] = {
    resumen: 'Cómo detectar errores en un proyecto con varios archivos: revisá de afuera hacia adentro y seguí el camino del dato.',
    secciones: [
      { t: 'Un método para buscar errores', p: 'Cuando algo no funciona, no cambies cosas al azar. Seguí estos pasos:', lista: ['1. Reproducí el problema: ¿qué esperabas y qué pasa?', '2. Abrí la consola del navegador: ¿hay errores en rojo? Dicen el archivo y la línea.', '3. Revisá que cada archivo se cargue (pestaña Red / Network).', '4. Seguí el camino: HTML → CSS → JS, comprobando que los nombres coincidan.', '5. Cambiá una sola cosa por vez y probá.'] },
      { t: 'Errores clásicos de rutas', p: 'Los más comunes: una carpeta mal escrita (data vs datos), mayúsculas distintas (Logo.png vs logo.png), o una ruta relativa que cambia según dónde esté el archivo.', code: '<!-- el archivo está en js/app.js -->\n<script src="app.js"></script>      <!-- no lo encuentra -->\n<script src="js/app.js"></script>   <!-- correcto -->' },
      { t: 'Selectores que no coinciden', p: 'Si el CSS o el JS buscan una clase o id que no existe, no pasa nada visible: simplemente no se aplica.', code: '<h1 id="titulo">Hola</h1>\n\n/* CSS */\n#titulos { color: red; }   /* no coincide: falta o sobra una letra */\n#titulo  { color: red; }   /* coincide */' },
      { t: 'Errores de JavaScript con el DOM', p: 'Si el script se ejecuta antes de que exista el elemento, getElementById devuelve null y falla. Poné el script al final del body o usá defer.', code: '<script src="js/app.js" defer></script>' },
      { t: 'Leer el mensaje de error', p: 'Un error como "Cannot read properties of null" casi siempre significa: busqué un elemento que no existe. Un error 404 en la pestaña Red significa: la ruta del archivo está mal.' }
    ],
    errores: ['Cambiar varias cosas a la vez y no saber cuál arregló el problema.', 'No mirar la consola del navegador.', 'Confiar en la memoria en vez de comparar nombres letra por letra.', 'Olvidar guardar el archivo antes de recargar.'],
    probalo: 'Abrí cualquier página en tu navegador, apretá F12 y mirá la consola y la pestaña Red. ¿Podés encontrar qué archivos se cargaron?',
    recordar: 'Consola primero. Después comparar nombres y rutas letra por letra, y cambiar una sola cosa por vez.'
  };

  L['web-eventos'] = {
    resumen: 'Los eventos hacen que la página responda al usuario; el DOM es el árbol de la página que JavaScript puede leer y modificar.',
    secciones: [
      { t: 'El DOM', p: 'Cuando el navegador lee el HTML, arma un árbol de objetos llamado DOM. JavaScript lo usa para buscar elementos y cambiarlos.', code: '<h1 id="titulo">Hola</h1>\n\n// JavaScript:\nconst t = document.getElementById("titulo");\nt.textContent = "Chau";\nt.style.color = "crimson";' },
      { t: 'Buscar elementos', p: 'Las formas más usadas:', code: 'document.getElementById("titulo");        // por id\ndocument.querySelector(".tarjeta");       // el primero que coincide\ndocument.querySelectorAll("li");          // todos los que coinciden' },
      { t: 'Eventos', p: 'Un evento es algo que pasa: un clic, una tecla, el envío de un formulario. Con addEventListener decís qué hacer cuando ocurra.', code: 'const boton = document.querySelector("#saludar");\nboton.addEventListener("click", () => {\n  alert("¡Hola!");\n});' },
      { t: 'Formularios', p: 'Un formulario recarga la página al enviarse. Para evitarlo, usás preventDefault. El valor de un campo se lee con .value (siempre como texto).', code: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const nombre = form.nombre.value;\n  saludo.textContent = "Hola, " + nombre;\n});' },
      { t: 'Cambiar clases y contenido', p: 'En lugar de cambiar estilos uno por uno, es más prolijo agregar o quitar clases CSS.', code: 'el.classList.add("activo");\nel.classList.remove("activo");\nel.classList.toggle("oculto");\nlista.innerHTML = "";   // vacía el contenido' },
      { t: 'Pedir datos con fetch', p: 'fetch pide datos a un archivo o a una API. Devuelve una promesa; con async/await se lee más cómodo.', code: 'async function cargar() {\n  const r = await fetch("datos/usuarios.json");\n  const lista = await r.json();\n  console.log(lista);\n}\ncargar();' }
    ],
    errores: ['Olvidar preventDefault en un formulario (la página se recarga).', 'Buscar un elemento que todavía no existe (null).', 'Leer .value antes de que el usuario escriba.', 'Usar innerHTML con datos del usuario (riesgo de seguridad): preferí textContent.'],
    probalo: 'Armá una página con un campo de texto, un botón y un párrafo vacío. Al hacer clic, que el párrafo muestre lo que escribió la persona.',
    recordar: 'querySelector busca, addEventListener escucha, preventDefault frena el envío del formulario y textContent es más seguro que innerHTML.'
  };
})();
