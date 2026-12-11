/* Mente en Marcha — Proyecto integrador "Canchas del club" (Java + PostgreSQL + React).
   Los ejercicios con código Java se validan con javac real; el resto es de lectura y razonamiento. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'experto'; })[0].subs.push(
    { id: 'pe-club', nombre: 'Proyecto integrador: canchas del club', icono: '🏗️', intro: 'Back-end en Java, base PostgreSQL con Docker y front en React: tres piezas, dos verificadores y una entrega completa.' }
  );

  var X = [];
  var s = 'pe-club';
  function T(id, level, t, q, a) { X.push({ id: id, sub: s, type: 'tarjeta', level: level, t: t, q: q, a: a }); }
  function D(id, level, t, prompt, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'decidir', level: level, t: t, prompt: prompt, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function J(type, id, level, t, extra) {
    var e = { id: id, sub: s, type: type, level: level, t: t, jctx: extra.jctx || 'main', answer: 0 };
    for (var k in extra) e[k] = extra[k];
    delete e.jctx; e.jctx = extra.jctx || 'main';
    e.options = [extra.ok].concat(extra.bad); delete e.ok; delete e.bad;
    e.hints = [extra.hint]; delete e.hint;
    X.push(e);
  }

  T('pcc-01', 1, 'Qué es un proyecto integrador', '¿Qué diferencia a un proyecto integrador de los proyectos anteriores?', 'Junta todas las piezas: un back-end con reglas de negocio, una base de datos real, un front que lo consume y la forma de ejecutarlo todo en otra computadora. Se evalúa que funcione completo, no solo cada parte.');
  T('pcc-02', 2, 'Tres piezas, tres puertos', '¿Qué puertos usa cada pieza del proyecto en desarrollo?', 'PostgreSQL en el 5432 (Docker), el back-end Spring en el 8080 y el front de Vite en el 5173. El front le pide los datos al back-end (con el proxy de Vite) y el back-end se los pide a la base.');
  T('pcc-03', 2, 'Perfiles de Spring', '¿Para qué sirven los perfiles de Spring (application-postgres.properties)?', 'Para tener distintas configuraciones según dónde corre la app. Por defecto usa H2 en memoria (rápido para desarrollar y probar). Con --spring.profiles.active=postgres usa la base real, tomando la conexión de variables de entorno.');
  D('pcc-04', 2, 'La contraseña de la base', '¿Dónde va la contraseña de la base de datos?', 'En una variable de entorno que lee la aplicación; nunca en el código ni en el repositorio', ['Escrita en application.properties dentro del repositorio', 'En un comentario del README', 'En el código del front'], 'Todo lo que subís a git queda visible para quien lo clone.', 'Los secretos se leen del entorno (${DB_CLAVE}). Si una contraseña real llega a git, hay que considerarla comprometida y cambiarla.');
  D('pcc-05', 2, 'Para qué sirve docker-compose', '¿Qué problema resuelve el docker-compose.yml del proyecto?', 'Levantar la misma versión de PostgreSQL con la misma configuración en cualquier computadora con un solo comando', ['Hace más rápido el front', 'Reemplaza al back-end', 'Compila el código Java'], 'Evita "en mi máquina anda".', 'Con docker compose up cualquiera obtiene una base idéntica, sin instalar PostgreSQL a mano.');
  D('pcc-06', 2, 'Perder los datos al reiniciar', 'Reiniciás el back-end y se borraron todas las reservas. ¿Cuál es la causa más probable?', 'Estás usando H2 en memoria (o create-drop): los datos viven solo mientras la app corre', ['PostgreSQL no guarda datos', 'El front los borró', 'Java no puede guardar datos'], 'Fijate qué perfil está activo.', 'H2 en memoria y ddl-auto=create-drop recrean todo en cada arranque. Con PostgreSQL y un volumen de Docker los datos sobreviven.');
  D('pcc-07', 3, 'ddl-auto en producción', '¿Qué valor de spring.jpa.hibernate.ddl-auto es peligroso para una base con datos reales?', 'create-drop (borra y recrea las tablas en cada arranque)', ['validate', 'none', 'update en una base de práctica'], 'El nombre dice lo que hace.', 'create-drop elimina las tablas al terminar. En una base real se usan migraciones (Flyway o Liquibase) y ddl-auto validate o none.');
  D('pcc-08', 3, 'CORS en producción', 'El front y la API quedan en dominios distintos. ¿Qué configurás en la API?', 'Permitir solo el origen del front (por ejemplo @CrossOrigin(origins = "https://mi-club.example"))', ['Abrir todo con "*" sin pensar', 'Desactivar el navegador de los usuarios', 'Poner el front dentro del back-end sin configurar nada'], 'El navegador bloquea los pedidos a otro origen si la API no lo autoriza.', 'CORS le dice al navegador qué orígenes pueden llamar a la API. Conviene autorizar el origen concreto del front en lugar de todos.');
  D('pcc-09', 2, 'Dónde se calcula el precio', 'El descuento de cada 4.ª reserva, ¿dónde se calcula?', 'En el back-end: el front solo muestra el precio final que devuelve la API', ['En el front, para que sea más rápido', 'En los dos y se comparan', 'En el navegador con localStorage'], 'Quien puede saltear el front puede saltear cualquier cálculo hecho ahí.', 'Los precios y las reglas de negocio se calculan en el servidor, que es lo único en lo que se puede confiar.');
  D('pcc-10', 2, 'Orden de arranque', '¿En qué orden levantás las piezas?', 'Primero la base, después el back-end y por último el front', ['Primero el front, después la base', 'Todas a la vez sin importar el orden', 'Primero el back-end y recién cuando falla, la base'], 'Cada pieza depende de la anterior.', 'El back-end necesita la base para arrancar con PostgreSQL, y el front necesita el back-end para mostrar datos.');
  D('pcc-11', 2, 'Qué no se sube a git', '¿Cuál de estas carpetas va en el .gitignore?', 'node_modules, target y archivos .env con secretos', ['src', 'pom.xml', 'package.json'], 'Se ignora lo que se puede regenerar o es secreto.', 'node_modules y target se regeneran con npm install y mvn package; los .env contienen secretos. El código y los archivos de configuración sí se suben.');

  J('predecir', 'pcc-12', 2, 'Descuento en la 4.ª reserva', { prompt: '¿Qué muestra este código? (el socio ya tiene 3 reservas confirmadas)', lines: ['long previas = 3;', 'int precioHora = 1000;', 'boolean conDescuento = (previas + 1) % 4 == 0;', 'System.out.println(conDescuento ? precioHora / 2 : precioHora);'], ok: '500', bad: ['1000', '250', 'true'], hint: 'Esta sería su reserva número 4.', explain: 'Con 3 previas, la nueva es la 4.ª: (3 + 1) % 4 == 0, así que paga la mitad.' });
  J('predecir', 'pcc-13', 2, 'La 5.ª vuelve a precio normal', { prompt: '¿Qué muestra este código? (el socio ya tiene 4 reservas confirmadas)', lines: ['long previas = 4;', 'int precioHora = 1000;', 'boolean conDescuento = (previas + 1) % 4 == 0;', 'System.out.println(conDescuento ? precioHora / 2 : precioHora);'], ok: '1000', bad: ['500', '2000', 'false'], hint: '(4 + 1) % 4 no es cero.', explain: 'Esta sería la reserva 5: 5 % 4 = 1, no cero. El descuento solo se aplica a las reservas 4, 8, 12...' });
  J('predecir', 'pcc-14', 2, 'Horas libres', { prompt: '¿Qué muestra este código? (las horas 10 y 11 ya están reservadas)', lines: ['List<Integer> ocupadas = List.of(10, 11);', 'List<Integer> libres = java.util.stream.IntStream.rangeClosed(8, 12).boxed().filter(h -> !ocupadas.contains(h)).toList();', 'System.out.println(libres);'], ok: '[8, 9, 12]', bad: ['[10, 11]', '[8, 9, 10, 11, 12]', '[9, 12]'], hint: 'Quedan las horas del rango que no están ocupadas.', explain: 'rangeClosed(8, 12) incluye 8, 9, 10, 11 y 12; el filtro descarta las ocupadas (10 y 11).' });
  J('predecir', 'pcc-15', 2, 'La reserva para hoy no vale', { prompt: '¿Qué muestra este código? (la fecha debe ser posterior a hoy)', lines: ['var hoy = java.time.LocalDate.of(2090, 6, 1);', 'var fecha = java.time.LocalDate.of(2090, 6, 1);', 'System.out.println(fecha.isAfter(hoy));'], ok: 'false', bad: ['true', '0', 'Da error'], hint: 'isAfter pide estrictamente posterior.', explain: 'Una fecha igual a hoy no es posterior a hoy, así que la API la rechaza con 400.' });
  J('bug', 'pcc-16', 2, 'Cazar el error: la mitad del precio', { prompt: 'No compila: "possible lossy conversion from double to int". Tocá la línea con el error y elegí el arreglo.', lines: ['int precio = 1000;', 'int mitad = precio * 0.5;', 'System.out.println(mitad);'], bugLine: 1, ok: 'int mitad = precio / 2;', bad: ['int mitad = precio * 0.5f;', 'int mitad = (int) precio * 0.5;'], hint: 'Multiplicar por 0.5 da un double.', explain: 'precio * 0.5 es un double y no entra en un int sin convertirlo. Dividir por 2 con enteros da directamente un int.' });
  J('hueco', 'pcc-17', 3, 'Excluir las horas ocupadas', { prompt: 'Completá el filtro para quedarte con las horas que no están ocupadas.', lines: ['List<Integer> ocupadas = List.of(10, 11);', 'long libres = java.util.stream.IntStream.rangeClosed(8, 12).boxed().filter(h -> !ocupadas.___(h)).count();', 'System.out.println(libres);'], ok: 'contains', bad: ['equals', 'add', 'size'], hint: 'Hay que preguntar si la lista incluye la hora.', explain: 'contains pregunta si la lista tiene ese valor. equals compara la lista completa con h, y add intenta modificar una lista inmutable.' });
  X.push({ id: 'pcc-18', sub: s, type: 'criterios', level: 3, t: 'Escribir en Java: precioFinal', jctx: 'members',
    prompt: 'Escribí el método estático precioFinal(int precioHora, long previas): cada 4.ª reserva (contando la que se está haciendo) cuesta la mitad; si no, el precio completo.',
    starter: 'public static int precioFinal(int precioHora, long previas) {\n  // tu código acá\n}',
    checks: [
      { desc: 'Declara public static int precioFinal(int, long)', re: 'static\\s+int\\s+precioFinal\\s*\\(\\s*int\\s+\\w+\\s*,\\s*long\\s+\\w+\\s*\\)' },
      { desc: 'Usa el resto de dividir por 4', re: '%\\s*4' },
      { desc: 'Calcula la mitad (/ 2)', re: '/\\s*2' },
      { desc: 'Devuelve el resultado con return', re: '\\breturn\\b' }
    ],
    hints: ['La reserva que se hace es la número previas + 1.', 'return (previas + 1) % 4 == 0 ? precioHora / 2 : precioHora;'],
    solution: 'public static int precioFinal(int precioHora, long previas) {\n  return (previas + 1) % 4 == 0 ? precioHora / 2 : precioHora;\n}' });
  D('pcc-19', 2, 'La cancha llega como texto', 'En el front, el <select> de canchas guarda su valor en un estado y la API rechaza la reserva porque canchaId debe ser un número. ¿Qué arreglo corresponde?', 'Convertir con Number(canchaId) antes de enviarlo: el valor de un select siempre es texto', ['Enviarlo con String(canchaId)', 'Enviar canchaId.length', 'Cambiar la API para que acepte texto en cualquier campo'], 'Los valores de un select llegan como string.', 'El value de un <select> es siempre un string. Hay que convertirlo con Number antes de mandarlo, porque la API espera un número en canchaId.');
  D('pcc-20', 2, 'Dirección fija en el front', 'En el servidor de producción la lista de canchas no carga porque el front llama a "http://localhost:8080/api/canchas". ¿Qué arreglo corresponde?', 'Usar una ruta relativa ("/api/canchas"), que en desarrollo resuelve el proxy de Vite y en producción el servidor', ['Usar "http://127.0.0.1:8080/api/canchas"', 'Usar "localhost/api/canchas" sin el puerto', 'Pedirle a cada usuario que levante el back-end en su computadora'], 'localhost es la computadora de quien visita la página.', 'Con localhost el navegador busca la API en la computadora de cada visitante. Una ruta relativa deja que el entorno decida adónde encaminarla.');

  X.push({ id: 'pcc-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: la base se vacía al reiniciar', jctx: 'none',
    prompt: 'Cada vez que reiniciás el contenedor de PostgreSQL se pierden todas las reservas. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'docker-compose.yml', lines: ['services:', '  db:', '    image: postgres:16', '    environment:', '      POSTGRES_DB: club', '      POSTGRES_USER: club', '      POSTGRES_PASSWORD: club', '    ports:', '      - "5432:5432"'] },
      { path: 'src/main/resources/application-postgres.properties', lines: ['spring.datasource.url=jdbc:postgresql://localhost:5432/club', 'spring.jpa.hibernate.ddl-auto=update'] },
      { path: 'README.md', lines: ['# Canchas del club', 'docker compose up -d'] }
    ],
    bug: { file: 'docker-compose.yml', line: 8 },
    options: ['      - "5432:5432"\n    volumes:\n      - datos:/var/lib/postgresql/data\nvolumes:\n  datos:', '      - "5432:5432"\n    restart: always', '      - "5433:5432"'], answer: 0,
    hints: ['Un contenedor se borra y recrea; sus archivos internos también.', 'Los datos tienen que vivir en un volumen.'],
    explain: 'Sin volumen, los datos de PostgreSQL viven dentro del contenedor y desaparecen cuando se recrea. Un volumen nombrado (datos) los guarda fuera del contenedor.' });
  X.push({ id: 'pcc-22', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: la clave de la base está en git', jctx: 'none',
    prompt: 'Una revisión señala que la contraseña de la base está escrita en el repositorio. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/main/resources/application-postgres.properties', lines: ['spring.datasource.url=jdbc:postgresql://localhost:5432/club', 'spring.datasource.username=club', 'spring.datasource.password=MiClaveSecreta123', 'spring.jpa.hibernate.ddl-auto=update'] },
      { path: 'docker-compose.yml', lines: ['services:', '  db:', '    image: postgres:16', '    environment:', '      POSTGRES_PASSWORD: ${DB_CLAVE}'] },
      { path: '.gitignore', lines: ['target/', 'node_modules/', '.env'] }
    ],
    bug: { file: 'src/main/resources/application-postgres.properties', line: 2 },
    options: ['spring.datasource.password=${DB_CLAVE}', 'spring.datasource.password=${DB_CLAVE:MiClaveSecreta123}', '# spring.datasource.password=MiClaveSecreta123'], answer: 0,
    hints: ['La aplicación puede leer variables de entorno con ${...}.', 'No alcanza con ocultarla en un comentario o dejarla como valor por defecto.'],
    explain: 'La contraseña se lee de la variable de entorno DB_CLAVE (que va en un archivo .env ignorado por git). Dejarla como valor por defecto o en un comentario la deja igual de expuesta en el historial.' });
  X.push({ id: 'pcc-23', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: el navegador bloquea la API en producción', jctx: 'none',
    prompt: 'En producción, el front (https://mi-club.example) no puede llamar a la API: el navegador muestra un error de CORS. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/main/java/club/ClubController.java', lines: ['@RestController', '@RequestMapping("/api")', 'public class ClubController {', '    // ...', '}'] },
      { path: 'src/main/resources/application.properties', lines: ['spring.datasource.url=jdbc:h2:mem:club'] },
      { path: 'frontend/src/api.js', lines: ['export const listarCanchas = () => fetch("https://api.mi-club.example/api/canchas").then((r) => r.json());'] }
    ],
    bug: { file: 'src/main/java/club/ClubController.java', line: 1 },
    options: ['@RequestMapping("/api")\n@CrossOrigin(origins = "https://mi-club.example")', '@RequestMapping("/api")\n@CrossOrigin(origins = "http://localhost:5173")', '@RequestMapping("/cors")'], answer: 0,
    hints: ['El navegador pregunta a la API a qué orígenes les permite llamarla.', 'El origen es el del front en producción.'],
    explain: 'La API está en otro dominio que el front, así que debe autorizar explícitamente el origen del front en producción. Autorizar solo localhost:5173 sirve en desarrollo pero no en el servidor.' });
  T('pcc-24', 3, 'La demo de la entrega', '¿Qué conviene mostrar en la demostración final?', 'El camino feliz completo (elegir cancha y fecha, reservar y ver el precio), un error claro (horario ocupado), el descuento de la 4.ª reserva y una explicación de cómo evitaste la doble reserva simultánea, además de cómo levantar todo con docker compose.');
  T('pcc-25', 3, 'Checklist de entrega', '¿Qué debe tener la carpeta que entregás?', 'README con los pasos exactos para levantar la base, el back-end y el front; docker-compose.yml; .gitignore; un archivo de ejemplo de variables (.env.example) sin secretos; las pruebas; el informe con el diagrama de arquitectura y el diagrama entidad-relación; y las capturas de los verificadores en OK.');

  Array.prototype.push.apply(M.ejercicios, X);
})();
