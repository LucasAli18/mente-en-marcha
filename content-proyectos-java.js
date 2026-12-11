/* Mente en Marcha — Proyecto de entrega "Cine Club" (Java + Spring Boot).
   Los ejercicios de código Java se validan con javac real; los de Spring y JUnit son de lectura. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'intermedio'; })[0].subs.push(
    { id: 'pe-cine', nombre: 'Proyecto: Cine Club (Java + Spring Boot)', icono: '🎬', intro: 'Reservas con cupo y pase gratis: API REST, reglas de negocio, pruebas y un verificador por HTTP.' }
  );

  var X = [];
  var s = 'pe-cine';
  function T(id, level, t, q, a) { X.push({ id: id, sub: s, type: 'tarjeta', level: level, t: t, q: q, a: a }); }
  function D(id, level, t, prompt, ok, bad, hint, explain) {
    X.push({ id: id, sub: s, type: 'decidir', level: level, t: t, prompt: prompt, options: [ok].concat(bad), answer: 0, hints: [hint], explain: explain });
  }
  function J(type, id, level, t, extra) {
    var e = { id: id, sub: s, type: type, level: level, t: t, jctx: 'main', answer: 0 };
    for (var k in extra) e[k] = extra[k];
    e.options = [extra.ok].concat(extra.bad); delete e.ok; delete e.bad;
    e.hints = [extra.hint]; delete e.hint;
    X.push(e);
  }
  var FUN = ['class Funcion {', '  int capacidad; int ocupadas;', '  Funcion(int capacidad) { this.capacidad = capacidad; }', '  boolean ocupar() {', '    if (ocupadas >= capacidad) return false;', '    ocupadas++;', '    return true;', '  }', '}'];

  T('pcj-01', 1, 'El contrato de la API', '¿Qué es el "contrato" de una API y por qué el verificador lo usa?', 'Es la lista de rutas, métodos, datos de entrada y de salida y códigos de respuesta que la API promete. El verificador solo conoce ese contrato: no mira tu código, hace pedidos HTTP y comprueba las respuestas. Por eso sirve para cualquier lenguaje.');
  T('pcj-02', 1, 'Códigos HTTP', '¿Qué códigos HTTP usa el proyecto y qué significa cada uno?', '201 Created: se creó algo. 200 OK: salió bien. 400 Bad Request: los datos enviados son inválidos. 404 Not Found: no existe lo que se pidió. 409 Conflict: el pedido choca con el estado actual (función agotada, DNI repetido).');
  D('pcj-03', 2, 'Función agotada', 'Un cliente reserva una función que ya no tiene lugares. ¿Qué respuesta devuelve la API?', '409 Conflict con un mensaje claro', ['500 Internal Server Error', '200 OK con una lista vacía', '404 Not Found'], 'El pedido es válido pero choca con el estado del sistema.', 'El cliente existe y la función existe: lo que falla es el estado (sin cupo). Eso es un conflicto. Un 500 significaría un error del programa, no una regla de negocio.');
  D('pcj-04', 2, 'Cliente inexistente', 'Alguien reserva con un DNI que no está registrado. ¿Qué devolvés?', '404 Not Found', ['409 Conflict', '201 Created', '400 Bad Request'], 'Lo pedido no existe.', 'El DNI tiene formato válido, pero no hay un cliente con ese DNI: no se encontró el recurso.');
  D('pcj-05', 2, 'Dónde va la regla del cupo', '¿Dónde va la regla "no se vende más que la capacidad"?', 'En el dominio y el servicio, no en el controlador', ['En el controlador, antes de llamar al servicio', 'En el front, con un botón deshabilitado', 'En un comentario del README'], 'El controlador solo traduce HTTP; las reglas viven en otra capa.', 'Las reglas de negocio van en el servicio o la entidad, donde se usan siempre, sin importar quién llame. El front puede ayudar, pero nunca reemplaza la validación del servidor.');
  D('pcj-06', 3, 'Sobreventa simultánea', 'Dos personas reservan el último lugar en el mismo instante. ¿Qué evita vender dos?', 'Una transacción con la fila de la función bloqueada (bloqueo pesimista)', ['Mirar el cupo y después guardar, sin más', 'Un System.out.println antes de guardar', 'Reiniciar el servidor'], 'Las dos consultas pueden ver "queda 1" a la vez.', 'Si cada pedido lee el cupo y luego escribe, ambos ven "queda 1". Con @Transactional y un bloqueo sobre la fila (PESSIMISTIC_WRITE), el segundo pedido espera al primero y ve 0.');
  D('pcj-07', 2, 'Entidad o DTO', 'Tu controlador devuelve la entidad JPA completa. ¿Qué problema tiene?', 'Expone campos internos y relaciones que pueden dar errores o ciclos; conviene un DTO', ['Ninguno, es más corto', 'Que Java no lo permite', 'Que la base de datos se borra'], 'El JSON no tiene por qué ser igual a la tabla.', 'Un DTO (por ejemplo un record) define exactamente qué se muestra. Devolver entidades puede filtrar datos internos y generar bucles infinitos al convertir relaciones a JSON.');
  D('pcj-08', 3, 'Cancelar y el pase gratis', 'El enunciado no dice si una reserva cancelada cuenta para el pase gratis. ¿Qué hacés?', 'Decidís (por ejemplo, que solo cuentan las pagadas), lo implementás y lo anotás como supuesto en el informe', ['Lo dejás al azar', 'Esperás tres días sin avanzar', 'Lo resolvés distinto en cada método'], 'Una decisión declarada es mejor que una escondida.', 'Cuando el enunciado no aclara algo, se elige una regla razonable, se aplica de forma consistente y se declara en el informe.');
  T('pcj-09', 2, '@Mock e @InjectMocks', '¿Qué hacen @Mock e @InjectMocks en una prueba con Mockito?', '@Mock crea un doble falso (por ejemplo, de un repositorio) para no usar la base de datos. @InjectMocks crea el objeto que querés probar (el servicio) y le inyecta esos dobles. Tiene que ser una clase concreta: con una interfaz, Mockito no puede instanciarla.');
  T('pcj-10', 3, 'Por qué dos tipos de prueba', '¿Por qué el proyecto tiene pruebas unitarias y también un verificador por HTTP?', 'Las unitarias (JUnit y Mockito) prueban una regla aislada, rápido y sin base de datos. El verificador prueba la API completa funcionando, incluida la base, las validaciones y la concurrencia. Se complementan.');

  J('predecir', 'pcj-11', 2, 'La regla del cupo', { prompt: '¿Qué muestra este código?', lines: FUN.concat(['Funcion f = new Funcion(2);', 'System.out.println(f.ocupar() + " " + f.ocupar() + " " + f.ocupar());']), ok: 'true true false', bad: ['true true true', 'true false false', 'false false false'], hint: 'La función tiene 2 lugares.', explain: 'Los dos primeros intentos ocupan lugar; el tercero encuentra ocupadas = capacidad y devuelve false.' });
  J('predecir', 'pcj-12', 3, 'Cuántos pases gratis', { prompt: '¿Qué muestra este código? (la división entera descarta los decimales)', lines: ['long pagadas = 11;', 'long gratisUsadas = 1;', 'System.out.println(pagadas / 5 > gratisUsadas);'], ok: 'true', bad: ['false', '2', '1'], hint: '11 / 5 en enteros da 2.', explain: 'Con 11 pagadas ganó 2 pases (11 / 5 = 2) y usó 1. Como 2 > 1, todavía le queda uno.' });
  J('predecir', 'pcj-13', 3, 'Pase ya usado', { prompt: '¿Qué muestra este código?', lines: ['long pagadas = 5;', 'long gratisUsadas = 1;', 'System.out.println(pagadas / 5 > gratisUsadas);'], ok: 'false', bad: ['true', '1', '0'], hint: 'Ganó 1 pase y ya usó 1.', explain: '5 / 5 = 1 pase ganado, y ya usó 1. 1 > 1 es falso: la siguiente reserva se paga.' });
  J('predecir', 'pcj-14', 2, 'Comparar Strings con ==', { prompt: '¿Qué muestra este código? (el cliente "30123456" sí existe)', lines: ['String guardado = "30123456";', 'String ingresado = new String("30123456");', 'if (guardado == ingresado) {', '  System.out.println("mismo cliente");', '} else {', '  System.out.println("no existe");', '}'], ok: 'no existe', bad: ['mismo cliente', 'true', 'Da error de compilación'], hint: 'Con == se comparan referencias, no el texto.', explain: '== pregunta si son el mismo objeto, y new String crea otro. Por eso da "no existe" aunque el texto sea igual. Para comparar el contenido se usa equals.' });
  J('predecir', 'pcj-15', 2, 'Disponibles al revés', { prompt: 'Esta función de capacidad 10 tiene 3 ocupadas. ¿Qué muestra el código?', lines: ['class Funcion {', '  int capacidad = 10; int ocupadas = 3;', '  int disponibles() { return ocupadas - capacidad; }', '}', 'System.out.println(new Funcion().disponibles());'], ok: '-7', bad: ['7', '3', '10'], hint: 'Mirá el orden de la resta.', explain: 'El método resta al revés (ocupadas - capacidad) y da -7. Los disponibles son capacidad - ocupadas = 7: un error que no frena el programa pero da datos absurdos.' });
  J('bug', 'pcj-22', 2, 'Cazar el error: pérdida de precisión', { prompt: 'El programa no compila: "possible lossy conversion from long to int". Tocá la línea con el error y elegí el arreglo.', lines: ['long pagadas = 11;', 'int pases = pagadas / 5;', 'System.out.println(pases);'], bugLine: 1, ok: 'int pases = (int) (pagadas / 5);', bad: ['int pases = pagadas / 5L;', 'int pases = (int) pagadas / 5L;'], hint: 'Un long no entra en un int sin convertirlo.', explain: 'pagadas / 5 es un long. Para guardarlo en un int hay que convertirlo con (int). Sin esa conversión, Java no compila para protegerte de perder datos.' });
  J('hueco', 'pcj-16', 3, 'Lanzar el error de "no encontrado"', { prompt: 'Completá para que, si el cliente no existe, se lance la excepción.', lines: ['Map<String, String> clientes = new HashMap<>();', 'clientes.put("1", "Ana");', 'try {', '  String c = Optional.ofNullable(clientes.get("2")).___(() -> new IllegalStateException("No existe el cliente"));', '  System.out.println(c);', '} catch (IllegalStateException e) {', '  System.out.println(e.getMessage());', '}'], ok: 'orElseThrow', bad: ['orElse', 'orElseGet', 'ifPresent'], hint: 'Tiene que recibir una función que crea la excepción.', explain: 'orElseThrow recibe un Supplier de excepción y la lanza cuando no hay valor. Así se escribe cada findById(...).orElseThrow(...) del servicio.' });
  J('predecir', 'pcj-17', 3, 'Cancelar libera el lugar', { prompt: '¿Qué muestra este código?', lines: FUN.concat(['Funcion f = new Funcion(1);', 'f.ocupar();', 'f.ocupadas--;', 'System.out.println(f.ocupar());']), ok: 'true', bad: ['false', '1', '0'], hint: 'Cancelar baja las ocupadas.', explain: 'Después de ocupar y liberar queda de nuevo 0 ocupadas, así que el siguiente ocupar() vuelve a funcionar.' });

  X.push({ id: 'pcj-18', sub: s, type: 'criterios', level: 3, t: 'Escribir en Java: tienePase', jctx: 'members',
    prompt: 'Escribí el método estático tienePase(long pagadas, long gratisUsadas): devuelve true si el cliente ganó más pases (uno por cada 5 reservas pagadas) que los que ya usó.',
    starter: 'public static boolean tienePase(long pagadas, long gratisUsadas) {\n  // tu código acá\n}',
    checks: [
      { desc: 'Declara public static boolean tienePase(long ..., long ...)', re: 'static\\s+boolean\\s+tienePase\\s*\\(\\s*long\\s+\\w+\\s*,\\s*long\\s+\\w+\\s*\\)' },
      { desc: 'Divide las pagadas por 5', re: '/\\s*5' },
      { desc: 'Compara con los pases ya usados', re: '>\\s*\\w+' },
      { desc: 'Devuelve el resultado con return', re: '\\breturn\\b' }
    ],
    hints: ['Cada 5 pagadas da un pase: pagadas / 5.', 'return pagadas / 5 > gratisUsadas;'],
    solution: 'public static boolean tienePase(long pagadas, long gratisUsadas) {\n  return pagadas / 5 > gratisUsadas;\n}' });
  X.push({ id: 'pcj-19', sub: s, type: 'criterios', level: 3, t: 'Escribir en Java: disponibles', jctx: 'members',
    prompt: 'Escribí el método estático disponibles(int capacidad, int ocupadas): devuelve los lugares libres y nunca un número negativo.',
    starter: 'public static int disponibles(int capacidad, int ocupadas) {\n  // tu código acá\n}',
    checks: [
      { desc: 'Declara public static int disponibles(int ..., int ...)', re: 'static\\s+int\\s+disponibles\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)' },
      { desc: 'Resta capacidad - ocupadas', re: 'capacidad\\s*-\\s*ocupadas' },
      { desc: 'Evita los negativos (Math.max o un if)', re: 'Math\\.max|\\bif\\b|\\?' },
      { desc: 'Devuelve el resultado con return', re: '\\breturn\\b' }
    ],
    hints: ['Los libres son capacidad - ocupadas.', 'Math.max(0, capacidad - ocupadas) evita el negativo.'],
    solution: 'public static int disponibles(int capacidad, int ocupadas) {\n  return Math.max(0, capacidad - ocupadas);\n}' });

  var ESV = 'src/main/java/cine/';
  X.push({ id: 'pcj-20', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: la función agotada devuelve 500',
    prompt: 'Al reservar en una función agotada, la API responde 500 en vez de 409. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: ESV + 'ManejadorErrores.java', lines: ['@RestControllerAdvice', 'public class ManejadorErrores {', '  @ExceptionHandler(NoEncontradoException.class)', '  ResponseEntity<Map<String, String>> noEncontrado(NoEncontradoException e) {', '    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));', '  }', '}'] },
      { path: ESV + 'Funcion.java', lines: ['public void ocupar() {', '  if (disponibles() <= 0) throw new ConflictoException("La función está agotada");', '  ocupadas++;', '}'] },
      { path: 'src/main/resources/application.properties', lines: ['spring.datasource.url=jdbc:h2:mem:cine', 'spring.jpa.hibernate.ddl-auto=create-drop'] }
    ],
    bug: { file: ESV + 'ManejadorErrores.java', line: 5 },
    options: ['  @ExceptionHandler(ConflictoException.class)\n  ResponseEntity<Map<String, String>> conflicto(ConflictoException e) {\n    return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", e.getMessage()));\n  }\n}', '  @ExceptionHandler(Exception.class)\n  ResponseEntity<String> todo(Exception e) {\n    return ResponseEntity.ok("listo");\n  }\n}', '  @GetMapping("/conflicto")\n  String conflicto() { return "409"; }\n}'], answer: 0,
    hints: ['Funcion lanza ConflictoException. ¿Quién la convierte en una respuesta HTTP?', 'El manejador solo conoce NoEncontradoException.'],
    explain: 'ConflictoException no tenía un manejador, así que Spring la trató como un error inesperado y respondió 500. Con un @ExceptionHandler(ConflictoException.class) que devuelve 409 queda correcto.' });
  X.push({ id: 'pcj-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: Mockito no puede crear el servicio',
    prompt: 'La prueba falla con "Cannot instantiate @InjectMocks field... the type is an interface". Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: 'src/main/java/cine/CineService.java', lines: ['@Service', 'public class CineService {', '  public CineService(FuncionRepository funciones, ClienteRepository clientes, ReservaRepository reservas) { }', '}'] },
      { path: 'src/test/java/cine/CineServiceTest.java', lines: ['@ExtendWith(MockitoExtension.class)', 'class CineServiceTest {', '  @Mock FuncionRepository funciones;', '  @Mock ClienteRepository clientes;', '  @Mock ReservaRepository reservas;', '  @InjectMocks ReservaService servicio;', '}'] },
      { path: 'src/main/java/cine/ReservaService.java', lines: ['public interface ReservaService {', '  Reserva reservar(ReservaNueva n);', '}'] }
    ],
    bug: { file: 'src/test/java/cine/CineServiceTest.java', line: 5 },
    options: ['  @InjectMocks CineService servicio;', '  @Mock ReservaService servicio;', '  @InjectMocks ReservaService servicio = null;'], answer: 0,
    hints: ['Mockito crea el objeto con new: necesita una clase concreta.', 'La clase que implementa la lógica es CineService.'],
    explain: '@InjectMocks intenta construir el objeto y no puede instanciar una interfaz. Hay que declarar la clase concreta que queremos probar (CineService); los @Mock se le inyectan por constructor.' });

  Array.prototype.push.apply(M.ejercicios, X);
})();
