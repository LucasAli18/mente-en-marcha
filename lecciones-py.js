/* Mente en Marcha — Teoría ampliada de Python. */
(function () {
  var L = window.MENTE.lecciones;

  L['py-variables'] = {
    resumen: 'En Python una variable es un nombre que apunta a un valor. Es un lenguaje pensado para leerse casi como una frase.',
    secciones: [
      { t: 'Crear variables', p: ['No hace falta palabra especial para crearlas ni declarar el tipo: alcanza con asignar con =.', 'Python adivina el tipo según el valor, y podés cambiarlo más adelante.'], code: 'edad = 25\nnombre = "Ana"\naltura = 1.62\nactiva = True\nprint(nombre, edad)   # Ana 25' },
      { t: 'Tipos básicos', p: 'Los más usados:', lista: ['int: números enteros (5).', 'float: números con decimales (3.14).', 'str: texto, entre comillas simples o dobles.', 'bool: True o False (con mayúscula inicial).', 'None: "sin valor".'], code: 'print(type(5))        # <class \'int\'>\nprint(type("5"))      # <class \'str\'>\nprint(type(True))     # <class \'bool\'>' },
      { t: 'Operar con números', p: 'Además de + - * /, Python tiene // (división entera), % (resto) y ** (potencia).', code: 'print(7 / 2)    # 3.5\nprint(7 // 2)   # 3\nprint(7 % 2)    # 1\nprint(2 ** 3)   # 8' },
      { t: 'Trabajar con texto', p: 'Podés pegar textos con +, repetirlos con * y armar frases con f-strings (una f antes de las comillas).', code: 'nombre = "Ana"\nedad = 30\nprint("Hola, " + nombre)\nprint(f"{nombre} tiene {edad} años")\nprint("ja" * 3)           # jajaja\nprint(len(nombre))        # 3' },
      { t: 'Convertir entre tipos', p: 'int(), float() y str() convierten valores. Es necesario, por ejemplo, con lo que escribe el usuario: siempre llega como texto.', code: 'n = int("42") + 1\nprint(n)               # 43\nprint(str(5) + "5")    # 55\nprint(float("3.5"))    # 3.5' },
      { t: 'Nombres de variables', p: 'En Python se usa snake_case: palabras en minúscula separadas por guion bajo (precio_final). Distingue mayúsculas y no puede empezar con un número.' }
    ],
    errores: ['Sumar un número con un texto: "5" + 5 da TypeError.', 'Usar = para comparar: para comparar se usa ==.', 'Escribir true en vez de True.', 'Olvidar convertir lo que llega de input() a número.'],
    probalo: 'Creá las variables nombre y edad. Mostrá "Hola, [nombre]. El año que viene tendrás [edad + 1]." usando una f-string.',
    recordar: 'Asignás con =, comparás con ==. Los textos son str y hay que convertirlos para hacer cuentas.'
  };

  L['py-condicionales'] = {
    resumen: 'Los condicionales hacen que el programa elija un camino. En Python la estructura se marca con la sangría (los espacios al empezar la línea).',
    secciones: [
      { t: 'if, elif y else', p: 'Después de la condición van dos puntos, y el bloque va sangrado (4 espacios). La sangría no es decoración: es parte del lenguaje.', code: 'nota = 7\nif nota >= 9:\n    print("Sobresaliente")\nelif nota >= 6:\n    print("Aprobado")\nelse:\n    print("A recuperar")' },
      { t: 'Comparaciones', p: 'Cada comparación da True o False:', lista: ['==  igual,  !=  distinto.', '>  <  >=  <=', 'in: pregunta si algo está dentro de otra cosa.'], code: 'print(5 == 5)            # True\nprint(3 != 4)            # True\nprint("a" in "casa")     # True\nprint(3 in [1, 2, 3])    # True' },
      { t: 'and, or, not', p: 'Se escriben con palabras, no con símbolos.', code: 'edad = 25\ntiene_carnet = True\nif edad >= 18 and tiene_carnet:\n    print("Puede manejar")\nif not tiene_carnet:\n    print("Falta el carnet")' },
      { t: 'Valores que cuentan como falso', p: 'Dentro de un if, estos valores se consideran falsos: 0, "" (texto vacío), [] (lista vacía), None. Esto permite escribir condiciones muy cortas.', code: 'lista = []\nif not lista:\n    print("La lista está vacía")' },
      { t: 'Condicional en una línea', p: 'Para elegir entre dos valores:', code: 'edad = 20\nestado = "mayor" if edad >= 18 else "menor"\nprint(estado)   # mayor' },
      { t: 'Condicionales anidados (y cómo simplificarlos)', p: 'Podés poner un if dentro de otro, pero si se anidan mucho cuesta leerlos. A menudo se arreglan combinando condiciones con and.', code: 'edad = 20\ntiene_entrada = True\nif edad >= 18:\n    if tiene_entrada:\n        print("Puede pasar")\n    else:\n        print("Falta la entrada")\nelse:\n    print("Es menor")\n\n# más simple:\nif edad >= 18 and tiene_entrada:\n    print("Puede pasar")' }
    ],
    errores: ['Olvidar los dos puntos al final del if.', 'Sangría inconsistente (mezclar espacios y tabulaciones) → IndentationError.', 'Usar = en lugar de ==.', 'Escribir && o || en vez de and / or.'],
    probalo: 'Pedile a un número n (podés dejarlo fijo en el código) y mostrá si es positivo, negativo o cero.',
    recordar: 'Después del if va ":" y el bloque se sangra. Se compara con ==, y se combina con and, or, not.'
  };

  L['py-bucles'] = {
    resumen: 'Python tiene dos bucles: for (para recorrer algo) y while (mientras se cumpla una condición).',
    secciones: [
      { t: 'for con range', p: 'range(n) genera los números de 0 a n-1. range(a, b) va de a a b-1, y range(a, b, paso) permite saltear.', code: 'for i in range(3):\n    print(i)          # 0, 1, 2\nfor i in range(1, 6, 2):\n    print(i)          # 1, 3, 5' },
      { t: 'for para recorrer una lista o un texto', p: 'Recorre directamente los elementos, sin manejar posiciones.', code: 'frutas = ["manzana", "pera"]\nfor f in frutas:\n    print(f)\nfor letra in "sol":\n    print(letra)      # s, o, l' },
      { t: 'while', p: 'Se repite mientras la condición sea verdadera. Si nada cambia, es infinito.', code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("¡Despegue!")' },
      { t: 'Patrones: acumular y contar', p: 'Muy usados en ejercicios y en programas reales.', code: 'suma = 0\npares = 0\nfor i in range(1, 11):\n    suma += i\n    if i % 2 == 0:\n        pares += 1\nprint(suma, pares)   # 55 5' },
      { t: 'break, continue y enumerate', p: 'break corta el bucle, continue pasa a la vuelta siguiente. enumerate te da posición y valor a la vez.', code: 'for i, letra in enumerate("abc"):\n    print(i, letra)   # 0 a / 1 b / 2 c\nfor n in range(10):\n    if n == 3:\n        continue\n    if n == 5:\n        break\n    print(n)          # 0 1 2 4' },
      { t: 'Bucles anidados', p: 'Un bucle dentro de otro: por cada vuelta del de afuera, el de adentro da todas sus vueltas. Sirve para tablas y combinaciones.', code: 'for fila in range(1, 4):\n    for col in range(1, 4):\n        print(fila * col, end=" ")\n    print()\n# 1 2 3\n# 2 4 6\n# 3 6 9' }
    ],
    errores: ['range(5) llega hasta 4, no hasta 5.', 'Bucle while infinito por olvidar actualizar la variable.', 'Modificar una lista mientras la recorrés.', 'Sangría incorrecta: lo que va dentro del bucle debe estar sangrado.'],
    probalo: 'Con un for y range, sumá los números del 1 al 100 (da 5050). Después mostrá solo los múltiplos de 3.',
    recordar: 'range(n) va de 0 a n-1. Lo que está dentro del bucle va sangrado, y while necesita que algo cambie.'
  };

  L['py-funciones'] = {
    resumen: 'Una función es un bloque con nombre que podés reutilizar. En Python se define con def.',
    secciones: [
      { t: 'Definir y llamar', p: 'def, el nombre, los parámetros entre paréntesis y dos puntos. El cuerpo va sangrado y return entrega el resultado.', code: 'def sumar(a, b):\n    return a + b\n\nprint(sumar(2, 3))   # 5' },
      { t: 'return vs print', p: 'print solo muestra algo en pantalla. return entrega un valor que podés guardar y usar después. Si no hay return, la función devuelve None.', code: 'def doble(n):\n    return n * 2\n\nx = doble(4)\nprint(x + 1)   # 9' },
      { t: 'Valores por defecto y argumentos con nombre', p: 'Un parámetro puede tener valor por defecto, y podés llamar indicando el nombre.', code: 'def saludar(nombre, saludo="Hola"):\n    return f"{saludo}, {nombre}"\n\nprint(saludar("Ana"))                 # Hola, Ana\nprint(saludar("Ana", saludo="Buen día")) # Buen día, Ana' },
      { t: 'Devolver varios valores', p: 'Python permite devolver varios valores a la vez (en una tupla).', code: 'def min_max(lista):\n    return min(lista), max(lista)\n\nchico, grande = min_max([4, 9, 2])\nprint(chico, grande)   # 2 9' },
      { t: 'Alcance de las variables', p: 'Las variables creadas dentro de una función existen solo ahí. Para que una función use datos de afuera, pasalos como parámetros.' },
      { t: 'Documentar con docstrings', p: 'Una cadena de texto al comienzo de la función explica qué hace. Es una muy buena costumbre.', code: 'def es_par(n):\n    """Devuelve True si n es par."""\n    return n % 2 == 0' },
      { t: 'Funciones que reciben funciones y *args', p: 'En Python una función puede pasarse como dato. Además, *args permite recibir una cantidad variable de argumentos.', code: 'def aplicar(f, valor):\n    return f(valor)\nprint(aplicar(len, "hola"))   # 4\n\ndef sumar_todo(*numeros):\n    return sum(numeros)\nprint(sumar_todo(1, 2, 3))   # 6' }
    ],
    errores: ['Olvidar el return: la función devuelve None.', 'Confundir print con return.', 'Usar un valor por defecto mutable (lo vemos en el nivel experto).', 'Olvidar los dos puntos después del def.'],
    probalo: 'Escribí una función es_primo(n) que devuelva True o False. Probala con 2, 9 y 13. Pista: probá dividir entre 2 y n-1.',
    recordar: 'def, nombre, parámetros y ":". return entrega el resultado; sin return, la función devuelve None.'
  };

  L['py-listas'] = {
    resumen: 'Una lista guarda varios valores en orden. Es la estructura que más vas a usar en Python.',
    secciones: [
      { t: 'Crear y leer', p: 'Se escriben entre corchetes. El primer elemento es el 0, y con índices negativos contás desde el final.', code: 'frutas = ["manzana", "pera", "uva"]\nprint(frutas[0])    # manzana\nprint(frutas[-1])   # uva (el último)\nprint(len(frutas))  # 3' },
      { t: 'Agregar, quitar y buscar', p: 'Los métodos más usados:', lista: ['append(x): agrega al final.', 'insert(i, x): agrega en la posición i.', 'remove(x): quita la primera aparición de x.', 'pop(): saca y devuelve el último.', 'x in lista: pregunta si está.'], code: 'n = [1, 2]\nn.append(3)         # [1, 2, 3]\nn.insert(0, 0)      # [0, 1, 2, 3]\nn.remove(2)         # [0, 1, 3]\nprint(3 in n)       # True' },
      { t: 'Rebanadas (slices)', p: 'lista[a:b] toma desde a hasta b-1, sin modificar la original.', code: 'n = [10, 20, 30, 40, 50]\nprint(n[1:3])    # [20, 30]\nprint(n[:2])     # [10, 20]\nprint(n[-2:])    # [40, 50]\nprint(n[::-1])   # [50, 40, 30, 20, 10] (al revés)' },
      { t: 'Ordenar', p: 'sorted(lista) devuelve una lista nueva ordenada; lista.sort() la ordena en el lugar.', code: 'n = [3, 1, 2]\nprint(sorted(n))                # [1, 2, 3]\nprint(sorted(n, reverse=True))  # [3, 2, 1]\nprint(n)                        # [3, 1, 2] sigue igual' },
      { t: 'Funciones útiles', p: 'sum, min, max y len trabajan directamente con listas.', code: 'precios = [100, 250, 80]\nprint(sum(precios), min(precios), max(precios))  # 430 80 250' },
      { t: 'Listas de listas y copias', p: 'Una lista puede contener listas (una tabla o matriz). Y cuidado: b = a no copia, las dos apuntan a la misma lista.', code: 'tabla = [[1, 2], [3, 4]]\nprint(tabla[1][0])   # 3\na = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a, b)   # [1, 2] [1, 2, 3]' }
    ],
    errores: ['Pedir el índice n cuando el último es n-1 (IndexError).', 'Creer que b = a copia la lista: usá a.copy() o a[:].', 'Usar sort() y esperar que devuelva la lista (devuelve None).', 'Modificar la lista mientras la recorrés.'],
    probalo: 'Con la lista [5, 3, 8, 1], mostrá el mayor, la suma, la lista ordenada de menor a mayor y los dos primeros elementos.',
    recordar: 'Índices desde 0; -1 es el último. sorted() no modifica la original, sort() sí.'
  };

  L['py-dict'] = {
    resumen: 'Un diccionario guarda pares clave: valor y busca por clave muy rápido. Es ideal para representar datos de algo con nombre.',
    secciones: [
      { t: 'Crear y leer', p: 'Se escribe entre llaves. Para leer usás la clave entre corchetes.', code: 'persona = {"nombre": "Ana", "edad": 30}\nprint(persona["nombre"])   # Ana\npersona["ciudad"] = "Rosario"   # agrega\npersona["edad"] = 31            # modifica' },
      { t: 'Qué pasa si la clave no existe', p: 'Con corchetes da KeyError. Con get() devolvés un valor por defecto sin error.', code: 'print(persona.get("pais", "sin dato"))   # sin dato\nprint("edad" in persona)                 # True' },
      { t: 'Recorrer un diccionario', p: 'keys(), values() e items() te dan las claves, los valores o los pares.', code: 'stock = {"manzana": 5, "pera": 2}\nfor fruta, cantidad in stock.items():\n    print(fruta, cantidad)\nprint(sum(stock.values()))   # 7' },
      { t: 'Contar con un diccionario', p: 'Un patrón clásico: contar cuántas veces aparece cada cosa.', code: 'conteo = {}\nfor letra in "banana":\n    conteo[letra] = conteo.get(letra, 0) + 1\nprint(conteo)   # {\'b\': 1, \'a\': 3, \'n\': 2}' },
      { t: 'Diccionarios anidados y listas de diccionarios', p: 'Lo más común en datos reales (por ejemplo, lo que devuelve una API).', code: 'alumnos = [\n    {"nombre": "Ana", "nota": 8},\n    {"nombre": "Luis", "nota": 6},\n]\nprint(sum(a["nota"] for a in alumnos) / len(alumnos))   # 7.0' },
      { t: 'Ordenar un diccionario por valor', p: 'Los diccionarios no se ordenan solos, pero sorted con items() y una clave de orden lo resuelve.', code: 'notas = {"Ana": 8, "Luis": 6, "Eva": 9}\nranking = sorted(notas.items(), key=lambda par: par[1], reverse=True)\nprint(ranking)   # [(\'Eva\', 9), (\'Ana\', 8), (\'Luis\', 6)]' }
    ],
    errores: ['KeyError por usar corchetes con una clave que no existe.', 'Esperar un orden distinto al de inserción.', 'Usar una lista como clave (las claves deben ser inmutables, como texto o números).', 'Confundir {} (diccionario vacío) con un conjunto vacío (set()).'],
    probalo: 'Escribí un programa que cuente cuántas veces aparece cada palabra en "a b a c b a" y muestre el resultado.',
    recordar: 'dict[clave] falla si no existe; dict.get(clave, defecto) no. items() recorre clave y valor juntos.'
  };

  L['py-comp'] = {
    resumen: 'Las comprensiones construyen listas en una línea, y los métodos de texto resuelven muchas tareas del día a día.',
    secciones: [
      { t: 'List comprehension', p: 'Es una forma corta de crear una lista a partir de otra: [qué_hacer for x in algo].', code: 'n = [1, 2, 3, 4]\ncuadrados = [x * x for x in n]\nprint(cuadrados)   # [1, 4, 9, 16]' },
      { t: 'Filtrar con if', p: 'Al final podés agregar una condición para quedarte con algunos.', code: 'n = [1, 2, 3, 4, 5, 6]\npares = [x for x in n if x % 2 == 0]\nprint(pares)   # [2, 4, 6]' },
      { t: 'Equivale a un bucle', p: 'La comprensión es solo una forma abreviada. Esto es lo mismo:', code: 'pares = []\nfor x in [1, 2, 3, 4, 5, 6]:\n    if x % 2 == 0:\n        pares.append(x)' },
      { t: 'Métodos de texto', p: 'Los textos tienen muchas herramientas listas:', lista: ['upper() / lower(): mayúsculas y minúsculas.', 'strip(): saca espacios de los bordes.', 'split(): parte un texto en una lista.', 'join(): une una lista en un texto.', 'replace(a, b): cambia a por b.', 'startswith() / endswith() / find().'], code: 'frase = "  Hola mundo  "\nprint(frase.strip().upper())        # HOLA MUNDO\npalabras = "a,b,c".split(",")\nprint(palabras)                     # [\'a\', \'b\', \'c\']\nprint("-".join(palabras))           # a-b-c' },
      { t: 'Comprensiones de diccionarios y conjuntos', p: 'La misma idea funciona con diccionarios y conjuntos.', code: 'palabras = ["sol", "luna", "estrella"]\nlargos = {p: len(p) for p in palabras}\nprint(largos)           # {\'sol\': 3, \'luna\': 4, \'estrella\': 8}\nprint({len(p) for p in palabras})   # {3, 4, 8}' }
    ],
    errores: ['Hacer comprensiones tan largas que no se leen: si es complicada, usá un bucle.', 'Poner el if en el lugar equivocado.', 'Olvidar que los textos son inmutables: strip() devuelve un texto nuevo.', 'Usar join con una lista que contiene números (hay que convertirlos con str).'],
    probalo: 'Dada la lista de palabras ["sol", "estrella", "luna"], armá con una comprensión la lista de las que tienen más de 3 letras, en mayúsculas.',
    recordar: '[expresión for x in lista if condición]. Los métodos de texto no modifican el original: devuelven uno nuevo.'
  };

  L['py-exp'] = {
    resumen: 'Generadores, decoradores y trampas clásicas: material típico de entrevistas de nivel avanzado.',
    secciones: [
      { t: 'Generadores: valores bajo demanda', p: 'Una función con yield produce los valores de a uno, cuando se los piden, sin armar toda la lista en memoria. Ideales para secuencias enormes o infinitas.', code: 'def cuenta(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\nfor x in cuenta(3):\n    print(x)   # 1, 2, 3' },
      { t: 'Expresiones generadoras', p: 'Como una comprensión, pero con paréntesis: no construye la lista, produce los valores a medida que se necesitan.', code: 'suma = sum(x * x for x in range(1000))\nprint(suma)' },
      { t: 'La trampa del argumento mutable', p: 'Un valor por defecto como [] se crea una sola vez, cuando se define la función, y se comparte entre llamadas.', code: 'def agregar(x, lista=[]):\n    lista.append(x)\n    return lista\nprint(agregar(1))   # [1]\nprint(agregar(2))   # [1, 2] ¡sorpresa!\n\ndef agregar_ok(x, lista=None):\n    if lista is None:\n        lista = []\n    lista.append(x)\n    return lista' },
      { t: 'with: abrir y cerrar solo', p: 'with se encarga de cerrar el recurso (un archivo, una conexión) aunque ocurra un error.', code: 'with open("datos.txt", "w") as f:\n    f.write("hola")\n# acá el archivo ya está cerrado' },
      { t: 'Decoradores', p: 'Un decorador es una función que envuelve a otra para agregarle comportamiento sin tocar su código (medir tiempo, registrar llamadas, verificar permisos).', code: 'def avisar(f):\n    def envoltura(*args):\n        print("llamando a", f.__name__)\n        return f(*args)\n    return envoltura\n\n@avisar\ndef sumar(a, b):\n    return a + b\n\nprint(sumar(2, 3))' },
      { t: '== vs is', p: '== compara si los valores son iguales; is pregunta si son exactamente el mismo objeto. Usá is solo con None.', code: 'a = [1, 2]\nb = [1, 2]\nprint(a == b)   # True\nprint(a is b)   # False\nx = None\nprint(x is None)   # True' }
    ],
    errores: ['Valores por defecto mutables ([] o {}).', 'Recorrer un generador dos veces (se agota).', 'Usar is para comparar números o textos.', 'Olvidar que los decoradores también tienen que devolver el resultado de la función original.'],
    probalo: 'Escribí un generador fibonacci(n) que produzca los primeros n números de la secuencia (0, 1, 1, 2, 3, 5…).',
    recordar: 'yield produce valores de a uno; no uses [] como valor por defecto; un decorador envuelve funciones.'
  };
})();
