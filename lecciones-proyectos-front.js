/* Mente en Marcha — Teoría y material del proyecto "Front del Cine Club" (React + Vite). La solución de referencia pasa las 11 pruebas del verificador y se probó contra la API real. */
(function () {
  var L = window.MENTE.lecciones;
  L["pe-front"] = {
    "resumen": "Proyecto de 5 días: construir con React y Vite la pantalla del Cine Club que consume la API de reservas. Tenés enunciado, requisitos, plan, un verificador con una API simulada (no necesitás tener el back-end andando), la solución de referencia y la plantilla del informe.",
    "secciones": [
      {
        "t": "Enunciado",
        "p": [
          "El Cine Club Aurora ya tiene su API de reservas (la del proyecto \"Cine Club\", en Java o en Node). Ahora necesita la pantalla que usan los socios: ver las funciones con los lugares que quedan, reservar con su DNI y consultar sus reservas.",
          "Tu tarea es construir ese front con React y Vite. La pantalla tiene que manejar bien los tres estados de cualquier dato remoto (cargando, error y datos), mostrar los mensajes que devuelve la API cuando algo sale mal y evitar enviar la misma reserva dos veces.",
          "Tecnologías: React 18 o superior, Vite y fetch. Las pruebas usan Vitest y Testing Library. Tenés 5 días y un informe final."
        ]
      },
      {
        "t": "Requisitos",
        "p": [
          "El verificador busca elementos por su rol, etiqueta y texto, igual que lo haría una persona. Respetá estos textos y estructuras:"
        ],
        "lista": [
          "F1: mientras carga la lista, se ve el texto \"Cargando funciones...\".",
          "F2: cada función se muestra dentro de un <article> con su título en un encabezado (h3) y el texto \"N disponibles\".",
          "F3: si la lista falla, aparece un mensaje con role=\"alert\" que dice \"No se pudieron cargar las funciones\".",
          "F4: si disponibles es 0, la función dice \"Agotada\" y su botón \"Reservar\" está deshabilitado.",
          "F5: hay un único campo con la etiqueta \"Tu DNI\". Si se hace clic en \"Reservar\" sin DNI, no se llama a la API y aparece un role=\"alert\" con \"Ingresá tu DNI\".",
          "F6: al reservar se envía POST /api/reservas con {\"clienteDni\",\"funcionId\"} (funcionId es número), aparece un role=\"status\" con \"Reserva confirmada\" y se vuelve a pedir la lista de funciones.",
          "F7: si la respuesta trae \"gratis\": true, el mensaje lo avisa (\"¡Reserva gratis!\").",
          "F8: si la API responde un error (409, 404...), se muestra el texto del campo \"error\" en un role=\"alert\".",
          "F9: mientras se espera la respuesta de una reserva no se puede enviar otra (botón deshabilitado).",
          "F10: el botón \"Ver mis reservas\" pide GET /api/clientes/{dni}/reservas y muestra una lista (<ul>) con el estado de cada una.",
          "F11: si el cliente no existe, se muestra el error de la API.",
          "F12: informe con introducción, decisiones, supuestos, pruebas, problemas y conclusiones, más capturas de pantalla y un esquema de los componentes."
        ]
      },
      {
        "t": "Plan de 5 días",
        "p": [
          "Una forma de repartir el trabajo:"
        ],
        "lista": [
          "Día 1: leé el enunciado, dibujá la pantalla en papel, creá el proyecto con Vite (npm create vite) y levantá la API del cine club para tener datos reales. Primer commit.",
          "Día 2: api.js y la lista de funciones con los tres estados (F1, F2, F3, F4).",
          "Día 3: el formulario de reserva con DNI, validación, mensajes y actualización de la lista (F5, F6, F7, F8, F9).",
          "Día 4: \"Ver mis reservas\" (F10, F11), pruebas con el verificador en OK y prueba manual contra la API real.",
          "Día 5: estilos (lo justo), informe con capturas, README y entrega."
        ]
      },
      {
        "t": "Preparar el proyecto",
        "p": [
          "Creá el proyecto e instalá las herramientas de prueba. Después copiá los archivos de configuración de esta lección:"
        ],
        "code": "npm create vite@latest cine-front -- --template react\ncd cine-front\nnpm install\nnpm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event\n\n# después de copiar vite.config.js, src/preparar-pruebas.js y el verificador:\nnpm test           # corre las pruebas\nnpm run dev        # levanta el front en http://localhost:5173",
        "sinvalidar": true
      },
      {
        "t": "Configuración: vite.config.js",
        "p": [
          "El proxy hace que el navegador pida /api en el mismo origen del front y Vite lo reenvíe a la API (puerto 8080 si usás la de Java, 3000 si usás la de Node: cambiá el número). Así no tenés problemas de CORS en desarrollo. La sección test configura Vitest para simular un navegador."
        ],
        "code": "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({\n  plugins: [react()],\n  server: { proxy: { '/api': 'http://localhost:8080' } },   // el front llama a /api y Vite lo reenvía a tu back-end\n  test: { environment: 'jsdom', globals: true, setupFiles: './src/preparar-pruebas.js' }\n});\n\n// src/preparar-pruebas.js\nimport '@testing-library/jest-dom/vitest';\n\n// package.json: agregá en \"scripts\"\n//   \"test\": \"vitest run\"",
        "sinvalidar": true
      },
      {
        "t": "Verificador: verificar-front.test.jsx",
        "p": [
          "El verificador renderiza tu App con una API simulada, así que no necesitás tener el back-end levantado. Copialo a la carpeta src/ y ejecutá npm test. Tu src/App.jsx tiene que exportar el componente App por defecto. Cada prueba lleva el código del requisito (F1, F2...) en su nombre. No lo modifiques."
        ],
        "code": "/**\n * Verificador del front \"Cine Club\": prueba tu pantalla con una API simulada (no hace falta el back-end).\n * Uso: copialo a src/, instalá vitest y Testing Library (ver la lección) y ejecutá  npm test\n * Tu src/App.jsx debe exportar el componente App por defecto. No modifiques este archivo.\n */\nimport { render, screen, within, waitFor } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';\nimport App from './App.jsx';\n\nconst FUNCIONES = [\n  { id: 1, titulo: 'Casablanca', fechaHora: '2030-06-01T20:00:00', capacidad: 10, disponibles: 4 },\n  { id: 2, titulo: 'Metrópolis', fechaHora: '2030-06-02T20:00:00', capacidad: 10, disponibles: 0 }\n];\n\nfunction json(codigo, cuerpo) {\n  return Promise.resolve({ ok: codigo >= 200 && codigo < 300, status: codigo, json: () => Promise.resolve(cuerpo) });\n}\n\n/** API simulada: guarda los pedidos para poder inspeccionarlos. */\nfunction simular(rutas = {}) {\n  const pedidos = [];\n  const mock = vi.fn((url, opciones = {}) => {\n    const metodo = (opciones.method || 'GET').toUpperCase();\n    const ruta = String(url).replace(/^https?:\\/\\/[^/]+/, '');\n    pedidos.push({ metodo, ruta, cuerpo: opciones.body ? JSON.parse(opciones.body) : null });\n    const clave = `${metodo} ${ruta}`;\n    const respuesta = rutas[clave] ?? (metodo === 'GET' && ruta === '/api/funciones' ? () => json(200, FUNCIONES) : null);\n    if (!respuesta) return json(404, { error: 'ruta no simulada: ' + clave });\n    return respuesta(opciones);\n  });\n  vi.stubGlobal('fetch', mock);\n  return pedidos;\n}\n\nbeforeEach(() => vi.unstubAllGlobals());\nafterEach(() => vi.unstubAllGlobals());\n\ndescribe('Front Cine Club', () => {\n  it('F1 muestra \"Cargando funciones...\" mientras espera la API', async () => {\n    simular({ 'GET /api/funciones': () => new Promise(() => {}) });\n    render(<App />);\n    expect(screen.getByText(/cargando funciones/i)).toBeInTheDocument();\n  });\n\n  it('F2 lista cada función con su título y los lugares disponibles', async () => {\n    simular();\n    render(<App />);\n    expect(await screen.findByRole('heading', { name: 'Casablanca' })).toBeInTheDocument();\n    expect(screen.getByText('4 disponibles')).toBeInTheDocument();\n    expect(screen.getByRole('heading', { name: 'Metrópolis' })).toBeInTheDocument();\n  });\n\n  it('F3 si la lista falla, muestra una alerta con el problema', async () => {\n    simular({ 'GET /api/funciones': () => json(500, { error: 'boom' }) });\n    render(<App />);\n    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudieron cargar/i);\n  });\n\n  it('F4 una función agotada dice \"Agotada\" y no se puede reservar', async () => {\n    simular();\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Metrópolis' })).closest('article');\n    expect(within(tarjeta).getByText('Agotada')).toBeInTheDocument();\n    expect(within(tarjeta).getByRole('button', { name: /reservar/i })).toBeDisabled();\n  });\n\n  it('F5 sin DNI no llama a la API y pide el DNI', async () => {\n    const pedidos = simular();\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Casablanca' })).closest('article');\n    await userEvent.click(within(tarjeta).getByRole('button', { name: /reservar/i }));\n    expect(await screen.findByRole('alert')).toHaveTextContent(/ingres[aá] tu dni/i);\n    expect(pedidos.some((p) => p.metodo === 'POST')).toBe(false);\n  });\n\n  it('F6 al reservar envía el pedido correcto, confirma y recarga las funciones', async () => {\n    let reservada = false;\n    const pedidos = simular({\n      'GET /api/funciones': () => json(200, FUNCIONES.map((f) => (f.id === 1 && reservada ? { ...f, disponibles: 3 } : f))),\n      'POST /api/reservas': () => { reservada = true; return json(201, { id: 9, clienteDni: '30', funcionId: 1, estado: 'PENDIENTE', gratis: false }); }\n    });\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Casablanca' })).closest('article');\n    await userEvent.type(screen.getByLabelText(/dni/i), '30');\n    await userEvent.click(within(tarjeta).getByRole('button', { name: /reservar/i }));\n    expect(await screen.findByRole('status')).toHaveTextContent(/reserva confirmada/i);\n    const post = pedidos.find((p) => p.metodo === 'POST');\n    expect(post.ruta).toBe('/api/reservas');\n    expect(post.cuerpo).toEqual({ clienteDni: '30', funcionId: 1 });\n    expect(await screen.findByText('3 disponibles')).toBeInTheDocument();\n  });\n\n  it('F7 si la reserva es gratis, lo avisa', async () => {\n    simular({ 'POST /api/reservas': () => json(201, { id: 9, clienteDni: '30', funcionId: 1, estado: 'PAGADA', gratis: true }) });\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Casablanca' })).closest('article');\n    await userEvent.type(screen.getByLabelText(/dni/i), '30');\n    await userEvent.click(within(tarjeta).getByRole('button', { name: /reservar/i }));\n    expect(await screen.findByRole('status')).toHaveTextContent(/gratis/i);\n  });\n\n  it('F8 muestra el mensaje de error que devuelve la API (409, 404...)', async () => {\n    simular({ 'POST /api/reservas': () => json(409, { error: 'La función está agotada' }) });\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Casablanca' })).closest('article');\n    await userEvent.type(screen.getByLabelText(/dni/i), '30');\n    await userEvent.click(within(tarjeta).getByRole('button', { name: /reservar/i }));\n    expect(await screen.findByRole('alert')).toHaveTextContent('La función está agotada');\n  });\n\n  it('F9 evita enviar dos veces la misma reserva mientras espera', async () => {\n    const pedidos = simular({ 'POST /api/reservas': () => new Promise(() => {}) });\n    render(<App />);\n    const tarjeta = (await screen.findByRole('heading', { name: 'Casablanca' })).closest('article');\n    await userEvent.type(screen.getByLabelText(/dni/i), '30');\n    const boton = within(tarjeta).getByRole('button', { name: /reservar/i });\n    await userEvent.click(boton);\n    await userEvent.click(boton);\n    expect(pedidos.filter((p) => p.metodo === 'POST')).toHaveLength(1);\n  });\n\n  it('F10 \"Ver mis reservas\" lista las reservas del DNI', async () => {\n    const pedidos = simular({\n      'GET /api/clientes/30/reservas': () => json(200, [{ id: 1, clienteDni: '30', funcionId: 1, estado: 'PAGADA', gratis: false }])\n    });\n    render(<App />);\n    await screen.findByRole('heading', { name: 'Casablanca' });\n    await userEvent.type(screen.getByLabelText(/dni/i), '30');\n    await userEvent.click(screen.getByRole('button', { name: /ver mis reservas/i }));\n    const lista = await screen.findByRole('list');\n    expect(within(lista).getByText(/PAGADA/)).toBeInTheDocument();\n    expect(pedidos.some((p) => p.ruta === '/api/clientes/30/reservas')).toBe(true);\n  });\n\n  it('F11 si el cliente no existe al ver reservas, muestra el error de la API', async () => {\n    simular({ 'GET /api/clientes/99/reservas': () => json(404, { error: 'No existe el cliente 99' }) });\n    render(<App />);\n    await screen.findByRole('heading', { name: 'Casablanca' });\n    await userEvent.type(screen.getByLabelText(/dni/i), '99');\n    await userEvent.click(screen.getByRole('button', { name: /ver mis reservas/i }));\n    expect(await screen.findByRole('alert')).toHaveTextContent('No existe el cliente 99');\n  });\n});",
        "sinvalidar": true,
        "archivo": "verificar-front.test.jsx"
      },
      {
        "t": "Solución de referencia: llamadas a la API",
        "p": [
          "Intentá resolverlo vos primero. Si te trabás, compará con esta solución de referencia: no es la única posible, pero pasa las 11 pruebas del verificador y funciona contra la API real del proyecto de Java. Todas las llamadas a fetch viven en api.js; si la API responde un error, se lanza un Error con el mensaje del campo \"error\"."
        ],
        "code": "// src/api.js\n// Todas las llamadas al back-end en un solo lugar.\nasync function pedir(ruta, opciones) {\n  const respuesta = await fetch(ruta, opciones);\n  const datos = await respuesta.json().catch(() => null);\n  if (!respuesta.ok) throw new Error((datos && datos.error) || `Error ${respuesta.status}`);\n  return datos;\n}\n\nexport const listarFunciones = () => pedir('/api/funciones');\n\nexport const reservar = (clienteDni, funcionId) =>\n  pedir('/api/reservas', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ clienteDni, funcionId })\n  });\n\nexport const reservasDe = (dni) => pedir(`/api/clientes/${encodeURIComponent(dni)}/reservas`);",
        "sinvalidar": true
      },
      {
        "t": "Solución de referencia: componentes",
        "p": [
          "Los componentes de presentación (Funciones y MisReservas) reciben datos por props y no saben de fetch. Fijate que el botón de cada función se deshabilita si está agotada o si hay un envío en curso, y que cada article lleva su key."
        ],
        "code": "// src/Funciones.jsx\nexport default function Funciones({ funciones, enviando, onReservar }) {\n  return (\n    <section aria-labelledby=\"titulo-funciones\">\n      <h2 id=\"titulo-funciones\">Funciones</h2>\n      {funciones.map((f) => {\n        const agotada = f.disponibles <= 0;\n        return (\n          <article key={f.id}>\n            <h3>{f.titulo}</h3>\n            <p>{agotada ? 'Agotada' : `${f.disponibles} disponibles`}</p>\n            <button type=\"button\" disabled={agotada || enviando} onClick={() => onReservar(f.id)}>\n              Reservar\n            </button>\n          </article>\n        );\n      })}\n    </section>\n  );\n}\n\n// src/MisReservas.jsx\nexport default function MisReservas({ reservas }) {\n  if (!reservas) return null;\n  if (reservas.length === 0) return <p>Todavía no tenés reservas.</p>;\n  return (\n    <ul aria-label=\"Mis reservas\">\n      {reservas.map((r) => (\n        <li key={r.id}>Función {r.funcionId} — {r.estado}{r.gratis ? ' (gratis)' : ''}</li>\n      ))}\n    </ul>\n  );\n}",
        "sinvalidar": true
      },
      {
        "t": "Solución de referencia: App",
        "p": [
          "App guarda el estado compartido (DNI, mensajes, lista) y coordina las llamadas. Tres ideas para copiar: validar antes de llamar a la API, usar try/catch/finally para que enviando vuelva a false siempre y volver a pedir la lista después de reservar, porque los lugares disponibles cambiaron en el servidor."
        ],
        "code": "// src/App.jsx\nimport { useEffect, useState } from 'react';\nimport { listarFunciones, reservar, reservasDe } from './api.js';\nimport Funciones from './Funciones.jsx';\nimport MisReservas from './MisReservas.jsx';\n\nexport default function App() {\n  const [funciones, setFunciones] = useState(null);\n  const [errorLista, setErrorLista] = useState('');\n  const [dni, setDni] = useState('');\n  const [mensaje, setMensaje] = useState('');\n  const [error, setError] = useState('');\n  const [enviando, setEnviando] = useState(false);\n  const [reservas, setReservas] = useState(null);\n\n  const cargar = () =>\n    listarFunciones()\n      .then((datos) => { setFunciones(datos); setErrorLista(''); })\n      .catch(() => setErrorLista('No se pudieron cargar las funciones'));\n\n  useEffect(() => { cargar(); }, []);\n\n  async function onReservar(funcionId) {\n    setMensaje(''); setError('');\n    if (!dni.trim()) { setError('Ingresá tu DNI'); return; }\n    setEnviando(true);\n    try {\n      const r = await reservar(dni.trim(), funcionId);\n      setMensaje(r.gratis ? 'Reserva confirmada. ¡Reserva gratis!' : 'Reserva confirmada');\n      await cargar();\n    } catch (e) {\n      setError(e.message);\n    } finally {\n      setEnviando(false);\n    }\n  }\n\n  async function verReservas() {\n    setMensaje(''); setError('');\n    if (!dni.trim()) { setError('Ingresá tu DNI'); return; }\n    try {\n      setReservas(await reservasDe(dni.trim()));\n    } catch (e) {\n      setReservas(null);\n      setError(e.message);\n    }\n  }\n\n  return (\n    <main>\n      <h1>Cine Club Aurora</h1>\n      <label>\n        Tu DNI\n        <input value={dni} onChange={(e) => setDni(e.target.value)} />\n      </label>\n      <button type=\"button\" onClick={verReservas}>Ver mis reservas</button>\n\n      {mensaje && <p role=\"status\">{mensaje}</p>}\n      {error && <p role=\"alert\">{error}</p>}\n\n      {errorLista && <p role=\"alert\">{errorLista}</p>}\n      {!funciones && !errorLista && <p>Cargando funciones...</p>}\n      {funciones && <Funciones funciones={funciones} enviando={enviando} onReservar={onReservar} />}\n\n      <MisReservas reservas={reservas} />\n    </main>\n  );\n}\n\n// src/main.jsx\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\n\ncreateRoot(document.getElementById('root')).render(<App />);",
        "sinvalidar": true
      },
      {
        "t": "Conectarlo con la API real",
        "p": [
          "Para probarlo con datos reales levantá primero la API (Java o Node), creá una función y un cliente con curl o Postman y después ejecutá npm run dev. Abrí http://localhost:5173, escribí el DNI del cliente y reservá. Cuando la función se agote, el botón se deshabilita solo.",
          "Si usás la API de Node (puerto 3000), cambiá el puerto del proxy y adaptá los nombres: libros en lugar de funciones, socios en lugar de clientes. El verificador de esta lección está pensado para la API del cine club."
        ]
      },
      {
        "t": "Ideas para sumar puntos",
        "p": [
          "Cuando todo esté en OK: un formulario para crear clientes, un botón para pagar o cancelar una reserva desde \"Mis reservas\", fecha y hora con formato legible, estilos responsive o un enrutador con una página por pantalla. Son opcionales: primero lo obligatorio probado."
        ]
      }
    ],
    "errores": [
      "Llamar a fetch dentro de cada componente en vez de centralizarlo en un módulo.",
      "Olvidar r.json(): la respuesta de fetch no son los datos.",
      "useEffect sin lista de dependencias: el efecto corre en cada render y pide los datos sin fin.",
      "onClick={funcion(arg)} en vez de onClick={() => funcion(arg)}: se ejecuta al dibujar la pantalla.",
      "Mostrar un mensaje genérico en vez del campo \"error\" que devuelve la API.",
      "No deshabilitar el botón mientras se envía: el doble clic duplica la reserva.",
      "No volver a pedir la lista después de reservar: los lugares disponibles quedan desactualizados.",
      "Usar export con nombre cuando el verificador importa App por defecto."
    ],
    "probalo": "Creá el proyecto con Vite, copiá el verificador y ejecutá npm test: vas a ver casi todo en rojo. Resolvé un requisito por vez, empezando por F1 y F2, hasta que las 11 pruebas pasen. Después levantá la API del cine club y probá la pantalla a mano.",
    "recordar": "Un front con datos remotos maneja cargando, error y datos; las llamadas viven en un módulo aparte; se muestran los errores de la API; se bloquea el envío doble y se recarga lo que cambió. Se prueba como lo usa una persona: por rol, etiqueta y texto."
  };
})();
