/* Mente en Marcha — Teoría de pandas/matplotlib y de la ruta "Proyectos de entrega". Los ejemplos de pandas y matplotlib se ejecutan en las pruebas del proyecto; la solución de referencia pasa el verificador. */
(function () {
  var L = window.MENTE.lecciones;
  L["pd-excel"] = {
    "resumen": "Casi todo análisis de datos empieza cargando un archivo. Con read_csv y read_excel traés planillas reales a un DataFrame, y con unas pocas opciones resolvés separadores, fechas, decimales y columnas de más.",
    "secciones": [
      {
        "t": "De dónde vienen los datos",
        "p": [
          "Los datos casi nunca se escriben a mano: llegan en archivos. Los dos formatos más comunes son el CSV (un texto plano donde cada línea es una fila y los valores se separan con comas) y el Excel (.xlsx), que puede tener varias hojas, colores y fórmulas.",
          "pandas lee ambos y los convierte en un DataFrame, la tabla con la que trabajás en el resto del análisis. En los ejemplos de esta lección usamos io.StringIO para simular un archivo sin crearlo; en tu proyecto vas a poner la ruta, por ejemplo pd.read_csv(\"datos/ventas.csv\")."
        ]
      },
      {
        "t": "read_csv: leer un archivo de texto",
        "p": [
          "pd.read_csv toma la primera línea como nombres de columna y el resto como filas. Lo primero que hacés después de leer es mirar: shape (filas y columnas), columns y head() (las primeras filas)."
        ],
        "code": "import io\nimport pandas as pd\n\ntexto = \"\"\"fecha,producto,cantidad,precio\n2024-01-05,Lápiz,10,50\n2024-01-20,Cuaderno,3,400\n2024-02-02,Lápiz,5,50\"\"\"\n\n# En un proyecto real: df = pd.read_csv(\"datos/ventas.csv\")\ndf = pd.read_csv(io.StringIO(texto))\nprint(df.shape)\nprint(df.columns.tolist())\nprint(df.head(2))\n\n# Resultado:\n# (3, 4)\n# ['fecha', 'producto', 'cantidad', 'precio']\n#         fecha  producto  cantidad  precio\n# 0  2024-01-05     Lápiz        10      50\n# 1  2024-01-20  Cuaderno         3     400"
      },
      {
        "t": "Opciones que resuelven archivos difíciles",
        "p": [
          "Los archivos reales vienen con rarezas. read_csv tiene parámetros para cada una:"
        ],
        "lista": [
          "sep: el carácter que separa columnas. Los Excel en español suelen exportar con punto y coma.",
          "decimal: si el archivo escribe 50,5 en vez de 50.5, indicá decimal=\",\".",
          "parse_dates: convierte las columnas indicadas en fechas reales (y dayfirst=True si el día va primero).",
          "usecols: carga solo las columnas que necesitás; en archivos enormes ahorra memoria.",
          "encoding: si los acentos salen rotos, probá encoding=\"utf-8\" o \"latin-1\"."
        ],
        "code": "import io\nimport pandas as pd\n\ntexto = \"\"\"fecha;producto;cantidad;precio\n05/01/2024;Lápiz;10;50,5\n20/01/2024;Cuaderno;3;400,0\"\"\"\n\ndf = pd.read_csv(\n    io.StringIO(texto),\n    sep=\";\",                 # separador de columnas\n    decimal=\",\",             # coma como separador decimal\n    parse_dates=[\"fecha\"],   # convertir a fecha\n    dayfirst=True,           # el día va primero (05/01 = 5 de enero)\n    usecols=[\"fecha\", \"producto\", \"precio\"],  # cargar solo estas columnas\n)\nprint(df)\nprint(df[\"precio\"].sum())\nprint(df[\"fecha\"].dt.month.tolist())\n\n# Resultado:\n#        fecha  producto  precio\n# 0 2024-01-05     Lápiz    50.5\n# 1 2024-01-20  Cuaderno   400.0\n# 450.5\n# [1, 1]"
      },
      {
        "t": "read_excel: archivos de Excel",
        "p": [
          "pd.read_excel(\"ventas.xlsx\", sheet_name=\"Enero\") lee una hoja. Si no indicás la hoja, lee la primera. Para que funcione hace falta la librería openpyxl (pip install openpyxl); en Google Colab ya viene instalada.",
          "pd.ExcelFile(ruta).sheet_names te dice qué hojas tiene el libro. Para guardar usás df.to_excel(ruta, index=False); el index=False evita que se agregue una columna extra con los números de fila."
        ],
        "code": "import os\nimport tempfile\nimport pandas as pd\n\ncarpeta = tempfile.mkdtemp()\nruta = os.path.join(carpeta, \"ventas.xlsx\")\n\ndf = pd.DataFrame({\"producto\": [\"Lápiz\", \"Cuaderno\"], \"cantidad\": [10, 3]})\ndf.to_excel(ruta, sheet_name=\"Enero\", index=False)   # necesita openpyxl\n\nleido = pd.read_excel(ruta, sheet_name=\"Enero\")\nprint(leido.shape)\nprint(pd.ExcelFile(ruta).sheet_names)\n\n# Resultado:\n# (2, 2)\n# ['Enero']"
      },
      {
        "t": "Mirar antes de calcular",
        "p": [
          "Un archivo real casi siempre tiene suciedad: celdas vacías, filas repetidas o números guardados como texto. Si calculás sin mirar, los resultados salen mal sin avisarte.",
          "El control mínimo es: shape, head(), info() (tipos y vacíos), isna().sum() (cuántos vacíos por columna) y duplicated().sum() (cuántas filas repetidas). En el proyecto de ventas, este paso decide cómo vas a limpiar."
        ],
        "code": "import io\nimport pandas as pd\n\ntexto = \"\"\"producto,cantidad,precio\nLápiz,10,50\nCuaderno,3,\nLápiz,10,50\nMochila,uno,9000\"\"\"\ndf = pd.read_csv(io.StringIO(texto))\nprint(df.shape)\nprint(df.isna().sum().to_dict())\nprint(df.duplicated().sum())\nprint(df[\"cantidad\"].tolist())\n\n# Resultado:\n# (4, 3)\n# {'producto': 0, 'cantidad': 0, 'precio': 1}\n# 1\n# ['10', '3', '10', 'uno']"
      }
    ],
    "errores": [
      "Escribir mal la ruta del archivo o ejecutar el programa desde otra carpeta: la ruta es relativa al lugar donde corrés Python.",
      "Usar read_csv con un archivo de punto y coma sin sep=\";\": todo queda en una sola columna.",
      "Olvidar parse_dates: las fechas quedan como texto y no se pueden agrupar por mes.",
      "Intentar read_excel sin tener openpyxl instalado.",
      "Calcular sin mirar el archivo: no ver los vacíos, los duplicados ni las columnas con texto mezclado."
    ],
    "probalo": "En Google Colab, creá un CSV de 5 ventas con un editor de texto o con df.to_csv, leelo con read_csv y mostrá shape, head() e info(). Después cambiá el separador a punto y coma y comprobá qué pasa si leés sin sep.",
    "recordar": "read_csv y read_excel cargan los datos; sep, decimal, parse_dates y usecols arreglan archivos difíciles; y siempre se mira (shape, head, info, vacíos, duplicados) antes de calcular."
  };
  L["pd-mpl"] = {
    "resumen": "Matplotlib es la librería de gráficos de Python y la que pandas usa por debajo. Entender Figure y Axes te permite poner títulos, ejes y varios gráficos en una imagen, y guardarla para el informe.",
    "secciones": [
      {
        "t": "Figure y Axes",
        "p": [
          "En matplotlib la Figure es la imagen completa y cada Axes es un gráfico dentro de ella, con sus ejes, título y datos. La forma recomendada de empezar es fig, ax = plt.subplots(): te da los dos objetos con nombre.",
          "Después trabajás sobre ax: ax.bar para barras, ax.set_title para el título, ax.set_xlabel y ax.set_ylabel para los ejes. Es más claro que plt.plot(), que dibuja sobre \"el gráfico actual\" y se confunde cuando hay varios.",
          "La línea matplotlib.use(\"Agg\") hace que no se abra ninguna ventana: es lo que necesitás en un servidor, en las pruebas y cuando solo querés guardar la imagen."
        ],
        "code": "import matplotlib\nmatplotlib.use(\"Agg\")   # sin ventana: sirve en servidores y Colab\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(6, 4))\nmeses = [\"Ene\", \"Feb\", \"Mar\"]\nventas = [120, 150, 90]\nax.bar(meses, ventas, color=\"#4c78a8\")\nax.set_title(\"Ventas por mes\")\nax.set_xlabel(\"Mes\")\nax.set_ylabel(\"Pesos (miles)\")\nprint(len(ax.patches), ax.get_title())\nfig.tight_layout()\nplt.close(fig)\n\n# Resultado:\n# 3 Ventas por mes"
      },
      {
        "t": "Qué gráfico usar",
        "p": [
          "Elegir bien el tipo de gráfico importa más que el color:"
        ],
        "lista": [
          "Líneas (ax.plot): cómo evoluciona algo en el tiempo, por ejemplo ventas por mes.",
          "Barras (ax.bar o ax.barh): comparar categorías, como sucursales o productos.",
          "Histograma (ax.hist): cómo se distribuye un valor, por ejemplo cuánto gasta cada cliente.",
          "Torta (ax.pie): partes de un total, y solo si hay pocas partes (hasta 4 o 5)."
        ],
        "code": "import os\nimport tempfile\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\nfig, axs = plt.subplots(2, 2, figsize=(8, 6))\naxs[0, 0].plot([1, 2, 3, 4], [3, 5, 4, 8])\naxs[0, 0].set_title(\"Líneas: evolución\")\naxs[0, 1].bar([\"A\", \"B\", \"C\"], [5, 8, 3])\naxs[0, 1].set_title(\"Barras: comparar\")\naxs[1, 0].hist([1, 2, 2, 3, 3, 3, 4, 4, 5], bins=5)\naxs[1, 0].set_title(\"Histograma: distribución\")\naxs[1, 1].pie([60, 30, 10], labels=[\"X\", \"Y\", \"Z\"])\naxs[1, 1].set_title(\"Torta: partes\")\nfig.tight_layout()\n\nruta = os.path.join(tempfile.mkdtemp(), \"cuatro.png\")\nfig.savefig(ruta, dpi=100)\nprint(axs.shape, os.path.exists(ruta))\n\n# Resultado:\n# (2, 2) True"
      },
      {
        "t": "pandas y matplotlib juntos",
        "p": [
          "df.plot() y serie.plot() de pandas usan matplotlib y devuelven el Axes. Eso significa que podés hacer el gráfico en una línea y después retocarlo con los métodos de ax: etiquetas, leyenda, grilla.",
          "Con kind elegís el tipo: \"line\", \"bar\", \"barh\" (horizontal), \"pie\", \"hist\", \"scatter\". Con x e y indicás qué columnas usar, y con title ponés el título."
        ],
        "code": "import matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"mes\": [\"Ene\", \"Feb\", \"Mar\", \"Abr\"],\n    \"centro\": [100, 120, 90, 150],\n    \"norte\": [80, 95, 110, 105],\n})\n\nax = df.plot(x=\"mes\", y=[\"centro\", \"norte\"], kind=\"line\", marker=\"o\", title=\"Ventas por sucursal\")\nax.set_xlabel(\"Mes\")\nax.set_ylabel(\"Pesos (miles)\")\nax.legend(title=\"Sucursal\")\nax.grid(True, alpha=0.3)\nprint(type(ax).__name__, len(ax.lines), ax.get_legend().get_title().get_text())\n\n# Resultado:\n# Axes 2 Sucursal"
      },
      {
        "t": "Guardar y cerrar",
        "p": [
          "Para el informe necesitás la imagen en un archivo: fig.savefig(\"grafico.png\", dpi=150). Si el título o las etiquetas se cortan, antes llamá a fig.tight_layout().",
          "Cuando generás muchos gráficos en un programa, cerrá cada figura con plt.close(fig) después de guardarla. Si no, matplotlib las mantiene en memoria y aparece el aviso de \"too many open figures\"."
        ]
      },
      {
        "t": "Un buen gráfico",
        "p": [
          "Un gráfico tiene que entenderse sin que lo expliques: título que diga qué muestra, ejes con nombre y unidad, y una leyenda si hay más de una serie. Mejor pocos colores y sin 3D.",
          "En los gráficos de barras, el eje vertical debe empezar en 0: si no, diferencias chicas parecen enormes y el gráfico engaña. Y si tenés muchas categorías, ordená las barras y mostrá solo las principales."
        ]
      }
    ],
    "errores": [
      "Pasarle a ax.bar listas de distinto largo (ValueError: shape mismatch).",
      "Escribir mal el tipo de gráfico en kind (por ejemplo \"barra\" en vez de \"bar\").",
      "Usar plt.show() en un programa que debe guardar la imagen: show solo muestra y en un servidor no hace nada.",
      "Olvidar título y nombre de ejes: el gráfico no se entiende solo.",
      "Hacer una torta con muchas porciones o un eje de barras que no empieza en cero.",
      "No cerrar las figuras con plt.close() cuando se generan muchas seguidas."
    ],
    "probalo": "En Colab, hacé un DataFrame con las ventas de 4 meses de dos sucursales. Dibujalo como líneas, ponele título, nombre de ejes y leyenda, y guardalo con savefig. Después cambiá a barras y comprobá qué se lee mejor.",
    "recordar": "Con fig, ax = plt.subplots() trabajás sobre un Axes con nombre; elegí el gráfico según la pregunta (líneas, barras, histograma, torta); df.plot devuelve el Axes; y guardá con savefig y plt.close."
  };
  L["pe-planif"] = {
    "resumen": "En un proyecto de entrega de 5 días el problema casi nunca es no saber programar: es no saber por dónde empezar y cómo repartir el tiempo. Un plan simple y un orden claro marcan la diferencia.",
    "secciones": [
      {
        "t": "Antes de escribir código",
        "p": [
          "El primer día no se programa: se entiende. Leé el enunciado completo, subrayá cada cosa que pide y separá lo obligatorio de lo opcional. Anotá las dudas y las decisiones que el enunciado no resuelve.",
          "Esa lista de requisitos es tu contrato: todo lo que está en ella tiene que estar funcionando y probado al entregar."
        ]
      },
      {
        "t": "Un plan de 5 días",
        "p": [
          "Un reparto que funciona para la mayoría de los proyectos:"
        ],
        "lista": [
          "Día 1: entender el pedido, listar requisitos, diseñar los datos y la estructura de carpetas.",
          "Día 2: construir la parte central (por ejemplo, cargar y limpiar los datos o crear las entidades).",
          "Día 3: completar el resto de los requisitos obligatorios.",
          "Día 4: pruebas, corrección de errores y, si sobra tiempo, los extras opcionales.",
          "Día 5: revisión final, informe, README y entrega. Conviene dejar este día con margen para imprevistos."
        ]
      },
      {
        "t": "Lo obligatorio primero",
        "p": [
          "Si falta tiempo, una entrega simple, completa y probada vale más que una ambiciosa e incompleta. Los extras vistosos (diseño, front, gráficos adicionales) suman solo cuando lo obligatorio ya funciona.",
          "Por eso conviene tener algo que corra de punta a punta lo antes posible, aunque sea feo, y mejorarlo después."
        ]
      },
      {
        "t": "Supuestos y dudas",
        "p": [
          "Los enunciados dejan casos sin aclarar: ¿qué pasa si se agota el cupo?, ¿qué hago con un precio vacío? Si podés, preguntá. Si no, elegí una opción razonable y escribila como supuesto en el informe.",
          "Un supuesto declarado muestra criterio; una decisión escondida parece un descuido."
        ]
      },
      {
        "t": "Orden y herramientas",
        "p": [
          "Usá git desde el primer día: un commit cada vez que algo funciona, con un mensaje que diga qué se logró. Te permite volver atrás si algo se rompe y muestra cómo avanzaste.",
          "Mantené el proyecto ordenado (carpetas para datos, código, pruebas y salidas) y un README que diga cómo ejecutarlo. Quien evalúa tiene que poder correr tu proyecto sin preguntarte nada."
        ],
        "code": "proyecto-ventas/\n├── datos/\n│   └── ventas.csv\n├── salidas/              <- imágenes y resultados generados\n├── analisis.py           <- el código del análisis\n├── generar_datos.py\n├── verificar.py\n├── requirements.txt      <- pandas, matplotlib, openpyxl\n├── README.md             <- cómo ejecutar\n└── informe.md",
        "sinvalidar": true
      }
    ],
    "errores": [
      "Empezar a programar sin haber leído el enunciado completo.",
      "Dejar el informe para la última hora del último día.",
      "Gastar el tiempo en lo visual antes de que lo obligatorio funcione.",
      "Un solo commit al final: sin historial y sin posibilidad de volver atrás.",
      "No dejar un día de margen y quedarse sin tiempo ante el primer imprevisto."
    ],
    "probalo": "Tomá el enunciado de un proyecto (el de ventas de esta ruta sirve) y escribí en una hoja: los requisitos obligatorios, los opcionales, tres dudas y qué vas a hacer cada día. Después compará con el plan de 5 días.",
    "recordar": "Entender primero, diseñar después, construir lo obligatorio, probar, y dejar el último día para revisar, escribir el informe y entregar; los supuestos se escriben."
  };
  L["pe-informe"] = {
    "resumen": "El informe es lo que lee quien evalúa para entender tu trabajo. Tiene que explicar el problema, tus decisiones y cómo comprobar que funciona, sin que haga falta abrir el código.",
    "secciones": [
      {
        "t": "Para quién escribís",
        "p": [
          "Pensá en alguien que no estuvo con vos mientras trabajabas: tiene que entender qué hiciste, por qué lo hiciste así y cómo verificarlo. No es un diario del trabajo ni una copia del código: es una explicación ordenada."
        ]
      },
      {
        "t": "Las partes del informe",
        "p": [
          "Una estructura que sirve para casi cualquier proyecto:"
        ],
        "lista": [
          "Portada: título, nombre, fecha y materia o empresa.",
          "Introducción: cuál es el problema, qué se pidió y qué solución propusiste, en pocas líneas.",
          "Diseño y decisiones: cómo está organizado el proyecto, qué datos usás y por qué elegiste lo que elegiste.",
          "Supuestos: lo que diste por cierto porque el enunciado no lo aclaraba.",
          "Cómo ejecutarlo: pasos exactos, versiones y comandos.",
          "Pruebas: casos concretos con su resultado.",
          "Problemas encontrados: qué falló y cómo lo resolviste (o por qué no pudiste).",
          "Conclusiones y mejoras: qué aprendiste y qué harías con más tiempo."
        ]
      },
      {
        "t": "Evidencia, no opiniones",
        "p": [
          "\"Funciona perfecto\" no convence a nadie. Un caso concreto sí: qué entrada diste, qué esperabas y qué obtuviste. Usá tablas, capturas de los gráficos y la salida del verificador.",
          "Si algo no salió, contalo: qué intentaste, por qué creés que falló y cómo lo resolverías. Reconocer un límite suma; esconderlo resta."
        ]
      },
      {
        "t": "Diagramas y gráficos",
        "p": [
          "Un dibujo explica en segundos lo que un párrafo tarda en decir: un diagrama entidad-relación para las tablas, un diagrama de clases para un backend, un esquema de las funciones de un análisis. Acompañalo de dos o tres líneas que digan qué mirar.",
          "En un análisis de datos, cada gráfico del informe lleva un título, ejes con nombre y una frase con la conclusión: qué se ve y qué significa."
        ]
      },
      {
        "t": "Plantilla para completar",
        "p": [
          "Copiá esta plantilla en un informe.md y completala:"
        ],
        "code": "# Informe: <nombre del proyecto>\n\n**Autor:** ... · **Fecha:** ...\n\n## 1. Introducción\nProblema, objetivo y solución en 5 líneas.\n\n## 2. Diseño y decisiones\n- Estructura del proyecto y por qué.\n- Decisiones importantes (por ejemplo: cómo traté los precios vacíos y por qué).\n\n## 3. Supuestos\n- Asumí que ...\n\n## 4. Cómo ejecutarlo\n1. pip install -r requirements.txt\n2. python generar_datos.py\n3. python main.py\n\n## 5. Pruebas y resultados\n| Requisito | Cómo lo probé | Resultado |\n|---|---|---|\n| R4 ventas por mes | verificar.py | OK |\n\n## 6. Problemas encontrados\n## 7. Conclusiones y mejoras",
        "sinvalidar": true
      }
    ],
    "errores": [
      "Pegar código en vez de explicarlo.",
      "Afirmar que \"todo funciona\" sin mostrar casos ni resultados.",
      "Esconder los problemas o los supuestos.",
      "Poner gráficos sin título, sin ejes o sin una frase que diga qué muestran.",
      "No explicar cómo ejecutar el proyecto: quien evalúa no puede reproducir tus resultados."
    ],
    "probalo": "Escribí la introducción (5 líneas) del proyecto de ventas como si se la contaras a alguien que no conoce el enunciado, y la sección de supuestos con al menos dos decisiones tuyas.",
    "recordar": "Un buen informe explica el problema, las decisiones y los supuestos, muestra evidencia de que funciona, cuenta los problemas y cierra con conclusiones y mejoras."
  };
  L["pe-ventas"] = {
    "resumen": "Proyecto de 5 días: analizar las ventas de una cadena de librerías con pandas y matplotlib. Tenés el enunciado, el plan por día, los requisitos, un verificador que corrés vos y la plantilla del informe.",
    "secciones": [
      {
        "t": "Enunciado",
        "p": [
          "La cadena \"Librería Estrella\" tiene tres sucursales (Centro, Norte y Sur) y guarda sus ventas de enero a junio de 2024 en un archivo. La gerencia quiere saber cuánto se vende por mes y por sucursal y cuáles son los productos que más facturan.",
          "El archivo tiene problemas: filas repetidas por un error del sistema y precios vacíos. Tu tarea es leerlo, limpiarlo, calcular los resultados, mostrarlos en tres gráficos y entregar un informe con tus conclusiones para la gerencia.",
          "Tecnologías: Python 3, pandas y matplotlib. El front es opcional (por ejemplo, una página que muestre las imágenes). Tenés 5 días."
        ]
      },
      {
        "t": "Requisitos",
        "p": [
          "Tu programa vive en un módulo analisis.py con estas funciones (el verificador las llama por su nombre):"
        ],
        "lista": [
          "R1: cargar(ruta) lee el archivo CSV o Excel y devuelve un DataFrame.",
          "R2: limpiar(df) quita filas duplicadas y filas sin precio, convierte la fecha a tipo fecha y deja números en cantidad y precio.",
          "R3: limpiar(df) agrega la columna total = cantidad por precio.",
          "R4: ventas_por_mes(df) devuelve el total por mes, con el mes como texto \"AAAA-MM\".",
          "R5: ventas_por_sucursal(df) devuelve el total de cada sucursal.",
          "R6: top_productos(df, n=5) devuelve los n productos que más facturaron, de mayor a menor.",
          "R7: generar_graficos(df, carpeta) guarda mes.png (líneas), sucursales.png (barras) y top.png (barras horizontales), cada uno con título y nombres de ejes.",
          "R8: informe con introducción, decisiones, supuestos, resultados con los gráficos, problemas y conclusiones."
        ]
      },
      {
        "t": "Plan de 5 días",
        "p": [
          "Una forma de repartir el trabajo:"
        ],
        "lista": [
          "Día 1: leé el enunciado, creá la carpeta del proyecto con git, ejecutá generar_datos.py y explorá el archivo (shape, head, vacíos, duplicados). Anotá tus decisiones sobre la limpieza.",
          "Día 2: R1, R2 y R3. Comprobá a mano que el total tiene sentido (por ejemplo, con un par de filas).",
          "Día 3: R4, R5 y R6 con groupby. Probá cada función en un cuaderno antes de ordenarla en analisis.py.",
          "Día 4: R7 (los tres gráficos), ejecutá verificar.py y corregí hasta que todo salga en OK.",
          "Día 5: informe con tus conclusiones, README, requirements.txt y revisión final desde una carpeta limpia."
        ]
      },
      {
        "t": "Datos de ejemplo: generar_datos.py",
        "p": [
          "Guardá este archivo en la carpeta del proyecto y ejecutalo con python generar_datos.py. Crea datos/ventas.csv con 303 filas (y datos/ventas.xlsx si tenés openpyxl). Las ventas tienen 3 filas repetidas y 4 precios vacíos a propósito."
        ],
        "code": "\"\"\"Genera datos/ventas.csv (y ventas.xlsx si tenés openpyxl) con datos de ejemplo.\nLos datos tienen suciedad a propósito: tres filas duplicadas y cuatro precios vacíos.\"\"\"\nimport csv\nimport os\nimport random\nfrom datetime import date, timedelta\n\nazar = random.Random(2024)\nPRODUCTOS = {\"Lápiz\": 50, \"Cuaderno\": 400, \"Mochila\": 9000, \"Regla\": 120, \"Goma\": 60,\n             \"Carpeta\": 850, \"Tijera\": 700, \"Resaltador\": 300, \"Calculadora\": 5200, \"Pegamento\": 180}\nSUCURSALES = [\"Centro\", \"Norte\", \"Sur\"]\nVENDEDORES = [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"]\n\nfilas = []\nfor i in range(300):\n    dia = date(2024, 1, 1) + timedelta(days=azar.randint(0, 181))\n    producto = azar.choice(list(PRODUCTOS))\n    filas.append({\n        \"fecha\": dia.isoformat(), \"producto\": producto, \"cantidad\": azar.randint(1, 12),\n        \"precio\": PRODUCTOS[producto], \"sucursal\": azar.choice(SUCURSALES), \"vendedor\": azar.choice(VENDEDORES),\n    })\nfilas.sort(key=lambda f: f[\"fecha\"])\n# suciedad controlada\nfor i in (10, 80, 150, 220):\n    filas[i][\"precio\"] = \"\"            # precio vacío\nfilas.insert(60, dict(filas[59]))      # duplicados exactos\nfilas.insert(200, dict(filas[199]))\nfilas.insert(250, dict(filas[249]))\n\nos.makedirs(\"datos\", exist_ok=True)\nwith open(\"datos/ventas.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:\n    w = csv.DictWriter(f, fieldnames=list(filas[0]))\n    w.writeheader()\n    w.writerows(filas)\nprint(\"datos/ventas.csv:\", len(filas), \"filas\")\ntry:\n    import pandas as pd\n    pd.read_csv(\"datos/ventas.csv\").to_excel(\"datos/ventas.xlsx\", index=False)\n    print(\"datos/ventas.xlsx creado\")\nexcept ImportError:\n    print(\"Para crear también el Excel: pip install pandas openpyxl\")",
        "sinvalidar": true,
        "archivo": "generar_datos.py"
      },
      {
        "t": "Verificador: verificar.py",
        "p": [
          "Copiá este archivo junto a tu analisis.py y ejecutalo con python verificar.py. Comprueba cada requisito contra los valores correctos y te dice cuál falla y por qué. No lo modifiques: es tu \"corrector\". R8 (el informe) lo revisás vos con la plantilla de la lección anterior."
        ],
        "code": "\"\"\"Verificador del proyecto de ventas.\nUso: copiá este archivo junto a tu analisis.py y a la carpeta datos/ (creada con generar_datos.py) y ejecutá:  python verificar.py\nCada requisito muestra OK o FALLA con una pista. R8 (el informe) lo revisás vos con la lista del informe.\"\"\"\nimport os\nimport tempfile\nimport traceback\n\nRUTA = os.path.join(\"datos\", \"ventas.csv\")\nESPERADO_MESES = {\"2024-01\": 261910.0, \"2024-02\": 560460.0, \"2024-03\": 430130.0,\n                  \"2024-04\": 733750.0, \"2024-05\": 355030.0, \"2024-06\": 670620.0}\nESPERADO_SUC = {\"Centro\": 854660.0, \"Norte\": 920070.0, \"Sur\": 1237170.0}\nESPERADO_TOP = [\"Mochila\", \"Calculadora\", \"Carpeta\", \"Tijera\", \"Cuaderno\"]\nresultados = []\n\n\ndef requisito(codigo, nombre):\n    def deco(fn):\n        try:\n            fn()\n            resultados.append((codigo, nombre, True, \"\"))\n        except AssertionError as e:\n            resultados.append((codigo, nombre, False, str(e)))\n        except Exception as e:  # error inesperado en el código del alumno\n            resultados.append((codigo, nombre, False, f\"{type(e).__name__}: {e}\"))\n        return fn\n    return deco\n\n\ndef cercano(a, b):\n    return abs(float(a) - float(b)) < 0.01\n\n\ntry:\n    import analisis\nexcept Exception:\n    print(\"No pude importar analisis.py:\\n\" + traceback.format_exc())\n    raise SystemExit(1)\n\ncrudo = limpio = None\n\n\n@requisito(\"R1\", \"cargar() lee el archivo y devuelve un DataFrame con 303 filas\")\ndef _():\n    global crudo\n    crudo = analisis.cargar(RUTA)\n    assert hasattr(crudo, \"shape\"), \"cargar() debe devolver un DataFrame\"\n    assert len(crudo) == 303, f\"el archivo tiene 303 filas y cargar() devolvió {len(crudo)}\"\n\n\n@requisito(\"R2\", \"limpiar() quita duplicados y filas sin precio (quedan 296) y convierte la fecha\")\ndef _():\n    global limpio\n    limpio = analisis.limpiar(crudo.copy())\n    assert len(limpio) == 296, f\"deberían quedar 296 filas y quedaron {len(limpio)} (hay 3 duplicados y 4 precios vacíos)\"\n    assert str(limpio[\"fecha\"].dtype).startswith(\"datetime\"), \"la columna fecha debe ser de tipo fecha (to_datetime)\"\n    assert limpio[\"precio\"].isna().sum() == 0, \"quedaron precios vacíos\"\n\n\n@requisito(\"R3\", \"limpiar() agrega la columna total = cantidad x precio (suma 3.011.900)\")\ndef _():\n    assert \"total\" in limpio.columns, \"falta la columna total\"\n    assert cercano(limpio[\"total\"].sum(), 3011900), f\"la suma de total da {limpio['total'].sum()} y debería dar 3011900\"\n\n\n@requisito(\"R4\", \"ventas_por_mes() devuelve el total de cada mes (índice 'AAAA-MM')\")\ndef _():\n    r = analisis.ventas_por_mes(limpio)\n    d = {str(k): float(v) for k, v in r.items()}\n    assert set(d) == set(ESPERADO_MESES), f\"los meses deberían ser {sorted(ESPERADO_MESES)} y son {sorted(d)}\"\n    for mes, v in ESPERADO_MESES.items():\n        assert cercano(d[mes], v), f\"el total de {mes} debería ser {v} y es {d[mes]}\"\n\n\n@requisito(\"R5\", \"ventas_por_sucursal() devuelve el total de Centro, Norte y Sur\")\ndef _():\n    d = {str(k): float(v) for k, v in analisis.ventas_por_sucursal(limpio).items()}\n    assert set(d) == set(ESPERADO_SUC), f\"las sucursales deberían ser {sorted(ESPERADO_SUC)} y son {sorted(d)}\"\n    for suc, v in ESPERADO_SUC.items():\n        assert cercano(d[suc], v), f\"el total de {suc} debería ser {v} y es {d[suc]}\"\n\n\n@requisito(\"R6\", \"top_productos() devuelve los 5 que más facturaron, de mayor a menor\")\ndef _():\n    r = analisis.top_productos(limpio)\n    assert list(r.index) == ESPERADO_TOP, f\"el top debería ser {ESPERADO_TOP} y es {list(r.index)}\"\n    assert len(analisis.top_productos(limpio, 3)) == 3, \"top_productos(df, 3) debería devolver 3 productos\"\n\n\n@requisito(\"R7\", \"generar_graficos() guarda mes.png, sucursales.png y top.png\")\ndef _():\n    with tempfile.TemporaryDirectory() as carpeta:\n        analisis.generar_graficos(limpio, carpeta)\n        for nombre in (\"mes.png\", \"sucursales.png\", \"top.png\"):\n            ruta = os.path.join(carpeta, nombre)\n            assert os.path.exists(ruta), f\"no se creó {nombre}\"\n            assert os.path.getsize(ruta) > 1000, f\"{nombre} está casi vacío\"\n\n\n@requisito(\"R7b\", \"los gráficos tienen título y nombres de ejes\")\ndef _():\n    from matplotlib.figure import Figure\n    original = Figure.savefig\n    vistos = []\n\n    def espiar(self, *args, **kwargs):  # mira cada figura justo antes de guardarla\n        for ax in self.axes:\n            vistos.append((ax.get_title(), ax.get_xlabel(), ax.get_ylabel()))\n        return original(self, *args, **kwargs)\n\n    Figure.savefig = espiar\n    try:\n        with tempfile.TemporaryDirectory() as carpeta:\n            analisis.generar_graficos(limpio, carpeta)\n    finally:\n        Figure.savefig = original\n    assert len(vistos) >= 3, \"se esperaban al menos 3 gráficos guardados con savefig\"\n    for titulo, ex, ey in vistos:\n        assert titulo, \"un gráfico no tiene título (usá title= o ax.set_title)\"\n        assert ex and ey, \"un gráfico no tiene nombre en los dos ejes (ax.set_xlabel y ax.set_ylabel)\"\n\n\nprint()\nfor codigo, nombre, ok, pista in resultados:\n    print((\"  OK    \" if ok else \"  FALLA \") + codigo + \"  \" + nombre)\n    if pista:\n        print(\"          → \" + pista)\ncumplidos = sum(1 for r in resultados if r[2])\nprint(f\"\\n{cumplidos} de {len(resultados)} requisitos verificados. Recordá R8: el informe lo revisás vos.\")\nraise SystemExit(0 if cumplidos == len(resultados) else 1)",
        "sinvalidar": true,
        "archivo": "verificar.py"
      },
      {
        "t": "Solución de referencia",
        "p": [
          "Intentá resolverlo vos primero. Si te trabás, compará con esta solución de referencia: no es la única posible, pero pasa los 8 controles del verificador. Fijate sobre todo en cómo limpiar() guarda el resultado de cada paso y en que generar_graficos() cierra las figuras después de guardarlas."
        ],
        "code": "\"\"\"Solución de referencia del proyecto de ventas.\"\"\"\nimport os\nimport pandas as pd\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\n\ndef cargar(ruta):\n    \"\"\"R1: lee el archivo (CSV o Excel) y devuelve un DataFrame.\"\"\"\n    if ruta.endswith(\".xlsx\"):\n        return pd.read_excel(ruta)\n    return pd.read_csv(ruta)\n\n\ndef limpiar(df):\n    \"\"\"R2 y R3: quita duplicados y filas sin precio, convierte tipos y agrega la columna total.\"\"\"\n    df = df.drop_duplicates().copy()\n    df[\"fecha\"] = pd.to_datetime(df[\"fecha\"])\n    df[\"cantidad\"] = pd.to_numeric(df[\"cantidad\"], errors=\"coerce\")\n    df[\"precio\"] = pd.to_numeric(df[\"precio\"], errors=\"coerce\")\n    df = df.dropna(subset=[\"cantidad\", \"precio\"])\n    df[\"total\"] = df[\"cantidad\"] * df[\"precio\"]\n    return df.reset_index(drop=True)\n\n\ndef ventas_por_mes(df):\n    \"\"\"R4: total vendido por mes, con el mes como texto 'AAAA-MM'.\"\"\"\n    return df.groupby(df[\"fecha\"].dt.strftime(\"%Y-%m\"))[\"total\"].sum()\n\n\ndef ventas_por_sucursal(df):\n    \"\"\"R5: total vendido por sucursal.\"\"\"\n    return df.groupby(\"sucursal\")[\"total\"].sum()\n\n\ndef top_productos(df, n=5):\n    \"\"\"R6: los n productos que más plata generaron, de mayor a menor.\"\"\"\n    return df.groupby(\"producto\")[\"total\"].sum().sort_values(ascending=False).head(n)\n\n\ndef generar_graficos(df, carpeta):\n    \"\"\"R7: guarda tres imágenes (mes.png, sucursales.png y top.png) en la carpeta.\"\"\"\n    os.makedirs(carpeta, exist_ok=True)\n    pasos = [\n        (\"mes.png\", ventas_por_mes(df), \"line\", \"Ventas por mes\", \"Mes\", \"Pesos\"),\n        (\"sucursales.png\", ventas_por_sucursal(df), \"bar\", \"Ventas por sucursal\", \"Sucursal\", \"Pesos\"),\n        (\"top.png\", top_productos(df), \"barh\", \"Top 5 de productos\", \"Pesos\", \"Producto\"),\n    ]\n    for archivo, datos, tipo, titulo, ex, ey in pasos:\n        ax = datos.plot(kind=tipo, title=titulo)\n        ax.set_xlabel(ex)\n        ax.set_ylabel(ey)\n        ax.get_figure().tight_layout()\n        ax.get_figure().savefig(os.path.join(carpeta, archivo))\n        plt.close(ax.get_figure())",
        "sinvalidar": true,
        "archivo": "analisis.py"
      },
      {
        "t": "Ideas para sumar puntos",
        "p": [
          "Cuando todo esté en OK, podés agregar extras: el vendedor con más ventas, el mejor día de la semana, el crecimiento mes a mes en porcentaje, un cuarto gráfico, o una página HTML que muestre las imágenes. Son opcionales: no los hagas antes de cumplir lo obligatorio."
        ]
      }
    ],
    "errores": [
      "No guardar el resultado de drop_duplicates o dropna: df.drop_duplicates() sin asignar no cambia la tabla.",
      "Dejar cantidad o precio como texto y multiplicar: pandas repite el texto en vez de calcular.",
      "Rellenar los precios vacíos con 0 sin avisar: baja las ventas y nadie lo nota. Si decidís hacerlo, escribilo como supuesto.",
      "Usar plt.show() en vez de savefig: la imagen no queda guardada.",
      "Olvidar título o nombre de ejes en los gráficos (el verificador lo detecta).",
      "Mezclar los meses de años distintos: agrupá por año y mes, no solo por número de mes."
    ],
    "probalo": "Creá la carpeta del proyecto, ejecutá generar_datos.py y copiá verificar.py. Antes de escribir nada, ejecutá python verificar.py y mirá cómo falla todo. Después resolvé un requisito por vez hasta ver los 8 en OK.",
    "recordar": "Leé, limpiá y guardá cada paso de limpieza; calculá con groupby; graficá con título y ejes y guardá con savefig; verificá con verificar.py y cerrá con el informe."
  };
  L["pe-revision"] = {
    "resumen": "Antes de entregar, revisá tu solución como lo haría quien la evalúa. Estos son los errores que más descuentan puntos en proyectos de análisis de datos y cómo detectarlos.",
    "secciones": [
      {
        "t": "Revisión desde cero",
        "p": [
          "El error más común al entregar es que \"en mi computadora funciona\" y en otra no. El último día ejecutá todo desde una carpeta limpia: clonás o copiás el proyecto, creás un entorno nuevo, instalás con pip install -r requirements.txt, corrés los datos de ejemplo y el verificador.",
          "Si algo falla ahí, falla también en la computadora de quien evalúa."
        ],
        "code": "python -m venv entorno\nsource entorno/bin/activate        # en Windows: entorno\\Scripts\\activate\npip install -r requirements.txt\npython generar_datos.py\npython verificar.py",
        "sinvalidar": true
      },
      {
        "t": "Errores típicos de pandas",
        "p": [
          "Estos son los fallos que aparecen una y otra vez:"
        ],
        "lista": [
          "Resultados sin guardar: df.dropna() o df.fillna(0) no modifican la tabla; hay que asignar.",
          "Combinar condiciones con and u or en vez de & y |, con cada condición entre paréntesis.",
          "Sumar toda una columna cuando se pedía por grupo (falta groupby).",
          "Promedios engañosos: un valor extremo mueve mucho la media; la mediana ayuda a ver el caso típico.",
          "Columnas de texto que parecen números y no se pueden calcular.",
          "Fechas como texto, que impiden agrupar por mes."
        ]
      },
      {
        "t": "Errores típicos de gráficos",
        "p": [
          "Los gráficos son lo primero que ve quien evalúa. Revisá que cada uno tenga título, nombres de ejes con unidad y una conclusión escrita. Evitá las tortas con muchas porciones, los colores que cuesta distinguir y los ejes de barras que no empiezan en 0.",
          "Comprobá además que las imágenes se guarden en la carpeta pedida y que el programa no dependa de que se abra una ventana."
        ]
      },
      {
        "t": "Cómo defender tus decisiones",
        "p": [
          "Es habitual que después de la entrega te pidan explicar el trabajo. Preparate para responder por qué trataste los vacíos de esa manera, por qué elegiste ese tipo de gráfico o por qué usaste mediana en vez de promedio. La mejor respuesta es una razón y un dato: mostrar el caso concreto que te llevó a decidir.",
          "Si algo no está perfecto, decilo vos primero y explicá cómo lo mejorarías: demuestra que entendés el problema."
        ]
      }
    ],
    "errores": [
      "Entregar sin ejecutar todo desde cero.",
      "Informe que no coincide con lo que hace el código.",
      "No incluir requirements.txt ni README.",
      "Dejar archivos temporales o datos privados en la carpeta de entrega.",
      "No poder explicar por qué se tomó una decisión."
    ],
    "probalo": "Copiá tu proyecto a una carpeta nueva, creá un entorno virtual y seguí tu propio README paso a paso. Anotá cada vez que tuviste que improvisar: eso es lo que falta en el README.",
    "recordar": "Ejecutá todo desde una carpeta limpia, cazá los errores típicos de pandas y de gráficos, y preparate para defender cada decisión con una razón y un dato."
  };
})();
