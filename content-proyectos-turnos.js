/* Mente en Marcha — Proyecto de entrega "Turnos de la clínica" (Java + Spring Boot).
   Los ejercicios de código Java se validan con javac real; los de Spring son de lectura. */
(function () {
  var M = window.MENTE;
  var pe = M.temas[0].rutas.filter(function (r) { return r.id === 'pe'; })[0];
  pe.niveles.filter(function (n) { return n.id === 'experto'; })[0].subs.push(
    { id: 'pe-turnos', nombre: 'Proyecto: turnos de una clínica (Java)', icono: '🩺', intro: 'Agenda con horarios, solapamientos y cancelación con anticipación: fechas en Java, reglas de negocio y concurrencia.' }
  );

  var X = [];
  var s = 'pe-turnos';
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
  var LDT = 'java.time.LocalDateTime';

  T('pct-01', 1, 'Qué pide el proyecto', '¿Qué reglas tiene el sistema de turnos de la clínica?', 'Los turnos son cada 30 minutos entre 08:00 y 17:30 y deben ser futuros. Un profesional no puede tener dos turnos a la misma hora, un paciente no puede tener dos turnos a la misma hora ni más de 2 reservados, y solo se cancela con más de 24 horas de anticipación.');
  T('pct-02', 2, 'Fechas en Java', '¿Qué clases de java.time se usan para fechas y horas?', 'LocalDate (solo fecha), LocalTime (solo hora), LocalDateTime (fecha y hora sin zona) y Duration (un tramo de tiempo). Se comparan con isBefore, isAfter y equals, no con < o >, y no se guardan como String.');
  D('pct-03', 2, 'Horario fuera de atención', 'Alguien pide un turno a las 18:00. ¿Qué responde la API?', '400 Bad Request: el dato es inválido', ['409 Conflict', '404 Not Found', '500 Internal Server Error'], 'No es un problema de estado, sino de un dato que nunca sería válido.', 'Un horario que no cumple el formato permitido es un dato inválido (400). El 409 se reserva para choques con el estado actual, como un horario ya ocupado.');
  D('pct-04', 2, 'Horario ocupado', 'El profesional ya tiene un turno a las 10:00 y otra persona pide el mismo horario. ¿Qué responde?', '409 Conflict con un mensaje claro', ['400 Bad Request', '404 Not Found', '201 Created y lo sobrescribe'], 'El pedido es válido pero choca con otro turno.', 'El horario es válido; lo que falla es que ya está tomado. Es un conflicto con el estado del sistema: 409.');
  D('pct-05', 2, 'Dónde va la regla del horario', '¿Dónde va la validación del horario de atención?', 'En el servicio (o el dominio), siempre', ['Solo en el front con un selector de horas', 'Solo en el controlador', 'En el README'], 'El front se puede saltear con una llamada directa a la API.', 'La API tiene que defenderse sola: el front ayuda a la persona usuaria, pero cualquiera puede llamar a la API sin pasar por él.');
  D('pct-06', 3, 'Dos pedidos por el mismo horario', 'Dos pacientes piden a la vez el turno de las 16:00 del mismo profesional. ¿Cómo evitás que ambos entren?', 'Bloquear la agenda del profesional dentro de una transacción antes de revisar el horario', ['Revisar si existe y guardar, sin bloqueo', 'Confiar en que casi nunca pasa', 'Reiniciar el servidor cada hora'], 'Los dos pedidos pueden ver el horario libre antes de que alguno guarde.', 'Sin bloqueo, ambos pedidos ven el horario libre y los dos se guardan. Con un bloqueo sobre la fila del profesional, el segundo espera y encuentra el horario ocupado.');
  D('pct-07', 3, 'Fechas como texto', '¿Por qué conviene usar LocalDateTime en vez de guardar la fecha como String?', 'Porque se puede comparar, restar y validar con seguridad (isBefore, Duration)', ['Porque ocupa menos memoria', 'No hay diferencia', 'Porque los String no se pueden guardar'], 'Un texto no sabe qué día viene después de otro.', 'Con LocalDateTime podés preguntar si una fecha es futura o cuántas horas faltan. Con String solo comparás letras.');
  T('pct-08', 3, 'Cancelar con anticipación', '¿Cómo se calcula si faltan más de 24 horas para un turno?', 'Con Duration.between(ahora, turno): si ese tramo es mayor o igual a Duration.ofHours(24), se puede cancelar. Conviene pasar "ahora" como parámetro para poder probar la regla con fechas fijas.');

  J('predecir', 'pct-09', 2, 'Horas hasta el turno', { prompt: '¿Qué muestra este código?', lines: ['var ahora = ' + LDT + '.of(2090, 6, 1, 9, 0);', 'var turno = ' + LDT + '.of(2090, 6, 2, 8, 0);', 'System.out.println(java.time.Duration.between(ahora, turno).toHours());'], ok: '23', bad: ['24', '1', '8'], hint: 'Del 1 a las 9 al 2 a las 8 falta una hora menos que un día.', explain: 'Entre las 09:00 del día 1 y las 08:00 del día 2 pasan 23 horas. Duration.between mide el tramo exacto y toHours lo expresa en horas completas.' });
  J('predecir', 'pct-10', 2, 'Menos de 24 horas', { prompt: '¿Qué muestra este código?', lines: ['var ahora = ' + LDT + '.of(2090, 6, 1, 9, 0);', 'var turno = ' + LDT + '.of(2090, 6, 2, 8, 0);', 'boolean puedeCancelar = java.time.Duration.between(ahora, turno).compareTo(java.time.Duration.ofHours(24)) >= 0;', 'System.out.println(puedeCancelar);'], ok: 'false', bad: ['true', '23', '24'], hint: 'Faltan 23 horas y se piden al menos 24.', explain: 'Faltan 23 horas, menos que las 24 exigidas, así que no se puede cancelar.' });
  J('predecir', 'pct-11', 2, 'Horario que no es futuro', { prompt: '¿Qué muestra este código?', lines: ['var ahora = ' + LDT + '.of(2090, 6, 1, 10, 0);', 'var turno = ' + LDT + '.of(2090, 6, 1, 10, 0);', 'System.out.println(turno.isAfter(ahora));'], ok: 'false', bad: ['true', '0', 'Da error'], hint: 'isAfter es verdadero solo si es estrictamente posterior.', explain: 'Si el turno es exactamente "ahora", no es posterior: isAfter da false. Por eso la regla "debe ser futuro" rechaza ese horario.' });
  J('predecir', 'pct-12', 2, 'Turnos cada 30 minutos', { prompt: '¿Qué muestra este código?', lines: ['int minuto = ' + LDT + '.of(2090, 6, 1, 10, 15).getMinute();', 'System.out.println(minuto != 0 && minuto != 30);'], ok: 'true', bad: ['false', '15', '0'], hint: '15 no es ni 0 ni 30.', explain: 'El minuto es 15, distinto de 0 y de 30, así que el horario es inválido y la condición da true.' });
  J('predecir', 'pct-13', 3, 'Último turno del día', { prompt: '¿Qué muestra este código? (la atención es de 08:00 a 17:30)', lines: ['var hora = java.time.LocalTime.of(17, 30);', 'boolean fuera = hora.isBefore(java.time.LocalTime.of(8, 0)) || hora.isAfter(java.time.LocalTime.of(17, 30));', 'System.out.println(fuera);'], ok: 'false', bad: ['true', '17', 'Da error'], hint: '17:30 no es posterior a 17:30.', explain: 'A las 17:30 ni es anterior a las 8:00 ni posterior a las 17:30, así que todavía está dentro del horario.' });
  J('predecir', 'pct-14', 3, 'Límite de turnos', { prompt: '¿Qué muestra este código?', lines: ['List<String> estados = List.of("RESERVADO", "CANCELADO", "RESERVADO");', 'long activos = estados.stream().filter(e -> e.equals("RESERVADO")).count();', 'System.out.println(activos + " " + (activos >= 2));'], ok: '2 true', bad: ['3 true', '2 false', '1 false'], hint: 'Los cancelados no cuentan.', explain: 'Hay dos turnos RESERVADOS (el cancelado no cuenta), y 2 >= 2 indica que el paciente ya alcanzó el máximo.' });
  J('bug', 'pct-15', 2, 'Cazar el error: comparar fechas con <', { prompt: 'No compila: "bad operand types for binary operator". Tocá la línea con el error y elegí el arreglo.', lines: ['var t = ' + LDT + '.of(2090, 6, 1, 10, 0);', 'boolean pasado = t < ' + LDT + '.now();', 'System.out.println(pasado);'], bugLine: 1, ok: 'boolean pasado = t.isBefore(' + LDT + '.now());', bad: ['boolean pasado = t.compareTo(' + LDT + '.now());', 'boolean pasado = t - ' + LDT + '.now();'], hint: 'Las fechas son objetos: no se comparan con < ni >.', explain: 'Los operadores < y > solo sirven con números. Para fechas se usan los métodos isBefore, isAfter y compareTo.' });
  J('bug', 'pct-16', 2, 'Cazar el error: método sin paréntesis', { prompt: 'No compila: "cannot find symbol". Tocá la línea con el error y elegí el arreglo.', lines: ['var ahora = ' + LDT + '.of(2090, 6, 1, 9, 0);', 'var turno = ' + LDT + '.of(2090, 6, 3, 9, 0);', 'long horas = java.time.Duration.between(ahora, turno).toHours;', 'System.out.println(horas);'], bugLine: 2, ok: 'long horas = java.time.Duration.between(ahora, turno).toHours();', bad: ['long horas = java.time.Duration.between(ahora, turno).hours;', 'long horas = java.time.Duration.between(ahora, turno).toHours;;'], hint: 'toHours es un método.', explain: 'toHours es un método y se llama con paréntesis: toHours(). Sin ellos, Java busca un campo con ese nombre y no lo encuentra.' });
  J('hueco', 'pct-17', 3, 'Minuto válido', { prompt: 'Un turno es válido si el minuto es 0 o 30. Completá el operador.', lines: ['int minuto = 30;', 'boolean valido = minuto == 0 ___ minuto == 30;', 'System.out.println(valido);'], ok: '||', bad: ['&&', '&', '=='], hint: 'Alcanza con que se cumpla una de las dos.', explain: '|| (o) es verdadero si alguna condición se cumple. Con && se exigirían las dos a la vez, algo imposible.' });
  J('hueco', 'pct-18', 3, 'Comparar duraciones', { prompt: 'Queremos saber si falta menos de 24 horas. Completá el método.', lines: ['var tramo = java.time.Duration.ofHours(23);', 'boolean pocoTiempo = tramo.___(java.time.Duration.ofHours(24)) < 0;', 'System.out.println(pocoTiempo);'], ok: 'compareTo', bad: ['equals', 'minus', 'isBefore'], hint: 'Devuelve un número negativo si es menor.', explain: 'compareTo devuelve un negativo, cero o positivo según sea menor, igual o mayor. equals da boolean y no se puede comparar con 0; minus devuelve otra Duration.' });

  X.push({ id: 'pct-19', sub: s, type: 'criterios', level: 3, t: 'Escribir en Java: puedeCancelar', jctx: 'members',
    prompt: 'Escribí el método estático puedeCancelar(LocalDateTime ahora, LocalDateTime turno): devuelve true si faltan 24 horas o más para el turno (usá java.time.Duration).',
    starter: 'public static boolean puedeCancelar(java.time.LocalDateTime ahora, java.time.LocalDateTime turno) {\n  // tu código acá\n}',
    checks: [
      { desc: 'Declara public static boolean puedeCancelar(LocalDateTime, LocalDateTime)', re: 'static\\s+boolean\\s+puedeCancelar\\s*\\(\\s*(java\\.time\\.)?LocalDateTime\\s+\\w+\\s*,\\s*(java\\.time\\.)?LocalDateTime\\s+\\w+\\s*\\)' },
      { desc: 'Calcula el tramo con Duration.between', re: 'Duration\\.between' },
      { desc: 'Usa el número 24 (horas)', re: '\\b24\\b' },
      { desc: 'Devuelve el resultado con return', re: '\\breturn\\b' }
    ],
    hints: ['Duration.between(ahora, turno) mide el tiempo que falta.', 'return java.time.Duration.between(ahora, turno).toHours() >= 24;'],
    solution: 'public static boolean puedeCancelar(java.time.LocalDateTime ahora, java.time.LocalDateTime turno) {\n  return java.time.Duration.between(ahora, turno).toHours() >= 24;\n}' });
  X.push({ id: 'pct-20', sub: s, type: 'criterios', level: 3, t: 'Escribir en Java: horarioValido', jctx: 'members',
    prompt: 'Escribí el método estático horarioValido(int hora, int minuto): true si el minuto es 0 o 30 y el horario está entre las 08:00 y las 17:30 (inclusive).',
    starter: 'public static boolean horarioValido(int hora, int minuto) {\n  // tu código acá\n}',
    checks: [
      { desc: 'Declara public static boolean horarioValido(int, int)', re: 'static\\s+boolean\\s+horarioValido\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)' },
      { desc: 'Controla que el minuto sea 0 o 30', re: '30' },
      { desc: 'Controla las horas 8 y 17', re: '\\b8\\b[\\s\\S]*\\b17\\b|\\b17\\b[\\s\\S]*\\b8\\b' },
      { desc: 'Devuelve el resultado con return', re: '\\breturn\\b' }
    ],
    hints: ['Primero revisá el minuto; después, que la hora total esté entre 8:00 y 17:30.', 'int total = hora * 60 + minuto; return (minuto == 0 || minuto == 30) && total >= 8 * 60 && total <= 17 * 60 + 30;'],
    solution: 'public static boolean horarioValido(int hora, int minuto) {\n  int total = hora * 60 + minuto;\n  return (minuto == 0 || minuto == 30) && total >= 8 * 60 && total <= 17 * 60 + 30;\n}' });

  var CL = 'src/main/java/clinica/';
  X.push({ id: 'pct-21', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: se aceptan turnos del pasado',
    prompt: 'La API acepta turnos para fechas que ya pasaron y a las 3 de la mañana. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: CL + 'TurnosService.java', lines: ['@Transactional', 'public Turno reservar(TurnoNuevo n) {', '    LocalDateTime ahora = LocalDateTime.now();', '    Paciente paciente = pacientes.findById(n.pacienteDni())', '            .orElseThrow(() -> new NoEncontradoException("No existe el paciente"));', '    return turnos.save(new Turno(paciente, profesional, n.fechaHora()));', '}'] },
      { path: CL + 'DatosInvalidosException.java', lines: ['public class DatosInvalidosException extends RuntimeException {', '    public DatosInvalidosException(String mensaje) { super(mensaje); }', '}'] },
      { path: 'src/main/resources/application.properties', lines: ['spring.datasource.url=jdbc:h2:mem:clinica'] }
    ],
    bug: { file: CL + 'TurnosService.java', line: 2 },
    options: ['    LocalDateTime ahora = LocalDateTime.now();\n    validarHorario(n.fechaHora(), ahora);', '    LocalDateTime ahora = n.fechaHora();', '    // los horarios los valida el front'], answer: 0,
    hints: ['El servicio calcula "ahora" pero nunca lo usa.', 'Falta llamar a la validación del horario antes de guardar.'],
    explain: 'El método define ahora pero nunca valida la fecha, así que cualquier horario se guarda. Hay que llamar a validarHorario (que rechaza lo pasado, lo que no cae en :00 o :30 y lo que está fuera de 08:00 a 17:30) antes de tocar la base.' });
  X.push({ id: 'pct-22', sub: s, type: 'proyecto', level: 3, t: 'Proyecto: horario inválido responde 500',
    prompt: 'Un turno a las 18:00 responde 500 en vez de 400. Abrí los archivos, tocá la línea con el error y elegí el arreglo.',
    files: [
      { path: CL + 'ManejadorErrores.java', lines: ['@RestControllerAdvice', 'public class ManejadorErrores {', '    @ExceptionHandler(ConflictoException.class)', '    ResponseEntity<Map<String, String>> conflicto(ConflictoException e) {', '        return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", e.getMessage()));', '    }', '}'] },
      { path: CL + 'TurnosService.java', lines: ['static void validarHorario(LocalDateTime f, LocalDateTime ahora) {', '    if (!f.isAfter(ahora)) throw new DatosInvalidosException("La fecha debe ser futura");', '}'] },
      { path: 'src/main/resources/application.properties', lines: ['spring.datasource.url=jdbc:h2:mem:clinica'] }
    ],
    bug: { file: CL + 'ManejadorErrores.java', line: 5 },
    options: ['    @ExceptionHandler(DatosInvalidosException.class)\n    ResponseEntity<Map<String, String>> invalido(DatosInvalidosException e) {\n        return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));\n    }\n}', '    @ExceptionHandler(DatosInvalidosException.class)\n    ResponseEntity<String> invalido() { return ResponseEntity.ok("listo"); }\n}', '    @GetMapping("/invalido")\n    String invalido() { return "400"; }\n}'], answer: 0,
    hints: ['El servicio lanza DatosInvalidosException.', 'Nadie traduce esa excepción a una respuesta HTTP.'],
    explain: 'DatosInvalidosException no tiene manejador, así que Spring la trata como error inesperado (500). Con un @ExceptionHandler que devuelva 400 y el mensaje queda como pide el contrato.' });
  T('pct-23', 3, 'Probar con fechas fijas', '¿Por qué validarHorario recibe "ahora" como parámetro?', 'Porque así se puede probar con una fecha fija (por ejemplo 2030-06-01 09:00) y el resultado no depende del día en que se ejecute la prueba. Si usara LocalDateTime.now() adentro, la prueba podría fallar mañana.');

  Array.prototype.push.apply(M.ejercicios, X);
})();
