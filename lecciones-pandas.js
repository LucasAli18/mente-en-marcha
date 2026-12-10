/* Mente en Marcha — Teoría de pandas. Los resultados que aparecen en los ejemplos se generaron ejecutando pandas de verdad. */
(function () {
  var L = window.MENTE.lecciones;
  L["pd-base"] = {
  "resumen": "pandas guarda los datos en tablas llamadas DataFrame. Aprender a crearlas, mirarlas y sacar estadísticas simples es el primer paso del análisis de datos.",
  "secciones": [
    {
      "t": "Qué es pandas",
      "p": [
        "pandas es la librería de Python para trabajar con datos en forma de tabla. Con ella cargás un archivo (CSV o Excel), filtrás filas, limpiás errores, agrupás y calculás estadísticas, todo con pocas líneas.",
        "Se usa en análisis de datos, ciencia de datos, finanzas, investigación y para automatizar planillas."
      ]
    },
    {
      "t": "Cómo probarlo gratis",
      "p": [
        "Esta ruta no ejecuta pandas dentro de la app (es muy pesado para el navegador): se aprende leyendo y prediciendo el resultado. Pero conviene probar los ejemplos de verdad. Dos opciones gratuitas:"
      ],
      "lista": [
        "Google Colab (colab.research.google.com): abrís un cuaderno desde el navegador, con pandas ya instalado. No instalás nada.",
        "En tu computadora: instalás Python y ejecutás pip install pandas matplotlib."
      ]
    },
    {
      "t": "El DataFrame: una tabla",
      "p": "Un DataFrame es una tabla con filas y columnas. Cada columna tiene un nombre y un tipo de dato. Se puede crear desde un diccionario de Python: cada clave es una columna y cada lista, sus valores.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df)\n\n# Resultado:\n#   nombre  nota curso\n# 0    Ana     8     A\n# 1   Luis     5     B\n# 2  Marta     9     A\n# 3  Pedro     6     B"
    },
    {
      "t": "La Series: una columna",
      "p": "Cuando sacás una sola columna con df[\"nota\"], obtenés una Series: una lista de valores con su índice (la etiqueta de cada fila). La mayoría de las operaciones se aplican sobre Series.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nnotas = df[\"nota\"]\nprint(notas)\nprint(type(notas).__name__)\n\n# Resultado:\n# 0    8\n# 1    5\n# 2    9\n# 3    6\n# Name: nota, dtype: int64\n# Series"
    },
    {
      "t": "Mirar una tabla nueva",
      "p": "Lo primero que se hace con datos desconocidos es espiarlos:",
      "lista": [
        "df.head(): las primeras filas.",
        "df.shape: cuántas filas y columnas hay.",
        "df.columns: los nombres de las columnas.",
        "df.info(): tipos de dato y vacíos.",
        "df.describe(): estadísticas rápidas de las columnas numéricas."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df.shape)\nprint(list(df.columns))\nprint(df.describe())\n\n# Resultado:\n# (4, 3)\n# ['nombre', 'nota', 'curso']\n#            nota\n# count  4.000000\n# mean   7.000000\n# std    1.825742\n# min    5.000000\n# 25%    5.750000\n# 50%    7.000000\n# 75%    8.250000\n# max    9.000000"
    },
    {
      "t": "Estadísticas de una columna",
      "p": "Sobre una Series se calcula directamente: mean (promedio), sum (suma), max, min, median (mediana) y count (cantidad de valores).",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df[\"nota\"].mean())\nprint(df[\"nota\"].max())\nprint(df[\"nota\"].median())\n\n# Resultado:\n# 7.0\n# 9\n# 7.0"
    },
    {
      "t": "Agregar una columna nueva",
      "p": "Se crea asignando a un nombre nuevo. Se calcula fila por fila sin necesidad de un bucle.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\ndf[\"aprobado\"] = df[\"nota\"] >= 6\ndf[\"nota_sobre_100\"] = df[\"nota\"] * 10\nprint(df)\n\n# Resultado:\n#   nombre  nota curso  aprobado  nota_sobre_100\n# 0    Ana     8     A      True              80\n# 1   Luis     5     B     False              50\n# 2  Marta     9     A      True              90\n# 3  Pedro     6     B      True              60"
    }
  ],
  "errores": [
    "Olvidar los paréntesis de un método (df[\"nota\"].mean en lugar de .mean()).",
    "Escribir mal el nombre de una columna: pandas distingue mayúsculas de minúsculas.",
    "Confundir una Series (una columna) con un DataFrame (la tabla).",
    "No mirar la tabla (head, shape, info) antes de calcular.",
    "Creer que df[\"x\"] * 2 modifica la tabla: solo calcula; hay que asignar el resultado."
  ],
  "probalo": "Abrí Google Colab, creá una tabla con tres amigos (nombre, edad, ciudad) y calculá la edad promedio. Después agregá una columna que diga si es mayor de edad.",
  "recordar": "Un DataFrame es una tabla, una Series es una columna; con head, shape y describe se explora, y los cálculos se hacen sobre columnas completas."
};
  L["pd-filtrar"] = {
  "resumen": "Filtrar es quedarte con las filas y columnas que importan: se hace con condiciones, loc e iloc.",
  "secciones": [
    {
      "t": "Elegir columnas",
      "p": "Con corchetes elegís una columna (devuelve una Series) o varias a la vez (con una lista, devuelve un DataFrame).",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df[\"nombre\"].tolist())\nprint(df[[\"nombre\", \"nota\"]])\n\n# Resultado:\n# ['Ana', 'Luis', 'Marta', 'Pedro']\n#   nombre  nota\n# 0    Ana     8\n# 1   Luis     5\n# 2  Marta     9\n# 3  Pedro     6"
    },
    {
      "t": "Filtrar filas con una condición",
      "p": [
        "Una condición sobre una columna devuelve una máscara: una serie de verdadero y falso, uno por fila. Si la ponés entre corchetes, pandas se queda con las filas verdaderas."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nmascara = df[\"nota\"] >= 6\nprint(mascara.tolist())\nprint(df[mascara])\n\n# Resultado:\n# [True, False, True, True]\n#   nombre  nota curso\n# 0    Ana     8     A\n# 2  Marta     9     A\n# 3  Pedro     6     B"
    },
    {
      "t": "Combinar condiciones",
      "p": "Para combinar se usan & (y), | (o) y ~ (no), y cada condición va entre paréntesis. No se pueden usar and, or ni not de Python: con columnas completas dan error.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df[(df[\"curso\"] == \"A\") & (df[\"nota\"] > 8)])\nprint(df[(df[\"nota\"] < 6) | (df[\"nota\"] > 8)])\n\n# Resultado:\n#   nombre  nota curso\n# 2  Marta     9     A\n#   nombre  nota curso\n# 1   Luis     5     B\n# 2  Marta     9     A"
    },
    {
      "t": "loc e iloc",
      "p": "Para elegir filas y columnas a la vez hay dos herramientas. loc usa etiquetas (el nombre de la fila y de la columna). iloc usa posiciones numéricas empezando en 0.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df.loc[0, \"nombre\"])      # por etiqueta\nprint(df.iloc[1, 1])             # por posición: fila 1, columna 1\nprint(df.loc[df[\"nota\"] > 6, [\"nombre\", \"nota\"]])\n\n# Resultado:\n# Ana\n# 5\n#   nombre  nota\n# 0    Ana     8\n# 2  Marta     9"
    },
    {
      "t": "Ordenar",
      "p": "sort_values ordena por una columna. Con ascending=False va de mayor a menor.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df.sort_values(\"nota\", ascending=False))\n\n# Resultado:\n#   nombre  nota curso\n# 2  Marta     9     A\n# 0    Ana     8     A\n# 3  Pedro     6     B\n# 1   Luis     5     B"
    },
    {
      "t": "isin y str.contains",
      "p": "isin sirve para preguntar si el valor está dentro de una lista. Para buscar texto parcial se usa .str.contains.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"nombre\": [\"Ana\", \"Luis\", \"Marta\", \"Pedro\"],\n    \"nota\": [8, 5, 9, 6],\n    \"curso\": [\"A\", \"B\", \"A\", \"B\"],\n})\n\nprint(df[df[\"nombre\"].isin([\"Ana\", \"Luis\"])])\nprint(df[df[\"nombre\"].str.contains(\"ar\")])\n\n# Resultado:\n#   nombre  nota curso\n# 0    Ana     8     A\n# 1   Luis     5     B\n#   nombre  nota curso\n# 2  Marta     9     A"
    }
  ],
  "errores": [
    "Usar and / or en lugar de & / |.",
    "Olvidar los paréntesis alrededor de cada condición.",
    "Confundir loc (etiquetas) con iloc (posiciones).",
    "Pensar que el filtro modifica la tabla original: devuelve una nueva.",
    "Escribir df[\"nota\" >= 6] en lugar de df[df[\"nota\"] >= 6]."
  ],
  "probalo": "Con la tabla de alumnos, escribí un filtro para obtener los alumnos del curso B con nota mayor a 5. ¿Quiénes quedan? Verificalo en Colab.",
  "recordar": "Filtrar es df[condicion]; las condiciones se combinan con &, | y ~ entre paréntesis; loc elige por etiqueta e iloc por posición."
};
  L["pd-agrupar"] = {
  "resumen": "groupby divide la tabla en grupos y calcula algo en cada uno: es la herramienta clave para responder preguntas del tipo \"por cada…\".",
  "secciones": [
    {
      "t": "La idea de groupby",
      "p": [
        "Cuando la pregunta es \"¿cuánto vendió CADA ciudad?\" o \"¿cuál es el promedio POR curso?\", se agrupa. El proceso tiene tres pasos: dividir la tabla en grupos, calcular algo en cada grupo y juntar los resultados.",
        "Es lo mismo que GROUP BY en SQL o una tabla dinámica de Excel."
      ]
    },
    {
      "t": "Suma, promedio y conteo por grupo",
      "p": "Se elige la columna por la que se agrupa, la columna a resumir y la operación.",
      "code": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\", \"Rosario\"],\n    \"producto\": [\"Mate\", \"Mate\", \"Yerba\", \"Termo\", \"Termo\"],\n    \"total\": [100, 50, 200, 70, 30],\n})\n\nprint(ventas.groupby(\"ciudad\")[\"total\"].sum())\nprint(ventas.groupby(\"ciudad\")[\"total\"].mean())\nprint(ventas.groupby(\"ciudad\")[\"total\"].count())\n\n# Resultado:\n# ciudad\n# Rosario    330\n# Salta      120\n# Name: total, dtype: int64\n# ciudad\n# Rosario    110.0\n# Salta       60.0\n# Name: total, dtype: float64\n# ciudad\n# Rosario    3\n# Salta      2\n# Name: total, dtype: int64"
    },
    {
      "t": "Contar con value_counts",
      "p": "Para contar cuántas veces aparece cada valor de una columna hay un atajo: value_counts.",
      "code": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\", \"Rosario\"],\n    \"producto\": [\"Mate\", \"Mate\", \"Yerba\", \"Termo\", \"Termo\"],\n    \"total\": [100, 50, 200, 70, 30],\n})\n\nprint(ventas[\"ciudad\"].value_counts())\n\n# Resultado:\n# ciudad\n# Rosario    3\n# Salta      2\n# Name: count, dtype: int64"
    },
    {
      "t": "Varias estadísticas a la vez",
      "p": "Con agg se piden varias operaciones juntas.",
      "code": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\", \"Rosario\"],\n    \"producto\": [\"Mate\", \"Mate\", \"Yerba\", \"Termo\", \"Termo\"],\n    \"total\": [100, 50, 200, 70, 30],\n})\n\nprint(ventas.groupby(\"ciudad\")[\"total\"].agg([\"sum\", \"mean\", \"count\"]))\n\n# Resultado:\n#          sum   mean  count\n# ciudad                    \n# Rosario  330  110.0      3\n# Salta    120   60.0      2"
    },
    {
      "t": "Agrupar por dos columnas",
      "p": "Se pasa una lista de columnas: se arma un grupo por cada combinación.",
      "code": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\", \"Rosario\"],\n    \"producto\": [\"Mate\", \"Mate\", \"Yerba\", \"Termo\", \"Termo\"],\n    \"total\": [100, 50, 200, 70, 30],\n})\n\nprint(ventas.groupby([\"ciudad\", \"producto\"])[\"total\"].sum())\n\n# Resultado:\n# ciudad   producto\n# Rosario  Mate        100\n#          Termo        30\n#          Yerba       200\n# Salta    Mate         50\n#          Termo        70\n# Name: total, dtype: int64"
    },
    {
      "t": "Después de agrupar: ordenar y reiniciar",
      "p": "El resultado de groupby tiene la columna agrupada como índice. Con reset_index vuelve a ser una columna común, y con sort_values se ordena el resultado para ver los mayores primero.",
      "code": "import pandas as pd\n\nventas = pd.DataFrame({\n    \"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\", \"Rosario\"],\n    \"producto\": [\"Mate\", \"Mate\", \"Yerba\", \"Termo\", \"Termo\"],\n    \"total\": [100, 50, 200, 70, 30],\n})\n\nresumen = ventas.groupby(\"ciudad\")[\"total\"].sum().reset_index()\nprint(resumen.sort_values(\"total\", ascending=False))\n\n# Resultado:\n#     ciudad  total\n# 0  Rosario    330\n# 1    Salta    120"
    }
  ],
  "errores": [
    "Escribir groupby con corchetes en lugar de paréntesis.",
    "Agrupar y olvidarse de indicar la columna a resumir.",
    "Confundir count (cuántas filas) con sum (sumar importes).",
    "Filtrar cuando la pregunta pedía \"por cada\".",
    "No usar reset_index y luego no encontrar la columna agrupada."
  ],
  "probalo": "Con una tabla de ventas, respondé tres preguntas: ¿cuánto se vendió por ciudad? ¿Cuál es el producto más vendido? ¿Cuál es el promedio por venta en cada ciudad?",
  "recordar": "Dividir, calcular y juntar: groupby(columna)[columna_a_resumir].operación(); value_counts cuenta repeticiones."
};
  L["pd-limpiar"] = {
  "resumen": "Los datos reales vienen sucios: vacíos, duplicados, espacios y tipos equivocados. Limpiarlos bien es gran parte del trabajo real de análisis.",
  "secciones": [
    {
      "t": "Por qué limpiar",
      "p": [
        "Se dice que el 80% del tiempo de un analista se va en preparar los datos. Con datos sucios, un promedio o un total pueden dar resultados engañosos sin avisar.",
        "Conviene mirar siempre antes de calcular: ¿hay valores vacíos? ¿filas repetidas? ¿los números están guardados como texto?"
      ]
    },
    {
      "t": "Encontrar valores vacíos",
      "p": "Los vacíos aparecen como NaN. isna marca cada uno; sumando los verdaderos se cuenta cuántos hay.",
      "code": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\"nombre\": [\"Ana\", \"Luis\", \"Ana\", None], \"edad\": [30, np.nan, 30, 25]})\nprint(df.isna())\nprint(df.isna().sum())\n\n# Resultado:\n#    nombre   edad\n# 0   False  False\n# 1   False   True\n# 2   False  False\n# 3    True  False\n# nombre    1\n# edad      1\n# dtype: int64"
    },
    {
      "t": "Eliminar o completar",
      "p": "Hay dos caminos con los vacíos: descartar las filas incompletas (dropna) o completarlas con un valor (fillna). Ninguno es siempre correcto: depende del caso.",
      "code": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\"nombre\": [\"Ana\", \"Luis\", \"Ana\", None], \"edad\": [30, np.nan, 30, 25]})\nprint(df.dropna())\ndf[\"edad\"] = df[\"edad\"].fillna(df[\"edad\"].median())\nprint(df)\n\n# Resultado:\n#   nombre  edad\n# 0    Ana  30.0\n# 2    Ana  30.0\n#   nombre  edad\n# 0    Ana  30.0\n# 1   Luis  30.0\n# 2    Ana  30.0\n# 3    NaN  25.0",
      "nota": "pandas devuelve una copia nueva: si no guardás el resultado (df[\"edad\"] = ...), la tabla original no cambia."
    },
    {
      "t": "Duplicados",
      "p": "Las filas repetidas inflan los totales. duplicated las marca y drop_duplicates deja una sola copia.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"nombre\": [\"Ana\", \"Luis\", \"Ana\"], \"edad\": [30, 28, 30]})\nprint(df.duplicated().sum())\nprint(df.drop_duplicates())\n\n# Resultado:\n# 1\n#   nombre  edad\n# 0    Ana    30\n# 1   Luis    28"
    },
    {
      "t": "Convertir tipos",
      "p": "Si una columna de números llega como texto, no se puede sumar ni comparar bien. astype convierte el tipo y to_numeric lo hace con más cuidado ante valores raros.",
      "code": "import pandas as pd\n\ns = pd.Series([\"10\", \"20\", \"x\"])\nprint(pd.to_numeric(s, errors=\"coerce\"))\nprint(pd.Series([\"1\", \"2\", \"3\"]).astype(int).sum())\n\n# Resultado:\n# 0    10.0\n# 1    20.0\n# 2     NaN\n# dtype: float64\n# 6"
    },
    {
      "t": "Limpiar textos",
      "p": "Con .str se aplican operaciones de texto a toda la columna: quitar espacios, cambiar mayúsculas, reemplazar.",
      "code": "import pandas as pd\n\nnombres = pd.Series([\" ana \", \"LUIS\", \"marta  \"])\nprint(nombres.str.strip().str.title().tolist())\n\n# Resultado:\n# ['Ana', 'Luis', 'Marta']"
    }
  ],
  "errores": [
    "Rellenar siempre con 0 y falsear los datos.",
    "No guardar el resultado de fillna o dropna.",
    "Borrar filas con vacíos sin saber cuántas se pierden.",
    "Dejar números guardados como texto.",
    "No documentar qué decisiones de limpieza se tomaron."
  ],
  "probalo": "Armá en Colab una tabla de cinco filas con un valor vacío, un duplicado y un número guardado como texto, y limpiala paso a paso. Escribí en comentarios qué hiciste y por qué.",
  "recordar": "Antes de calcular: buscar vacíos, duplicados y tipos incorrectos; guardar siempre el resultado de la limpieza y justificar las decisiones."
};
  L["pd-graficos"] = {
  "resumen": "Un gráfico bien elegido muestra en un segundo lo que una tabla esconde. pandas usa matplotlib por debajo para dibujarlos.",
  "secciones": [
    {
      "t": "Para qué sirve graficar",
      "p": [
        "Un gráfico responde una pregunta: ¿qué ciudad vende más? ¿Cómo evolucionaron las ventas? ¿Hay algún valor raro? Una tabla de mil filas no deja ver patrones; un gráfico, sí."
      ]
    },
    {
      "t": "Gráfico de barras",
      "p": "Es ideal para comparar cantidades entre categorías. Con pandas se arma directamente desde un resultado agrupado.",
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\n\nventas = pd.DataFrame({\"ciudad\": [\"Rosario\", \"Salta\", \"Rosario\", \"Salta\"], \"total\": [100, 50, 200, 70]})\nresumen = ventas.groupby(\"ciudad\")[\"total\"].sum()\nresumen.plot(kind=\"bar\", title=\"Ventas por ciudad\")\nplt.ylabel(\"Total vendido ($)\")\nplt.show()"
    },
    {
      "t": "Gráfico de líneas",
      "p": "Muestra la evolución en el tiempo. El tiempo va en el eje horizontal y los puntos se unen en orden.",
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\n\nmeses = pd.Series([120, 150, 130, 180], index=[\"Ene\", \"Feb\", \"Mar\", \"Abr\"])\nmeses.plot(kind=\"line\", marker=\"o\", title=\"Ventas por mes\")\nplt.ylabel(\"Pesos\")\nplt.show()"
    },
    {
      "t": "Qué gráfico elegir",
      "p": "La elección depende de la pregunta:",
      "lista": [
        "Comparar categorías: barras.",
        "Evolución en el tiempo: líneas.",
        "Distribución de un valor (cuántos están en cada rango): histograma.",
        "Relación entre dos números: dispersión (scatter).",
        "Partes de un todo, solo con pocas porciones: circular."
      ]
    },
    {
      "t": "Reglas para un gráfico honesto",
      "p": "Un gráfico debe poder entenderse sin que estés al lado:",
      "lista": [
        "Título claro y nombres de ejes con su unidad.",
        "En barras, el eje vertical empieza en 0: cortarlo exagera las diferencias.",
        "Pocos colores y con significado.",
        "Nada de efectos 3D ni decoración que distraiga."
      ],
      "nota": "Cortar el eje o elegir el gráfico equivocado es una de las formas más comunes de engañar con datos, a propósito o por descuido."
    },
    {
      "t": "Histograma",
      "p": "Un histograma cuenta cuántos valores caen en cada rango: sirve para ver cómo se reparten las notas, los sueldos o las edades.",
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\n\nnotas = pd.Series([4, 5, 6, 6, 7, 7, 7, 8, 9, 10])\nnotas.plot(kind=\"hist\", bins=5, title=\"Distribución de notas\")\nplt.xlabel(\"Nota\")\nplt.show()"
    }
  ],
  "errores": [
    "Elegir un gráfico circular con muchas categorías.",
    "Olvidar el título y los nombres de los ejes.",
    "Cortar el eje vertical de un gráfico de barras.",
    "Usar muchos colores sin significado.",
    "Graficar sin haber limpiado los datos primero."
  ],
  "probalo": "Pensá en una pregunta sobre tus propios datos (gastos del mes, notas, horas de estudio) y decidí qué gráfico la respondería mejor. Dibujalo en papel con título y ejes.",
  "recordar": "Barras para comparar, líneas para el tiempo, histograma para la distribución; siempre con título, ejes con nombre y barras desde cero."
};
  L["pd-unir"] = {
  "resumen": "Los datos casi siempre están repartidos en varias tablas. merge las relaciona por una columna en común (como un JOIN) y concat las apila.",
  "secciones": [
    {
      "t": "Por qué hay varias tablas",
      "p": [
        "Los datos se separan para no repetirse: la tabla de clientes guarda los datos del cliente una vez y la de pedidos solo guarda el número del cliente. Para analizar, hay que volver a unirlas.",
        "Es lo mismo que un JOIN en SQL."
      ]
    },
    {
      "t": "merge: unir por una columna",
      "p": "pd.merge une dos tablas buscando filas con el mismo valor en la columna que las relaciona. Si la columna se llama distinto en cada tabla, se indica con left_on y right_on.",
      "code": "import pandas as pd\n\nclientes = pd.DataFrame({\"id\": [1, 2, 3], \"nombre\": [\"Ana\", \"Luis\", \"Marta\"]})\npedidos = pd.DataFrame({\"cliente_id\": [1, 1, 3, 4], \"total\": [100, 50, 70, 20]})\nm = pd.merge(clientes, pedidos, left_on=\"id\", right_on=\"cliente_id\")\nprint(m)\n\n# Resultado:\n#    id nombre  cliente_id  total\n# 0   1    Ana           1    100\n# 1   1    Ana           1     50\n# 2   3  Marta           3     70"
    },
    {
      "t": "Tipos de unión (how)",
      "p": "El parámetro how decide qué pasa con las filas sin pareja:",
      "lista": [
        "inner (por defecto): solo las filas que tienen pareja en las dos tablas.",
        "left: todas las de la tabla izquierda; si no hay pareja, quedan vacíos.",
        "right: lo mismo, pero con la derecha.",
        "outer: todas las filas de las dos tablas."
      ],
      "code": "import pandas as pd\n\nclientes = pd.DataFrame({\"id\": [1, 2, 3], \"nombre\": [\"Ana\", \"Luis\", \"Marta\"]})\npedidos = pd.DataFrame({\"cliente_id\": [1, 1, 3, 4], \"total\": [100, 50, 70, 20]})\nm = pd.merge(clientes, pedidos, left_on=\"id\", right_on=\"cliente_id\", how=\"left\")\nprint(m)\n\n# Resultado:\n#    id nombre  cliente_id  total\n# 0   1    Ana         1.0  100.0\n# 1   1    Ana         1.0   50.0\n# 2   2   Luis         NaN    NaN\n# 3   3  Marta         3.0   70.0"
    },
    {
      "t": "Unir y después agrupar",
      "p": "El patrón más frecuente: unir las tablas y agrupar para responder una pregunta, como \"¿cuánto compró cada cliente?\".",
      "code": "import pandas as pd\n\nclientes = pd.DataFrame({\"id\": [1, 2, 3], \"nombre\": [\"Ana\", \"Luis\", \"Marta\"]})\npedidos = pd.DataFrame({\"cliente_id\": [1, 1, 3, 4], \"total\": [100, 50, 70, 20]})\nm = pd.merge(clientes, pedidos, left_on=\"id\", right_on=\"cliente_id\")\nprint(m.groupby(\"nombre\")[\"total\"].sum())\n\n# Resultado:\n# nombre\n# Ana      150\n# Marta     70\n# Name: total, dtype: int64"
    },
    {
      "t": "concat: apilar tablas",
      "p": "Si tenés varias tablas con las mismas columnas (por ejemplo, las ventas de cada mes), concat las apila una debajo de otra. Con ignore_index=True se renumeran las filas.",
      "code": "import pandas as pd\n\nenero = pd.DataFrame({\"producto\": [\"Mate\"], \"total\": [100]})\nfebrero = pd.DataFrame({\"producto\": [\"Yerba\", \"Termo\"], \"total\": [80, 300]})\nprint(pd.concat([enero, febrero], ignore_index=True))\n\n# Resultado:\n#   producto  total\n# 0     Mate    100\n# 1    Yerba     80\n# 2    Termo    300"
    },
    {
      "t": "Controlar el resultado",
      "p": "Después de unir, siempre conviene verificar con shape cuántas filas quedaron. Si aparecen más filas de las esperadas, hay claves repetidas; si faltan, hay claves sin pareja. El parámetro validate=\"one_to_many\" hace que pandas avise si la relación no es la que creías."
    }
  ],
  "errores": [
    "Usar on= con una columna que no existe en las dos tablas.",
    "No revisar cuántas filas quedaron después de unir.",
    "Elegir inner y perder filas sin darse cuenta.",
    "Usar concat cuando se necesitaba relacionar por una clave (merge).",
    "Unir por una columna con valores repetidos y multiplicar las filas sin querer."
  ],
  "probalo": "Armá dos tablas chicas (alumnos y notas) con un alumno sin notas y una nota de un alumno que no existe. Probá los cuatro tipos de unión y anotá cuántas filas da cada uno.",
  "recordar": "merge relaciona por una clave (inner, left, right, outer según qué filas sin pareja querés conservar); concat apila tablas iguales; siempre verificá las filas resultantes."
};
  L["pd-fechas"] = {
  "resumen": "Las fechas permiten responder preguntas como \"¿cuánto vendimos por mes?\". Para eso hay que convertirlas bien a datetime.",
  "secciones": [
    {
      "t": "Fechas como texto o como fechas",
      "p": [
        "Al cargar un archivo, las fechas casi siempre llegan como texto (\"2024-03-02\"). Como texto no se pueden restar, ordenar bien ni agrupar por mes. Convertidas a datetime sí.",
        "La conversión se hace con pd.to_datetime."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"fecha\": [\"2024-01-15\", \"2024-03-02\"]})\nprint(df[\"fecha\"].dtype)\ndf[\"fecha\"] = pd.to_datetime(df[\"fecha\"])\nprint(df[\"fecha\"].dtype)\n\n# Resultado:\n# str\n# datetime64[us]"
    },
    {
      "t": "Extraer partes de la fecha",
      "p": "Con .dt se accede al año, mes, día y día de la semana de una columna datetime.",
      "code": "import pandas as pd\n\ns = pd.to_datetime(pd.Series([\"2024-01-15\", \"2024-03-02\"]))\nprint(s.dt.year.tolist())\nprint(s.dt.month.tolist())\nprint(s.dt.day_name().tolist())\n\n# Resultado:\n# [2024, 2024]\n# [1, 3]\n# ['Monday', 'Saturday']"
    },
    {
      "t": "Restar fechas",
      "p": "La diferencia entre dos fechas es un intervalo de tiempo. Con .days se obtienen los días.",
      "code": "import pandas as pd\n\ninicio = pd.to_datetime(\"2024-02-01\")\nfin = pd.to_datetime(\"2024-03-01\")\nprint((fin - inicio).days)\n\n# Resultado:\n# 29"
    },
    {
      "t": "Filtrar por fecha",
      "p": "Con la columna ya convertida, se puede comparar con un texto de fecha para quedarse con un período.",
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"fecha\": pd.to_datetime([\"2024-01-10\", \"2024-02-05\", \"2024-03-01\"]), \"ventas\": [10, 20, 30]})\nprint(df[df[\"fecha\"] >= \"2024-02-01\"])\n\n# Resultado:\n#        fecha  ventas\n# 1 2024-02-05      20\n# 2 2024-03-01      30"
    },
    {
      "t": "Agrupar por período con resample",
      "p": "resample agrupa una serie por períodos de tiempo (días, semanas, meses). Requiere que las fechas sean el índice. \"MS\" agrupa por mes.",
      "code": "import pandas as pd\n\nfechas = pd.to_datetime([\"2024-01-01\", \"2024-01-15\", \"2024-02-01\", \"2024-02-20\"])\nventas = pd.Series([1, 2, 3, 4], index=fechas)\nprint(ventas.resample(\"MS\").sum())\n\n# Resultado:\n# 2024-01-01    3\n# 2024-02-01    7\n# Freq: MS, dtype: int64"
    },
    {
      "t": "Formatos y zonas horarias",
      "p": "Una fecha como 03/04/2024 es ambigua: puede ser 3 de abril o 4 de marzo. Se indica el formato con el parámetro format. Y para guardar horas de usuarios de varios países conviene usar UTC y convertir a la zona local solo al mostrar.",
      "code": "import pandas as pd\n\nprint(pd.to_datetime(\"03/04/2024\", format=\"%d/%m/%Y\"))\nprint(pd.to_datetime(\"03/04/2024\", format=\"%m/%d/%Y\"))\n\n# Resultado:\n# 2024-04-03 00:00:00\n# 2024-03-04 00:00:00"
    }
  ],
  "errores": [
    "Intentar usar .dt en una columna que todavía es texto.",
    "Interpretar mal un formato ambiguo (día/mes o mes/día).",
    "Olvidar que resample necesita fechas en el índice.",
    "Comparar fechas guardadas como texto.",
    "Guardar horas locales sin aclarar la zona horaria."
  ],
  "probalo": "Tomá tus gastos de una semana con su fecha en una tabla de pandas, convertí la fecha y calculá cuánto gastaste por día de la semana. ¿Qué día gastás más?",
  "recordar": "Convertí con to_datetime, extraé partes con .dt, restá fechas para obtener intervalos y agrupá con resample."
};
})();
