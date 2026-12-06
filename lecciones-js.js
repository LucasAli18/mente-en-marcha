/* Mente en Marcha — Teoría ampliada de JavaScript (reemplaza las versiones cortas).
   Formato: { resumen, secciones: [{ t, p (texto o lista de párrafos), lista?, code?, nota? }], errores?, probalo?, recordar } */
(function () {
  var L = window.MENTE.lecciones;

  L['variables'] = {
    resumen: 'Una variable es una cajita con nombre donde guardás un dato para usarlo después. Es lo primero que se aprende en cualquier lenguaje.',
    secciones: [
      { t: '¿Qué es una variable?', p: ['Un programa trabaja con datos: nombres, edades, precios. Para no repetir el dato cada vez, le ponés una etiqueta y lo guardás. Esa etiqueta es el nombre de la variable.', 'Con el signo = no preguntás si algo es igual: le decís a la computadora "guardá este valor en esta cajita".'], code: 'let edad = 25;          // crea la variable edad y guarda 25\nlet nombre = "Ana";     // un texto va entre comillas\nconsole.log(nombre, edad); // muestra: Ana 25' },
      { t: 'let, const y var', p: 'JavaScript tiene tres palabras para crear variables. Hoy se usan solo dos:', lista: ['const: el valor no se puede reasignar. Usala por defecto: protege tus datos de cambios por accidente.', 'let: el valor puede cambiar más adelante (un contador, un total que va creciendo).', 'var: es la forma antigua. Tiene reglas raras de alcance; en código nuevo conviene evitarla.'], code: 'const pi = 3.14;\nlet puntos = 0;\npuntos = puntos + 10;   // válido: puntos ahora vale 10\n// pi = 3;              // daría error: pi es const' },
      { t: 'Tipos de datos básicos', p: 'Cada valor tiene un tipo, y el tipo decide qué podés hacer con él.', lista: ['number: números, con o sin decimales (5, 3.14).', 'string: texto, siempre entre comillas ("hola").', 'boolean: verdadero o falso (true / false).', 'undefined: una variable creada que todavía no tiene valor.', 'null: "vacío a propósito".'], code: 'console.log(typeof 5);        // "number"\nconsole.log(typeof "5");      // "string"\nconsole.log(typeof true);     // "boolean"\nlet sinValor;\nconsole.log(sinValor);        // undefined' },
      { t: 'Operar con variables', p: ['Con números usás + - * / y % (el resto de una división). Con textos, el + los pega.', 'Para armar frases es más cómodo usar comillas invertidas (`) y poner las variables dentro de ${ }.'], code: 'let a = 7, b = 2;\nconsole.log(a + b);   // 9\nconsole.log(a % b);   // 1  (resto de 7 / 2)\nconst nombre = "Ana";\nconsole.log(`Hola, ${nombre}. Tenés ${a} años.`);' },
      { t: 'Cómo ponerle nombre a una variable', p: 'Un buen nombre explica qué guarda. El código se lee muchas más veces de las que se escribe.', lista: ['No puede empezar con un número ni tener espacios.', 'Se usa camelCase: primeraPalabraEnMinuscula y SiguientesConMayuscula (precioFinal).', 'JavaScript distingue mayúsculas: edad y Edad son variables distintas.', 'Evitá nombres como x1 o dato: mejor precioUnitario o cantidadDeAlumnos.'] }
    ],
    errores: ['"5" + 5 da "55": si uno de los valores es texto, el + pega en vez de sumar.', 'Usar una variable antes de crearla (da un error de referencia).', 'Escribir mal el nombre: nombre y Nombre no son lo mismo.', 'Intentar cambiar una const.'],
    probalo: 'Creá const nombre y let edad con tus datos. Mostrá "Hola, [nombre]. Tenés [edad] años." con comillas invertidas. Después sumale 1 a edad y mostrala de nuevo.',
    recordar: 'const por defecto, let si va a cambiar. Los textos llevan comillas y el = guarda, no compara.'
  };

  L['condicionales'] = {
    resumen: 'Un condicional hace que el programa tome decisiones: ejecuta un bloque solo si algo es verdadero.',
    secciones: [
      { t: 'La idea: si pasa esto, hacé aquello', p: 'En la vida real decidís todo el tiempo: "si llueve, llevo paraguas". El programa hace lo mismo con if (si) y else (si no).', code: 'let edad = 20;\nif (edad >= 18) {\n  console.log("Mayor de edad");\n} else {\n  console.log("Menor de edad");\n}' },
      { t: 'Operadores de comparación', p: 'Una condición se arma comparando valores. El resultado siempre es true o false.', lista: ['=== igual (compara valor y tipo). Usá siempre este.', '!== distinto.', '>  <  >=  <=  mayor, menor, mayor o igual, menor o igual.'], code: 'console.log(5 === 5);    // true\nconsole.log(5 === "5");  // false (distinto tipo)\nconsole.log(7 !== 3);    // true\nconsole.log(4 >= 4);     // true' },
      { t: 'Combinar condiciones: && || !', p: 'Podés combinar varias preguntas en una sola.', lista: ['&&  significa "y": las dos tienen que ser verdaderas.', '||  significa "o": alcanza con que una sea verdadera.', '!   significa "no": invierte el resultado.'], code: 'const temp = 25, llueve = false;\nif (temp > 20 && !llueve) {\n  console.log("Salgamos a caminar");\n}' },
      { t: 'else if: más de dos caminos', p: 'Cuando hay varias opciones, encadenás else if. Se revisan de arriba hacia abajo y se ejecuta solo la primera que se cumple.', code: 'let nota = 7;\nif (nota >= 9) {\n  console.log("Sobresaliente");\n} else if (nota >= 6) {\n  console.log("Aprobado");\n} else {\n  console.log("A recuperar");\n}' },
      { t: 'Valores "truthy" y "falsy"', p: 'JavaScript trata algunos valores como falsos dentro de un if: 0, "" (texto vacío), null, undefined y NaN. Todo lo demás cuenta como verdadero.', nota: 'Ojo: el texto "0" y el texto "false" cuentan como verdaderos, porque no están vacíos.' }
    ],
    errores: ['Usar un solo = dentro del if: eso asigna, no compara.', 'Olvidar las llaves { } cuando el bloque tiene más de una línea.', 'Ordenar mal los else if: poné primero la condición más específica.', 'Comparar un número con un texto usando === y esperar que sean iguales.'],
    probalo: 'Escribí un programa con const nota = 7 que muestre "Sobresaliente" si es 9 o más, "Aprobado" si es 6 o más, y "A recuperar" en otro caso. Probá con varias notas.',
    recordar: 'Para comparar usá ===. Las condiciones se revisan de arriba hacia abajo y solo corre el primer bloque que se cumple.'
  };

  L['bucles'] = {
    resumen: 'Un bucle repite un bloque de código sin que lo escribas muchas veces. Las computadoras son excelentes para repetir.',
    secciones: [
      { t: 'Para qué sirven', p: 'Imaginá mostrar los números del 1 al 100: escribir 100 líneas es absurdo. Con un bucle lo hacés en tres.', code: 'for (let i = 1; i <= 3; i++) {\n  console.log("Vuelta", i);\n}\n// Vuelta 1, Vuelta 2, Vuelta 3' },
      { t: 'for: cuando sabés cuántas veces', p: 'Tiene tres partes separadas por punto y coma:', lista: ['Inicio: let i = 1 (dónde empieza).', 'Condición: i <= 3 (hasta cuándo sigue).', 'Avance: i++ (cómo cambia en cada vuelta; i++ suma 1).'], code: 'for (let i = 10; i >= 0; i -= 5) {\n  console.log(i); // 10, 5, 0\n}' },
      { t: 'while: mientras algo sea verdadero', p: 'Se usa cuando no sabés de antemano cuántas vueltas hacen falta. Revisá siempre que algo cambie dentro del bucle, o nunca termina.', code: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\nconsole.log("¡Despegue!");' },
      { t: 'Recorrer una lista', p: 'Con for...of recorrés cada elemento de una lista sin manejar posiciones a mano.', code: 'const frutas = ["manzana", "pera", "uva"];\nfor (const fruta of frutas) {\n  console.log(fruta);\n}' },
      { t: 'Patrones muy usados', p: 'Dos patrones aparecen todo el tiempo: acumular (sumar, juntar) y contar (cuántos cumplen algo).', code: 'let suma = 0;\nlet pares = 0;\nfor (let i = 1; i <= 10; i++) {\n  suma = suma + i;\n  if (i % 2 === 0) pares++;\n}\nconsole.log(suma, pares); // 55 5' },
      { t: 'break y continue', p: 'break corta el bucle por completo. continue salta a la siguiente vuelta sin terminar la actual.', code: 'for (let i = 1; i <= 10; i++) {\n  if (i === 3) continue; // se salta el 3\n  if (i === 6) break;    // corta en el 6\n  console.log(i);        // 1, 2, 4, 5\n}' }
    ],
    errores: ['Bucle infinito: la condición nunca deja de ser verdadera (te olvidaste del i++).', 'Equivocarse por uno: usar < en vez de <= (o al revés) y quedarse una vuelta corto o largo.', 'Declarar la variable acumuladora adentro del bucle: se reinicia en cada vuelta.', 'Cambiar la lista mientras la recorrés.'],
    probalo: 'Escribí un bucle que sume los números del 1 al 100 y muestre el total (debería dar 5050). Después cambialo para que sume solo los pares.',
    recordar: 'Todo bucle necesita inicio, una condición de fin y algo que lo acerque a ese fin. Si no avanza, nunca termina.'
  };

  L['funciones'] = {
    resumen: 'Una función es un bloque con nombre que podés reutilizar. Recibe datos, hace algo con ellos y devuelve un resultado.',
    secciones: [
      { t: 'Para qué sirven', p: 'Si repetís el mismo código en cinco lugares y después tenés que cambiarlo, tenés que acordarte de los cinco. Con una función lo escribís una vez y lo usás cuantas veces quieras.', code: 'function saludar(nombre) {\n  return "Hola, " + nombre + "!";\n}\nconsole.log(saludar("Ana"));  // Hola, Ana!\nconsole.log(saludar("Luis")); // Hola, Luis!' },
      { t: 'Partes de una función', p: 'Definir una función es como escribir una receta; llamarla es cocinarla.', lista: ['Nombre: describe lo que hace (calcularTotal, esPar).', 'Parámetros: los datos que recibe, entre paréntesis.', 'Cuerpo: el código entre llaves.', 'return: el resultado que entrega. Después del return, la función termina.'], code: 'function sumar(a, b) {   // a y b son parámetros\n  return a + b;\n}\nconst resultado = sumar(2, 3); // 2 y 3 son argumentos\nconsole.log(resultado);        // 5' },
      { t: 'Sin return no hay resultado', p: 'Si olvidás el return, la función devuelve undefined. Es uno de los errores más comunes de quien empieza.', code: 'function resta(a, b) {\n  a - b;          // falta el return: devuelve undefined\n}\nconsole.log(resta(5, 2)); // undefined' },
      { t: 'Funciones flecha', p: 'Hay una forma más corta de escribir funciones, muy usada en el código moderno.', code: 'const doble = (n) => n * 2;\nconst saludo = (nombre) => `Hola, ${nombre}`;\nconsole.log(doble(4));      // 8\nconsole.log(saludo("Ana")); // Hola, Ana' },
      { t: 'Alcance de las variables', p: 'Una variable creada dentro de una función solo existe ahí adentro. Desde afuera no la ves.', code: 'function f() {\n  const secreto = 42;\n  return secreto;\n}\nconsole.log(f());       // 42\n// console.log(secreto); // error: no existe acá' },
      { t: 'Funciones que usan otras funciones', p: 'Las funciones se pueden combinar: cada una hace una cosa chica y bien hecha.', code: 'const esPar = (n) => n % 2 === 0;\nfunction contarPares(lista) {\n  let c = 0;\n  for (const n of lista) if (esPar(n)) c++;\n  return c;\n}\nconsole.log(contarPares([1, 2, 3, 4])); // 2' }
    ],
    errores: ['Olvidar el return.', 'Confundir imprimir con devolver: console.log muestra, return entrega el valor para usarlo.', 'Llamar a la función sin paréntesis (saludar en vez de saludar()).', 'Pasar los argumentos en distinto orden que los parámetros.'],
    probalo: 'Escribí una función promedio(a, b) que devuelva el promedio de dos números, y otra esPar(n) que devuelva true o false. Probalas con tres valores cada una.',
    recordar: 'Parámetro: el nombre al definir. Argumento: el valor al llamar. return entrega el resultado y corta la función.'
  };

  L['listas'] = {
    resumen: 'Una lista (array) guarda varios valores en orden. Cada uno tiene una posición, y la primera es la 0.',
    secciones: [
      { t: 'Crear y leer', p: 'Se escriben entre corchetes. Para leer un elemento usás su posición (índice). Contá desde cero: el primero es el 0.', code: 'const frutas = ["manzana", "pera", "uva"];\nconsole.log(frutas[0]);        // manzana\nconsole.log(frutas[2]);        // uva\nconsole.log(frutas.length);    // 3\nconsole.log(frutas[frutas.length - 1]); // uva (el último)' },
      { t: 'Agregar y quitar', p: 'Hay métodos para modificar una lista:', lista: ['push(x): agrega al final.', 'pop(): saca el último.', 'unshift(x): agrega al principio.', 'shift(): saca el primero.'], code: 'const nums = [1, 2];\nnums.push(3);      // [1, 2, 3]\nnums.unshift(0);   // [0, 1, 2, 3]\nnums.pop();        // [0, 1, 2]\nconsole.log(nums);' },
      { t: 'Buscar', p: 'Para saber si algo está en la lista, o dónde:', code: 'const letras = ["a", "b", "c"];\nconsole.log(letras.includes("b"));  // true\nconsole.log(letras.indexOf("c"));   // 2\nconsole.log(letras.indexOf("z"));   // -1 (no está)' },
      { t: 'Recorrer una lista', p: 'Con for...of recorrés los elementos; con un for común usás las posiciones.', code: 'const precios = [100, 250, 80];\nlet total = 0;\nfor (const p of precios) {\n  total += p;\n}\nconsole.log(total); // 430' },
      { t: 'Cortar y ordenar', p: 'slice copia un pedazo sin tocar la original. sort ordena, pero ojo: por defecto ordena como texto.', code: 'const n = [10, 9, 1];\nconsole.log(n.slice(0, 2));             // [10, 9]\nconsole.log([...n].sort());             // [1, 10, 9] (como texto)\nconsole.log([...n].sort((a, b) => a - b)); // [1, 9, 10]' },
      { t: 'Listas de listas y copias', p: 'Una lista puede contener listas (como una tabla). Y para copiar una lista usá spread: con b = a ambas variables apuntan a la misma.', code: 'const tabla = [[1, 2], [3, 4]];\nconsole.log(tabla[1][0]); // 3\nconst a = [1, 2];\nconst b = [...a, 3];\nconsole.log(a, b);        // [1, 2] [1, 2, 3]' }
    ],
    errores: ['Pedir la posición n cuando el último es n - 1 (el índice empieza en 0).', 'Leer una posición que no existe: devuelve undefined.', 'Ordenar números con sort() sin función: queda [1, 10, 9].', 'Modificar una lista mientras la recorrés.'],
    probalo: 'Creá una lista de 5 números. Mostrá el primero, el último y la cantidad. Agregá uno al final, y calculá la suma de todos con un bucle.',
    recordar: 'El primer elemento es el 0 y el último es length - 1. push agrega al final y pop saca el último.'
  };

  L['js-obj'] = {
    resumen: 'Un objeto agrupa datos relacionados con pares clave: valor. Es la forma natural de representar cosas del mundo real.',
    secciones: [
      { t: 'Por qué objetos', p: 'Una persona tiene nombre, edad y ciudad. En vez de tres variables sueltas, las juntás en un solo objeto y las movés como una unidad.', code: 'const persona = {\n  nombre: "Ana",\n  edad: 30,\n  ciudad: "Rosario"\n};\nconsole.log(persona.nombre);     // Ana\nconsole.log(persona["ciudad"]);  // Rosario' },
      { t: 'Leer, cambiar y agregar', p: 'Con el punto (o corchetes) leés y modificás propiedades. Si asignás una que no existe, se crea.', code: 'persona.edad = 31;            // cambia\npersona.email = "ana@mail.com"; // agrega\ndelete persona.ciudad;        // borra\nconsole.log(persona);' },
      { t: 'Recorrer un objeto', p: 'Object.keys, Object.values y Object.entries te dan las claves, los valores o los pares.', code: 'const stock = { manzana: 5, pera: 2 };\nfor (const clave of Object.keys(stock)) {\n  console.log(clave, stock[clave]);\n}\nconsole.log(Object.entries(stock)); // [["manzana",5],["pera",2]]' },
      { t: 'Objetos con funciones: métodos', p: 'Una propiedad puede guardar una función. Se llama método y puede usar los datos del propio objeto con this.', code: 'const cuenta = {\n  saldo: 100,\n  depositar(monto) {\n    this.saldo += monto;\n  }\n};\ncuenta.depositar(50);\nconsole.log(cuenta.saldo); // 150' },
      { t: 'Listas de objetos', p: 'Lo más común en programas reales: una lista donde cada elemento es un objeto (productos, usuarios, pedidos).', code: 'const productos = [\n  { nombre: "Cuaderno", precio: 800 },\n  { nombre: "Lapicera", precio: 250 }\n];\nlet total = 0;\nfor (const p of productos) total += p.precio;\nconsole.log(total); // 1050' },
      { t: 'Copiar con spread', p: 'Si hacés b = a con objetos, no copiás: las dos variables apuntan al mismo objeto. Para copiar de verdad usá ... (spread).', code: 'const a = { x: 1 };\nconst b = a;          // misma cosa\nconst c = { ...a };   // copia nueva\nb.x = 99;\nconsole.log(a.x, c.x); // 99 1' }
    ],
    errores: ['Escribir mal la clave: persona.Nombre no es persona.nombre (da undefined).', 'Creer que b = a copia el objeto: ambos apuntan al mismo.', 'Usar punto con claves que están en una variable: ahí hace falta objeto[variable].', 'Olvidar las comas entre propiedades.'],
    probalo: 'Creá un objeto alumno con nombre, notas (una lista) y un método promedio() que devuelva el promedio de las notas.',
    recordar: 'Se accede con punto o corchetes. Las claves distinguen mayúsculas y, al copiar un objeto, usá { ...original }.'
  };

  L['js-ho'] = {
    resumen: 'map, filter y reduce transforman listas sin escribir bucles a mano. Son la base de gran parte del código JavaScript profesional.',
    secciones: [
      { t: 'La idea: funciones que reciben funciones', p: 'En JavaScript podés pasarle una función a otra como si fuera un dato. map, filter y reduce reciben una función y la aplican a cada elemento de la lista.' },
      { t: 'map: transformar cada elemento', p: 'Devuelve una lista nueva del mismo tamaño, con cada elemento transformado. No modifica la original.', code: 'const nums = [1, 2, 3];\nconst dobles = nums.map((n) => n * 2);\nconsole.log(dobles); // [2, 4, 6]\nconsole.log(nums);   // [1, 2, 3] sigue igual' },
      { t: 'filter: quedarse con algunos', p: 'La función que le pasás devuelve true o false. Se queda solo con los elementos donde dio true.', code: 'const edades = [12, 20, 15, 30];\nconst mayores = edades.filter((e) => e >= 18);\nconsole.log(mayores); // [20, 30]' },
      { t: 'reduce: juntar todo en un valor', p: 'Va acumulando un resultado. Recibe una función con el acumulado y el elemento actual, y un valor inicial.', code: 'const precios = [100, 250, 80];\nconst total = precios.reduce((acum, p) => acum + p, 0);\nconsole.log(total); // 430' },
      { t: 'Encadenarlos', p: 'Como cada uno devuelve una lista, se pueden encadenar para resolver problemas en pocas líneas.', code: 'const productos = [\n  { nombre: "Cuaderno", precio: 800 },\n  { nombre: "Mochila", precio: 15000 },\n  { nombre: "Lapicera", precio: 250 }\n];\nconst totalBaratos = productos\n  .filter((p) => p.precio < 1000)\n  .map((p) => p.precio)\n  .reduce((a, b) => a + b, 0);\nconsole.log(totalBaratos); // 1050' },
      { t: 'Otros métodos útiles', p: 'find devuelve el primero que cumple, some pregunta si alguno cumple y every si todos cumplen.', code: 'const n = [3, 8, 5];\nconsole.log(n.find((x) => x > 4));   // 8\nconsole.log(n.some((x) => x > 7));   // true\nconsole.log(n.every((x) => x > 4));  // false' }
    ],
    errores: ['Olvidar el valor inicial de reduce (0 para sumas): con listas vacías da error.', 'Usar map cuando querías filtrar (map no descarta elementos).', 'Olvidar el return cuando la función flecha lleva llaves.', 'Creer que map modifica la lista original: devuelve una nueva.'],
    probalo: 'Con la lista [4, 7, 10, 3], usá filter para quedarte con los mayores a 5, map para duplicarlos y reduce para sumarlos. El resultado debería ser 34.',
    recordar: 'map transforma, filter selecciona, reduce junta. Ninguno modifica la lista original.'
  };

  L['js-exp'] = {
    resumen: 'Closures y asincronía: lo que más se pregunta en entrevistas de nivel avanzado, y la clave para entender cómo piensa JavaScript.',
    secciones: [
      { t: 'Closures: funciones con memoria', p: ['Un closure es una función que recuerda las variables del lugar donde fue creada, aunque se la use después y desde afuera.', 'Sirven para tener datos privados y para fabricar funciones configuradas.'], code: 'function contador() {\n  let c = 0;\n  return () => ++c;\n}\nconst a = contador();\na(); a();\nconsole.log(a()); // 3 (la variable c "sobrevive")\nconst b = contador();\nconsole.log(b()); // 1 (otro contador independiente)' },
      { t: 'var vs let en bucles', p: 'Una trampa clásica: con var, todas las funciones creadas en el bucle comparten la misma variable. Con let, cada vuelta tiene la suya.', code: 'const fs = [];\nfor (var i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(fs.map((f) => f())); // [3, 3, 3]\n\nconst gs = [];\nfor (let j = 0; j < 3; j++) gs.push(() => j);\nconsole.log(gs.map((g) => g())); // [0, 1, 2]' },
      { t: 'Asincronía: no esperar bloqueando', p: 'Algunas tareas tardan (pedir datos a internet, leer un archivo). JavaScript no se queda esperando: sigue con lo demás y retoma cuando el resultado está listo.' },
      { t: 'El event loop', p: 'JavaScript ejecuta primero todo el código normal. Después atiende las tareas pendientes: primero las promesas (microtareas) y luego los temporizadores (setTimeout).', code: 'console.log("1");\nsetTimeout(() => console.log("3"), 0);\nPromise.resolve().then(() => console.log("2.5"));\nconsole.log("2");\n// Orden: 1, 2, 2.5, 3' },
      { t: 'Promesas y async/await', p: 'Una promesa representa un resultado que llegará. Con async/await se lee como código normal. Toda función async devuelve una promesa.', code: 'const esperar = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function main() {\n  await esperar(100);\n  return "listo";\n}\nmain().then((v) => console.log(v)); // listo' },
      { t: 'Manejar errores asíncronos', p: 'Con async/await se usa try/catch igual que en código normal.', code: 'async function cargar() {\n  try {\n    throw new Error("falló");\n  } catch (e) {\n    return "se recuperó: " + e.message;\n  }\n}\ncargar().then(console.log);' }
    ],
    errores: ['Olvidar el await: obtenés una promesa en vez del valor.', 'Esperar que el código asíncrono termine "antes" del código que sigue.', 'Usar var dentro de bucles con funciones.', 'No capturar errores de una promesa (unhandled rejection).'],
    probalo: 'Escribí una función crearSumador(n) que devuelva una función que le sume n a lo que reciba. Probala con crearSumador(5)(10).',
    recordar: 'Un closure recuerda su entorno. Primero corre todo lo síncrono, después las promesas y al final los setTimeout.'
  };
})();
