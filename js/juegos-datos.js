// Datos de los juegos nuevos (clasificar, ordenar, memorama, armar, misión) de Métodos de la investigación aplicado a la gastronomía.
// Texto propio, basado en Hernández Sampieri, Fernández y Baptista (2014).

export const JUEGOS_NUEVOS = {

  // ---------------------------------------------------- Sesión 4 · las diez etapas
  'ordena-camino': { motor: 'ordenar', clave: 'ordena-camino',
    intro: 'Toca una pieza y luego otra para cambiarlas de lugar. Cuando creas que está bien, toca <b>Revisar el orden</b>.',
    rondas: [
      { titulo: 'Las etapas uno a cinco del proceso cuantitativo', pasos: ['La idea', 'El planteamiento del problema', 'La revisión de la literatura', 'El alcance', 'La hipótesis'], x: 'Primero la idea; el planteamiento la afina; la literatura la sostiene; el alcance dice hasta dónde llegarás y entonces ya puedes formular la hipótesis.' },
      { titulo: 'Las etapas seis a diez del proceso cuantitativo', pasos: ['El diseño', 'La muestra', 'La recolección de los datos', 'El análisis de los datos', 'El reporte'], x: 'Decides cómo estudiar, a quiénes, recoges los datos, los analizas y comunicas lo que encontraste.' },
      { titulo: 'Un estudio sobre el desperdicio de arroz, de principio a fin', pasos: ['Te preguntas por qué se tira tanto arroz', 'Escribes tus objetivos y tu pregunta', 'Lees estudios sobre merma en restaurantes', 'Decides que tu estudio describirá y relacionará', 'Afirmas que con más clientes se desperdicia menos', 'Eliges medir un mes sin cambiar nada', 'Eliges cinco cocinas y treinta días', 'Registras cada día los kilos que se tiran', 'Sacas promedios y relaciones', 'Presentas el informe a los dueños'], x: 'Son las diez etapas, aplicadas a un mismo caso.' },
    ] },

  // ---------------------------------------------------- Sesión 7 · el planteamiento y los objetivos
  'tema-problema-objetivo': { motor: 'clasificar', clave: 'tema-problema-objetivo', n: 10,
    intro: 'Toca la cubeta correcta o arrastra la tarjeta hasta ella. ¿Es un <b>tema</b>, una <b>pregunta de investigación</b> o un <b>objetivo</b>?',
    cubetas: [['tema', 'Tema', '#8E5BA8', '🏷️', 'Sobre qué se investiga'], ['preg', 'Pregunta', '#2E6FA8', '❓', 'Lo que se quiere responder'], ['obj', 'Objetivo', '#3F7A4F', '🎯', 'A dónde se quiere llegar']],
    items: [
      { e: '🍚', q: 'El desperdicio de arroz en cocinas económicas del centro de Campeche durante febrero de 2027.', c: 'tema', x: 'Dice sobre qué se investiga, pero no plantea qué se quiere saber ni a dónde llegar.' },
      { e: '🍚', q: '¿Cuántos kilos de arroz cocido se desperdician al día en cinco cocinas económicas del centro?', c: 'preg', x: 'Está escrito como pregunta y se responde con datos.' },
      { e: '🍚', q: 'Determinar la cantidad de arroz cocido que se desperdicia al día en cinco cocinas económicas del centro.', c: 'obj', x: 'Empieza con un verbo en infinitivo: determinar.' },
      { e: '☕', q: 'Describir el perfil de los clientes de tres cafeterías del centro de Campeche.', c: 'obj', x: 'El verbo describir en infinitivo indica un objetivo.' },
      { e: '☕', q: '¿Qué edad tienen y con qué frecuencia visitan los clientes de tres cafeterías del centro?', c: 'preg', x: 'Es una pregunta que se puede contestar con datos.' },
      { e: '☕', q: 'Los clientes de las cafeterías del centro de Campeche en enero de 2027.', c: 'tema', x: 'Es el tema delimitado: todavía no dice qué se quiere saber.' },
      { e: '🐟', q: '¿Se relaciona el tiempo de espera con la calificación del servicio en cuatro marisquerías del malecón?', c: 'preg', x: 'Pregunta por una relación entre dos variables.' },
      { e: '🐟', q: 'Identificar la relación entre el tiempo de espera y la satisfacción de los comensales de cuatro marisquerías.', c: 'obj', x: 'Verbo en infinitivo: identificar.' },
      { e: '🐟', q: 'El servicio en las marisquerías del malecón los sábados de febrero de 2027.', c: 'tema', x: 'Es un tema delimitado.' },
      { e: '🥖', q: 'Comparar las ventas de pan dulce entre semana y en fin de semana en una panadería de San Román.', c: 'obj', x: 'Verbo en infinitivo: comparar.' },
      { e: '🥖', q: '¿Qué pan dulce se queda sin vender al cierre en tres panaderías de San Román?', c: 'preg', x: 'Se responde con un registro de lo que sobra.' },
      { e: '🥗', q: 'La preferencia por platillos veganos entre estudiantes de gastronomía del ITES.', c: 'tema', x: 'Es un tema: falta decir qué se quiere saber de esa preferencia.' },
      { e: '🥗', q: 'Conocer la comida vegana.', c: 'obj', x: 'Tiene verbo en infinitivo, así que es un objetivo, aunque muy mal escrito: no se puede medir. Después lo mejoramos.' },
      { e: '🌶️', q: '¿Qué porcentaje de los turistas prefiere platillos poco picantes en los restaurantes del centro?', c: 'preg', x: 'Se responde con un porcentaje.' },
    ] },
  'memorama-planteamiento': { motor: 'memorama', clave: 'memorama-planteamiento', n: 6,
    intro: 'Voltea dos cartas a la vez y encuentra las parejas: cada <b>elemento del planteamiento</b> con lo que significa.',
    pares: [
      { a: 'Objetivos', b: 'A dónde quiere llegar el estudio; se escriben con verbo en infinitivo' },
      { a: 'Preguntas', b: 'Lo que se quiere responder, de forma clara y con datos' },
      { a: 'Justificación', b: 'Por qué conviene hacer el estudio y a quién beneficia' },
      { a: 'Viabilidad', b: 'Si hay tiempo, dinero y acceso para hacerlo' },
      { a: 'Deficiencias', b: 'Lo que todavía no se sabe del problema' },
      { a: 'Objetivo general', b: 'El propósito completo del estudio' },
      { a: 'Objetivos específicos', b: 'Los pasos concretos que llevan al propósito completo' },
      { a: 'Tema delimitado', b: 'Dice qué, con quiénes, dónde y cuándo' },
    ] },

  // ---------------------------------------------------- Sesión 8 · preguntas, justificación y viabilidad
  'arma-objetivo': { motor: 'armar', clave: 'arma-objetivo',
    intro: 'Elige la pieza correcta para cada hueco hasta que el objetivo quede bien escrito.',
    retos: [
      { titulo: 'El objetivo del desperdicio de arroz', partes: [{ h: 'Verbo', ops: [{ t: 'Determinar', ok: true, x: 'Un verbo en infinitivo que se puede medir.' }, { t: 'Conocer todo sobre', ok: false, x: '«Conocer todo» no se puede medir.' }, { t: 'Demostrar que es malo', ok: false, x: 'Un objetivo no adelanta juicios: los datos dirán.' }] }, ' ', { h: 'Qué', ops: [{ t: 'la cantidad de arroz cocido que se desperdicia', ok: true, x: 'Dice exactamente qué se va a medir.' }, { t: 'la comida', ok: false, x: 'Demasiado amplio.' }, { t: 'lo que opino del arroz', ok: false, x: 'Una opinión propia no es objeto de estudio.' }] }, ' en ', { h: 'Dónde y con quiénes', ops: [{ t: 'cinco cocinas económicas del centro de Campeche', ok: true, x: 'Lugar y casos concretos.' }, { t: 'todos los restaurantes de México', ok: false, x: 'No es viable.' }, { t: 'algún lugar', ok: false, x: 'No precisa el dónde.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'durante febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'siempre', ok: false, x: 'No se puede medir «siempre».' }, { t: 'cuando se pueda', ok: false, x: 'Hay que fijar el periodo.' }] }, '.'], x: '«Determinar la cantidad de arroz cocido que se desperdicia en cinco cocinas económicas del centro de Campeche durante febrero de 2027.»' },
      { titulo: 'Un objetivo de satisfacción', partes: [{ h: 'Verbo', ops: [{ t: 'Identificar', ok: true, x: 'Verbo en infinitivo, claro y medible.' }, { t: 'Mejorar', ok: false, x: 'Mejorar es una acción de negocio, no un objetivo de investigación: el estudio no mejora nada por sí solo.' }, { t: 'Hablar de', ok: false, x: 'Demasiado vago.' }] }, ' ', { h: 'Qué', ops: [{ t: 'la relación entre el tiempo de espera y la satisfacción de los comensales', ok: true, x: 'Dos variables que se pueden medir.' }, { t: 'el servicio en general', ok: false, x: 'Demasiado amplio.' }, { t: 'por qué los meseros son lentos', ok: false, x: 'Adelanta una conclusión.' }] }, ' de ', { h: 'Dónde y con quiénes', ops: [{ t: 'cuatro marisquerías del malecón de Campeche', ok: true, x: 'Lugar y casos concretos.' }, { t: 'la península de Yucatán', ok: false, x: 'Demasiado grande para un cuatrimestre.' }, { t: 'mi casa', ok: false, x: 'No corresponde al tema.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'los sábados de febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'el año que viene o el otro', ok: false, x: 'Impreciso.' }, { t: 'sin fecha', ok: false, x: 'Falta el cuándo.' }] }, '.'], x: '«Identificar la relación entre el tiempo de espera y la satisfacción de los comensales de cuatro marisquerías del malecón de Campeche los sábados de febrero de 2027.»' },
      { titulo: 'Un objetivo de preferencias', partes: [{ h: 'Verbo', ops: [{ t: 'Describir', ok: true, x: 'Describir anuncia un estudio descriptivo.' }, { t: 'Explicar para siempre', ok: false, x: 'Promete demasiado.' }, { t: 'Vender', ok: false, x: 'Vender no es investigar.' }] }, ' ', { h: 'Qué', ops: [{ t: 'las preferencias de pan dulce', ok: true, x: 'Variable concreta.' }, { t: 'la panadería mundial', ok: false, x: 'Demasiado amplio.' }, { t: 'el mejor pan del mundo', ok: false, x: 'Juicio de gusto, no medible así.' }] }, ' de ', { h: 'Con quiénes y dónde', ops: [{ t: 'los clientes de una panadería de San Román', ok: true, x: 'Casos y lugar concretos.' }, { t: 'todas las personas', ok: false, x: 'No es viable.' }, { t: 'mis amigos', ok: false, x: 'No representa a nadie más.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'durante dos semanas de febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'algún día', ok: false, x: 'Impreciso.' }, { t: 'hace diez años', ok: false, x: 'No podrías recoger esos datos.' }] }, '.'], x: '«Describir las preferencias de pan dulce de los clientes de una panadería de San Román durante dos semanas de febrero de 2027.»' },
    ] },
  'clasifica-justificacion': { motor: 'clasificar', clave: 'clasifica-justificacion', n: 10,
    intro: 'Cada frase justifica un estudio. ¿A qué <b>criterio de justificación</b> corresponde? Toca o arrastra.',
    cubetas: [['conv', 'Conveniencia', '#8E5BA8', '🧭'], ['soc', 'Relevancia social', '#C0503F', '👥'], ['prac', 'Implicaciones prácticas', '#3F7A4F', '🛠️'], ['teo', 'Valor teórico', '#2E6FA8', '📚'], ['met', 'Utilidad metodológica', '#E07B39', '📏']],
    items: [
      { e: '🛠️', q: 'Permitirá a los dueños ajustar cuánto arroz preparar cada día.', c: 'prac', x: 'Ayuda a resolver un problema real.' },
      { e: '📏', q: 'Dejará un formato sencillo para registrar la merma que otros negocios podrán usar.', c: 'met', x: 'Deja una herramienta de medición.' },
      { e: '📚', q: 'Casi no hay datos publicados sobre el desperdicio en cocinas económicas de la región.', c: 'teo', x: 'Aporta conocimiento donde hay un hueco.' },
      { e: '👥', q: 'Beneficia a negocios familiares pequeños y reduce la basura de la ciudad.', c: 'soc', x: 'Dice a quién beneficia en la sociedad.' },
      { e: '🧭', q: 'Sirve para saber si conviene abrir la cafetería también por la noche.', c: 'conv', x: 'Dice para qué sirve el estudio.' },
      { e: '👥', q: 'Ayudará a que las cocineras tradicionales sean reconocidas por su comunidad.', c: 'soc', x: 'Beneficio para un grupo social.' },
      { e: '📏', q: 'Propone una escala de satisfacción adaptada a marisquerías que no existía.', c: 'met', x: 'Aporta un instrumento.' },
      { e: '🛠️', q: 'Con los resultados, el restaurante podrá reorganizar los turnos de los meseros.', c: 'prac', x: 'Resuelve un problema concreto del negocio.' },
      { e: '📚', q: 'Pondrá a prueba en Campeche una teoría de la calidad del servicio estudiada en otros países.', c: 'teo', x: 'Aporta a la teoría.' },
      { e: '🧭', q: 'El estudio servirá para decidir qué platillos quitar del menú.', c: 'conv', x: 'Responde a para qué sirve.' },
      { e: '👥', q: 'Puede mejorar la alimentación de los niños de un comedor escolar.', c: 'soc', x: 'Trascendencia para la sociedad.' },
      { e: '📚', q: 'Ayudará a entender mejor cómo se transmiten las recetas entre generaciones.', c: 'teo', x: 'Amplía el conocimiento sobre un fenómeno.' },
    ] },

  // ---------------------------------------------------- Sesión 9 · taller del planteamiento
  'mision-protocolo': { motor: 'mision', clave: 'mision-protocolo', vidas: 3,
    historia: '<b>🚨 Misión: el protocolo perdido.</b><br>La chef Marisol quiere un estudio para su cocina económica, pero su protocolo llegó todo revuelto y con errores. Tienes que <b>abrir cinco candados</b> arreglando cada parte del planteamiento antes de que llegue el comité.',
    final: 'El protocolo de la chef Marisol ya está listo para el comité',
    retos: [
      { titulo: 'Candado uno · El tema', q: 'El protocolo dice: «Tema: la comida». ¿Cómo lo arreglas?', ops: ['El arroz que se desperdicia en la cocina de la chef Marisol en febrero de 2027', 'El desperdicio de comida en las cocinas económicas de todo México y del mundo', 'Lo que opinan los clientes de la chef Marisol sobre su comida', 'El arroz en la cocina mexicana desde la época prehispánica'], x: 'Delimitado en qué, dónde y cuándo.', pista: 'Recuerda el embudo: qué, con quiénes, dónde y cuándo.' },
      { titulo: 'Candado dos · El objetivo', q: '¿Cuál objetivo general sirve para ese tema?', ops: ['Determinar cuánto arroz cocido se desperdicia al día en la cocina en febrero de 2027', '¿Cuánto arroz cocido se desperdicia al día en la cocina en febrero de 2027?', 'Lograr que la cocina de la chef Marisol ya no desperdicie nada de arroz en febrero de 2027', 'Conocer todo lo relacionado con el arroz en la cocina de la chef Marisol'], x: 'Tiene verbo en infinitivo y se puede medir. «Lograr que ya no se desperdicie» es una meta del negocio, no un objetivo de investigación.', pista: 'Un objetivo empieza con un verbo en infinitivo, no es una pregunta y se puede medir.' },
      { titulo: 'Candado tres · La pregunta', q: '¿Qué pregunta de investigación corresponde a ese objetivo?', ops: ['¿Cuántos kilos de arroz cocido se tiran al día en la cocina en febrero de 2027?', '¿Es verdad que la chef Marisol cocina demasiado arroz todos los días?', '¿Qué opina la chef Marisol del arroz que prepara cada día en su cocina económica del centro?', 'Medir los kilos de arroz cocido que se tiran al día en febrero de 2027'], x: 'Es una pregunta que se responde con datos. Ojo: «Medir los kilos…» es un objetivo, no una pregunta.', pista: 'Convierte el objetivo en pregunta.' },
      { titulo: 'Candado cuatro · La justificación', q: 'El protocolo dice: «Es un tema muy importante». ¿Qué frase justifica de verdad el estudio?', ops: ['Permitirá a la chef ajustar cuánto arroz prepara y reducir sus costos', 'Es un tema muy importante y actual que todos los cocineros y estudiantes deberían conocer', 'Porque el arroz es uno de los alimentos más ricos de la cocina', 'Porque es el tema que le tocó al equipo y hay que entregarlo'], x: 'Es una implicación práctica concreta.', pista: 'Busca la que diga para qué sirve o a quién beneficia.' },
      { titulo: 'Candado cinco · La viabilidad', q: '¿Cuál plan es viable para un estudiante en un cuatrimestre?', ops: ['Pesar cada día, con permiso de la chef, el arroz que sobra durante un mes', 'Pesar cada día el arroz que sobra en todas las cocinas de México', 'Analizar en un laboratorio la calidad del arroz durante un mes', 'Pesar el arroz que sobra sin pedirle permiso a la chef, para no molestar'], x: 'Hay tiempo, dinero y acceso. Sin permiso de la chef, el estudio no sería viable ni ético.', pista: 'Piensa en tiempo, dinero y acceso.' },
    ] },
  'ordena-planteamiento': { motor: 'ordenar', clave: 'ordena-planteamiento',
    intro: 'Ordena las partes como van en el protocolo. Toca una pieza y luego otra para cambiarlas.',
    rondas: [
      { titulo: 'Del tema al planteamiento completo', pasos: ['Tema delimitado', 'Objetivo general', 'Objetivos específicos', 'Preguntas de investigación', 'Justificación', 'Viabilidad', 'Deficiencias en el conocimiento'], x: 'Primero sabes sobre qué; luego a dónde quieres llegar y qué preguntas responderás; al final por qué vale la pena, si se puede y qué hace falta saber.' },
      { titulo: 'Cómo se construye un objetivo', pasos: ['Un verbo en infinitivo', 'Qué se va a estudiar', 'Con quiénes', 'Dónde', 'Cuándo'], x: 'Ejemplo: determinar · la cantidad de arroz desperdiciado · en cocinas económicas · del centro de Campeche · durante febrero de 2027.' },
    ] },
  'fuente-confiable': {
   "clave": "fuente-confiable",
   "motor": "clasificar",
   "n": 10,
   "intro": "Encontraste algo sobre tu tema. ¿Es una <b>fuente académica</b> para tu marco teórico, <b>solo una pista</b> para buscar la original, o <b>no sirve</b>? Toca o arrastra.",
   "cubetas": [
    [
     "A",
     "Fuente académica",
     "#3F7A4F",
     "🎓",
     "Sirve para el marco teórico"
    ],
    [
     "P",
     "Solo una pista",
     "#E07B39",
     "🧭",
     "Busca la fuente original"
    ],
    [
     "N",
     "No sirve",
     "#C0503F",
     "🚫",
     "Sin autor ni evidencia"
    ]
   ],
   "items": [
    {
     "e": "📰",
     "q": "Un artículo de una revista de turismo y gastronomía encontrado en Redalyc, con método y referencias.",
     "c": "A",
     "x": "Revista académica con revisión de expertos."
    },
    {
     "e": "💬",
     "q": "Un comentario en un grupo de cocineros que dice «nadie come ya pan de cazón».",
     "c": "N",
     "x": "Es una opinión sin datos ni autor identificable."
    },
    {
     "e": "🎓",
     "q": "Una tesis de licenciatura en gastronomía publicada en el repositorio de una universidad.",
     "c": "A",
     "x": "Pasó por un comité y cita sus fuentes."
    },
    {
     "e": "📱",
     "q": "Un video corto de redes sociales sobre «la verdadera historia de la cochinita».",
     "c": "N",
     "x": "No dice de dónde salen los datos."
    },
    {
     "e": "📝",
     "q": "Una nota de periódico que menciona «un estudio de la UNAM» sobre desperdicio, pero no dice cuál.",
     "c": "P",
     "x": "Te da una pista: busca el estudio original y cita ese."
    },
    {
     "e": "📊",
     "q": "Un reporte del INEGI con datos de gasto de los hogares en alimentos.",
     "c": "A",
     "x": "Es una fuente oficial con método publicado."
    },
    {
     "e": "🍳",
     "q": "Un blog de recetas sin autor que explica el origen del mole.",
     "c": "N",
     "x": "Sin autor ni referencias no se puede verificar."
    },
    {
     "e": "📚",
     "q": "Un capítulo de un libro académico sobre cocina mexicana, con autor, editorial y año.",
     "c": "A",
     "x": "Libro académico identificable y citable."
    },
    {
     "e": "🌐",
     "q": "Una página de Wikipedia sobre la gastronomía de Campeche, con referencias al final.",
     "c": "P",
     "x": "No se cita Wikipedia, pero sus referencias te llevan a fuentes que sí."
    },
    {
     "e": "🏨",
     "q": "La página de un restaurante que cuenta «cómo nació» su platillo estrella.",
     "c": "N",
     "x": "Es publicidad, no evidencia."
    },
    {
     "e": "📄",
     "q": "Un artículo de SciELO sobre hábitos de consumo de comida rápida en estudiantes.",
     "c": "A",
     "x": "Base académica con revistas revisadas."
    },
    {
     "e": "🎙️",
     "q": "Un pódcast en el que un chef famoso comenta un estudio y da el nombre de los autores.",
     "c": "P",
     "x": "Con el nombre de los autores puedes buscar el estudio original."
    }
   ]
  },
  'memorama-fuentes': {
   "clave": "memorama-fuentes",
   "motor": "memorama",
   "n": 6,
   "intro": "Voltea dos cartas a la vez y encuentra las parejas: cada <b>fuente</b> con lo que es.",
   "pares": [
    {
     "a": "Fuente primaria",
     "b": "Un estudio con resultados originales de sus autores"
    },
    {
     "a": "Fuente secundaria",
     "b": "Una reseña o un libro que resume otros estudios"
    },
    {
     "a": "Fuente terciaria",
     "b": "Un buscador o catálogo que te lleva a otras fuentes"
    },
    {
     "a": "Redalyc",
     "b": "Base de revistas académicas de América Latina, gratuita"
    },
    {
     "a": "Google Académico",
     "b": "Buscador de artículos, tesis y libros académicos"
    },
    {
     "a": "Repositorio",
     "b": "Donde una universidad publica las tesis de sus alumnos"
    },
    {
     "a": "Palabras clave",
     "b": "Los términos que escribes en la base para encontrar fuentes"
    },
    {
     "a": "Plagio",
     "b": "Usar las palabras o ideas de otro sin citarlo"
    }
   ]
  },
  'cita-apa': {
   "clave": "cita-apa",
   "motor": "clasificar",
   "n": 10,
   "intro": "Revisa cada cita o referencia: ¿está <b>bien en APA</b>, le <b>falta un dato</b> o tiene la <b>forma equivocada</b>? Toca o arrastra.",
   "cubetas": [
    [
     "ok",
     "Bien en APA",
     "#3F7A4F",
     "✅",
     "Así se queda"
    ],
    [
     "falta",
     "Le falta un dato",
     "#E07B39",
     "🧩",
     "Autor, año o página"
    ],
    [
     "forma",
     "Forma equivocada",
     "#C0503F",
     "❌",
     "Así no se cita en APA"
    ]
   ],
   "items": [
    {
     "e": "✍️",
     "q": "(Ramírez, 2022)",
     "c": "ok",
     "x": "Apellido y año entre paréntesis: cita parentética correcta."
    },
    {
     "e": "✍️",
     "q": "Ramírez (2022) encontró que una quinta parte del pan no se vende.",
     "c": "ok",
     "x": "Cita narrativa: el apellido en la oración y el año entre paréntesis."
    },
    {
     "e": "✍️",
     "q": "(Ramírez)",
     "c": "falta",
     "x": "Le falta el año de publicación."
    },
    {
     "e": "✍️",
     "q": "«El pan dulce es el que más se desperdicia» (Ramírez, 2022).",
     "c": "falta",
     "x": "Es una cita textual: le falta el número de página."
    },
    {
     "e": "✍️",
     "q": "(Luis Ramírez Pérez, Campeche)",
     "c": "forma",
     "x": "APA usa solo el apellido y el año, no el nombre completo ni la ciudad."
    },
    {
     "e": "✍️",
     "q": "(www.redalyc.org)",
     "c": "forma",
     "x": "Una liga no es una cita: va el autor y el año."
    },
    {
     "e": "✍️",
     "q": "(Cruz y Pech, 2021)",
     "c": "ok",
     "x": "Dos autores: se escriben los dos apellidos con «y»."
    },
    {
     "e": "✍️",
     "q": "(Uc et al., 2023)",
     "c": "ok",
     "x": "Tres autores o más: el primer apellido y «et al.»."
    },
    {
     "e": "✍️",
     "q": "(2021)",
     "c": "falta",
     "x": "Le falta el apellido del autor."
    },
    {
     "e": "✍️",
     "q": "(Revista de Alimentos y Sociedad, 2022)",
     "c": "forma",
     "x": "Se cita al autor, no a la revista."
    },
    {
     "e": "📄",
     "q": "Cruz, M. y Pech, A. (2021). La merma en restaurantes familiares. Estudios Gastronómicos, 4(1), 12-28.",
     "c": "ok",
     "x": "Referencia completa: autores, año, título, revista, volumen, número y páginas."
    },
    {
     "e": "📄",
     "q": "La merma en restaurantes familiares. Estudios Gastronómicos.",
     "c": "falta",
     "x": "Le faltan los autores, el año, el volumen y las páginas."
    }
   ]
  },
  'ordena-indice': {
   "clave": "ordena-indice",
   "motor": "ordenar",
   "intro": "Ordena los apartados del marco teórico del <b>más general</b> al <b>más particular</b>. Toca una pieza y luego otra para cambiarlas.",
   "rondas": [
    {
     "titulo": "El desperdicio de pan en panaderías de San Román",
     "pasos": [
      "El desperdicio de alimentos en el mundo",
      "El desperdicio de alimentos en México",
      "La merma en las panaderías",
      "El pan que no se vende en panaderías de barrio",
      "Las panaderías de San Román"
     ],
     "x": "Del problema mundial al caso concreto de tu estudio."
    },
    {
     "titulo": "La satisfacción de los comensales de las marisquerías del malecón",
     "pasos": [
      "La calidad en el servicio de alimentos",
      "La satisfacción del cliente en restaurantes",
      "La satisfacción en marisquerías",
      "El tiempo de espera y la satisfacción",
      "Las marisquerías del malecón de Campeche"
     ],
     "x": "Del concepto general al fenómeno y al lugar de tu estudio."
    },
    {
     "titulo": "Cómo se redacta el marco teórico",
     "pasos": [
      "Buscar y leer las fuentes",
      "Hacer las fichas de lectura",
      "Armar el índice de temas",
      "Acomodar las fichas en cada apartado",
      "Redactar cada apartado con tus palabras y citas"
     ],
     "x": "El método de índices: primero se ordena, después se redacta."
    }
   ]
  },
  'que-alcance': {
   "clave": "que-alcance",
   "motor": "clasificar",
   "n": 10,
   "intro": "¿Qué <b>alcance</b> tiene cada objetivo o pregunta? Fíjate en el verbo y en si busca describir, relacionar o encontrar causas.",
   "cubetas": [
    [
     "exp",
     "Exploratorio",
     "#8E5BA8",
     "🧭",
     "Tema poco estudiado"
    ],
    [
     "des",
     "Descriptivo",
     "#2E6FA8",
     "📋",
     "Cómo es, cuánto"
    ],
    [
     "cor",
     "Correlacional",
     "#3F7A4F",
     "🔗",
     "Si dos cosas van juntas"
    ],
    [
     "expl",
     "Explicativo",
     "#C0503F",
     "⚙️",
     "Por qué pasa"
    ]
   ],
   "items": [
    {
     "e": "🚚",
     "q": "Explorar qué comida venden los food trucks de Campeche, un tema que nadie ha estudiado.",
     "c": "exp",
     "x": "Tema nuevo: primero se explora."
    },
    {
     "e": "☕",
     "q": "Describir el perfil de los clientes de un café de especialidad: edad, frecuencia y gasto.",
     "c": "des",
     "x": "Especifica características."
    },
    {
     "e": "🐟",
     "q": "¿Se relaciona el tiempo de espera con la calificación del servicio en las marisquerías?",
     "c": "cor",
     "x": "Pregunta si dos variables van juntas."
    },
    {
     "e": "🍞",
     "q": "Determinar qué causa que el pan se endurezca antes en una panadería que en otra.",
     "c": "expl",
     "x": "Busca la causa."
    },
    {
     "e": "🍚",
     "q": "¿Cuántos kilos de arroz se desperdician al día en cinco cocinas económicas?",
     "c": "des",
     "x": "Mide cuánto: descriptivo."
    },
    {
     "e": "🌮",
     "q": "Relacionar el precio de los tacos con la cantidad de clientes en tres taquerías.",
     "c": "cor",
     "x": "El verbo relacionar anuncia lo correlacional."
    },
    {
     "e": "🧪",
     "q": "Demostrar con un experimento que la temperatura del horno cambia la textura del pan.",
     "c": "expl",
     "x": "Prueba una causa con un experimento."
    },
    {
     "e": "🍫",
     "q": "Conocer cómo se usa hoy el cacao en las cocinas de los pueblos del Camino Real, del que casi no hay estudios.",
     "c": "exp",
     "x": "Tema poco estudiado."
    },
    {
     "e": "🏨",
     "q": "¿Qué porcentaje de los huéspedes desayuna en el hotel?",
     "c": "des",
     "x": "Un porcentaje describe."
    },
    {
     "e": "🎵",
     "q": "¿Los clientes que escuchan música lenta se quedan más tiempo en la mesa?",
     "c": "cor",
     "x": "Pregunta si dos cosas van juntas; para probar la causa haría falta un experimento."
    },
    {
     "e": "🍰",
     "q": "Explicar por qué los clientes dejan de pedir postre cuando sube el precio, con una prueba controlada de precios.",
     "c": "expl",
     "x": "Busca la causa con control."
    },
    {
     "e": "🥗",
     "q": "Indagar qué opinan los jóvenes de los restaurantes veganos en Campeche, donde casi no hay.",
     "c": "exp",
     "x": "Fenómeno nuevo en la región."
    }
   ]
  },
  'memorama-alcances': {
   "clave": "memorama-alcances",
   "motor": "memorama",
   "n": 6,
   "intro": "Voltea dos cartas a la vez y encuentra las parejas: cada <b>alcance</b> con lo que busca.",
   "pares": [
    {
     "a": "Exploratorio",
     "b": "Examina un tema poco estudiado o novedoso"
    },
    {
     "a": "Descriptivo",
     "b": "Especifica características y las mide"
    },
    {
     "a": "Correlacional",
     "b": "Conoce la relación entre dos o más variables"
    },
    {
     "a": "Explicativo",
     "b": "Busca las causas de un fenómeno"
    },
    {
     "a": "Describir",
     "b": "Verbo propio del alcance descriptivo"
    },
    {
     "a": "Relacionar",
     "b": "Verbo propio del alcance correlacional"
    },
    {
     "a": "Correlación",
     "b": "Dos variables cambian juntas, sin probar causa"
    },
    {
     "a": "Experimento",
     "b": "Controla condiciones para probar qué causa qué"
    }
   ]
  },
  'correlacion-causa': {
   "clave": "correlacion-causa",
   "motor": "clasificar",
   "n": 10,
   "intro": "Lee cada conclusión. ¿Muestra <b>solo una relación</b>, <b>prueba una causa</b> o <b>no se puede concluir</b> eso con esos datos?",
   "cubetas": [
    [
     "rel",
     "Solo una relación",
     "#3F7A4F",
     "🔗",
     "Van juntas, sin probar causa"
    ],
    [
     "causa",
     "Prueba una causa",
     "#2E6FA8",
     "⚙️",
     "Hubo control o experimento"
    ],
    [
     "no",
     "No se puede concluir",
     "#C0503F",
     "🚫",
     "Los datos no alcanzan"
    ]
   ],
   "items": [
    {
     "e": "🍦",
     "q": "En los días más calurosos se vendió más helado: «hay relación entre calor y ventas».",
     "c": "rel",
     "x": "Se observó que van juntas."
    },
    {
     "e": "🍦",
     "q": "En los días más calurosos se vendió más helado: «el calor causa las ventas».",
     "c": "no",
     "x": "Con solo observar, no se prueba la causa: puede haber otras variables, como los turistas."
    },
    {
     "e": "🧪",
     "q": "Dos grupos al azar probaron el mismo pan horneado a dos temperaturas; el de mayor temperatura salió más duro.",
     "c": "causa",
     "x": "Hubo manipulación y grupos al azar: es un experimento."
    },
    {
     "e": "🐟",
     "q": "Los clientes que esperaron más calificaron peor el servicio en la encuesta.",
     "c": "rel",
     "x": "Es una correlación medida en una encuesta."
    },
    {
     "e": "🐟",
     "q": "Una encuesta a diez clientes «demuestra» que todos los campechanos prefieren el pescado frito.",
     "c": "no",
     "x": "Diez clientes no representan a toda la ciudad."
    },
    {
     "e": "🎵",
     "q": "El restaurante cambió la música a propósito, un día sí y otro no, y midió cuánto tardaban los clientes en comer.",
     "c": "causa",
     "x": "Manipuló una variable y comparó."
    },
    {
     "e": "💰",
     "q": "Las mesas con más personas dejaron más propina.",
     "c": "rel",
     "x": "Dos variables que van juntas."
    },
    {
     "e": "💬",
     "q": "Tres cocineras dijeron que el comal de barro sabe mejor: «el barro mejora el sabor».",
     "c": "no",
     "x": "Son opiniones de pocas personas, sin comparación controlada."
    },
    {
     "e": "🍰",
     "q": "A la mitad de las mesas, elegidas al azar, se les ofreció postre con foto; pidieron más postre que las demás.",
     "c": "causa",
     "x": "Grupos al azar y una sola diferencia: experimento."
    },
    {
     "e": "☕",
     "q": "Los estudiantes que toman más café dijeron dormir menos.",
     "c": "rel",
     "x": "Van juntas, pero no sabemos qué causa qué."
    },
    {
     "e": "📱",
     "q": "Un comentario en internet dice que las apps de entrega «arruinaron» las fondas.",
     "c": "no",
     "x": "Es una opinión sin datos."
    },
    {
     "e": "🥗",
     "q": "Los comensales que conocían la historia del platillo le dieron mejor calificación.",
     "c": "rel",
     "x": "Es una relación; para probar la causa habría que contar la historia a un grupo al azar."
    }
   ]
  },
  'hecho-impresion': {
   "clave": "hecho-impresion",
   "motor": "clasificar",
   "n": 10,
   "intro": "Estas líneas salieron de unas <b>notas de campo</b> en una cocina de mercado. ¿Es un <b>hecho</b> que se observó o una <b>impresión</b> del investigador?",
   "cubetas": [
    [
     "h",
     "Hecho observado",
     "#2E6FA8",
     "👁️",
     "Lo que se vio o se escuchó"
    ],
    [
     "i",
     "Impresión mía",
     "#E07B39",
     "💭",
     "Lo que yo interpreto"
    ]
   ],
   "items": [
    {
     "e": "👁️",
     "q": "La cocinera mayor probó el caldo tres veces antes de servirlo.",
     "c": "h",
     "x": "Es una acción que se vio."
    },
    {
     "e": "💭",
     "q": "La cocinera mayor parecía desconfiar de las jóvenes.",
     "c": "i",
     "x": "«Parecía» es tu interpretación."
    },
    {
     "e": "👁️",
     "q": "Dijo: «Así me enseñó mi mamá, sin medir nada».",
     "c": "h",
     "x": "Son sus palabras textuales."
    },
    {
     "e": "💭",
     "q": "Creo que le molesta que le pregunten por la receta.",
     "c": "i",
     "x": "Es lo que tú crees."
    },
    {
     "e": "👁️",
     "q": "A las once llegaron seis clientes y tres pidieron relleno negro.",
     "c": "h",
     "x": "Es un registro de lo que pasó."
    },
    {
     "e": "💭",
     "q": "El ambiente era triste porque había pocos clientes.",
     "c": "i",
     "x": "«Triste» es una interpretación."
    },
    {
     "e": "👁️",
     "q": "La joven escribió la receta en una libreta mientras la mayor cocinaba.",
     "c": "h",
     "x": "Acción observada."
    },
    {
     "e": "💭",
     "q": "Seguramente la joven quiere abrir su propio negocio.",
     "c": "i",
     "x": "Es una suposición."
    },
    {
     "e": "👁️",
     "q": "Usaron leña en el fogón grande y gas en la estufa pequeña.",
     "c": "h",
     "x": "Se puede verificar."
    },
    {
     "e": "💭",
     "q": "La comida de leña les parece más auténtica.",
     "c": "i",
     "x": "Si ellas no lo dijeron, es tu impresión."
    },
    {
     "e": "👁️",
     "q": "La cocinera mayor dijo que lleva treinta años en el mercado.",
     "c": "h",
     "x": "Es lo que dijo."
    },
    {
     "e": "💭",
     "q": "Es la cocinera más respetada del mercado.",
     "c": "i",
     "x": "Habría que observarlo o preguntarlo, no suponerlo."
    }
   ]
  },
  'partes-propuesta': {
   "clave": "partes-propuesta",
   "motor": "clasificar",
   "n": 8,
   "intro": "Cada frase salió de una propuesta de investigación. ¿En qué <b>parte</b> va? Toca o arrastra.",
   "cubetas": [
    [
     "plan",
     "Planteamiento",
     "#8E5BA8",
     "🎯"
    ],
    [
     "marco",
     "Marco teórico",
     "#2E6FA8",
     "📚"
    ],
    [
     "metodo",
     "Método",
     "#3F7A4F",
     "🧪"
    ],
    [
     "crono",
     "Cronograma",
     "#E07B39",
     "🗓️"
    ],
    [
     "presu",
     "Presupuesto",
     "#C0503F",
     "💰"
    ]
   ],
   "items": [
    {
     "e": "🎯",
     "q": "Determinar el gasto promedio de los clientes de tres cafeterías del centro en febrero de 2027.",
     "c": "plan",
     "x": "Es el objetivo: va en el planteamiento."
    },
    {
     "e": "📚",
     "q": "Ramírez (2022) encontró que una quinta parte del pan dulce no se vende al cierre.",
     "c": "marco",
     "x": "Un antecedente citado va en el marco teórico."
    },
    {
     "e": "🧪",
     "q": "Se aplicará un cuestionario de quince reactivos a ciento cincuenta clientes elegidos al azar.",
     "c": "metodo",
     "x": "Muestra e instrumento son parte del método."
    },
    {
     "e": "🗓️",
     "q": "Semana nueve: prueba piloto. Semanas diez y once: aplicación del cuestionario.",
     "c": "crono",
     "x": "Qué se hace y cuándo."
    },
    {
     "e": "💰",
     "q": "Impresión de ciento cincuenta cuestionarios: trescientos pesos.",
     "c": "presu",
     "x": "Cuánto cuesta."
    },
    {
     "e": "🎯",
     "q": "El estudio permitirá a los dueños ajustar cuánto preparar cada día.",
     "c": "plan",
     "x": "Es la justificación, parte del planteamiento."
    },
    {
     "e": "🧪",
     "q": "El diseño será no experimental y transversal.",
     "c": "metodo",
     "x": "El diseño va en el método."
    },
    {
     "e": "📚",
     "q": "La merma se define como la pérdida de alimentos durante su preparación y venta (Cruz y Pech, 2021).",
     "c": "marco",
     "x": "Una definición citada va en el marco teórico."
    },
    {
     "e": "💰",
     "q": "Pasajes para visitar las tres cocinas durante un mes: cuatrocientos pesos.",
     "c": "presu",
     "x": "Un costo del estudio."
    },
    {
     "e": "🗓️",
     "q": "Semana catorce: análisis de los datos y redacción del reporte.",
     "c": "crono",
     "x": "Actividad con su fecha."
    },
    {
     "e": "🎯",
     "q": "¿Cuánto gasta en promedio cada cliente en tres cafeterías del centro?",
     "c": "plan",
     "x": "La pregunta de investigación va en el planteamiento."
    },
    {
     "e": "🧪",
     "q": "La población son todos los clientes de las tres cafeterías durante febrero de 2027.",
     "c": "metodo",
     "x": "Población y muestra van en el método."
    }
   ]
  },
  'que-variable': {
   "clave": "que-variable",
   "motor": "clasificar",
   "n": 8,
   "intro": "Lee la hipótesis y fíjate en lo que está <b>entre comillas</b>. ¿Es la variable <b>independiente</b> (la que influye), la <b>dependiente</b> (la que recibe el efecto) o <b>no es una variable</b>?",
   "cubetas": [
    [
     "ind",
     "Independiente",
     "#2E6FA8",
     "➡️",
     "La que influye"
    ],
    [
     "dep",
     "Dependiente",
     "#3F7A4F",
     "🎯",
     "La que recibe el efecto"
    ],
    [
     "no",
     "No es variable",
     "#C0503F",
     "🚫",
     "No cambia o no se mide"
    ]
   ],
   "items": [
    {
     "e": "🍞",
     "q": "La «temperatura del horno» afecta la textura del pan.",
     "c": "ind",
     "x": "Es la que se supone que influye."
    },
    {
     "e": "🍞",
     "q": "La temperatura del horno afecta la «textura del pan».",
     "c": "dep",
     "x": "Es la que recibe el efecto."
    },
    {
     "e": "⏱️",
     "q": "A mayor «tiempo de espera», menor satisfacción del cliente.",
     "c": "ind",
     "x": "Influye en la satisfacción."
    },
    {
     "e": "⏱️",
     "q": "A mayor tiempo de espera, menor «satisfacción del cliente».",
     "c": "dep",
     "x": "Recibe el efecto de la espera."
    },
    {
     "e": "🏙️",
     "q": "En «la ciudad de Campeche», la espera baja la satisfacción.",
     "c": "no",
     "x": "Es el lugar del estudio: no cambia entre los casos."
    },
    {
     "e": "🎵",
     "q": "La «música lenta» hace que los clientes se queden más tiempo.",
     "c": "ind",
     "x": "Es lo que se manipula."
    },
    {
     "e": "🎵",
     "q": "La música lenta hace que los clientes se queden «más tiempo en la mesa».",
     "c": "dep",
     "x": "Es el efecto que se mide."
    },
    {
     "e": "📷",
     "q": "Un «menú con fotografías» aumenta la venta de postres.",
     "c": "ind",
     "x": "Es lo que se cambia."
    },
    {
     "e": "📷",
     "q": "Un menú con fotografías aumenta «la venta de postres».",
     "c": "dep",
     "x": "Es lo que se mide."
    },
    {
     "e": "📅",
     "q": "Durante «febrero de 2027», el precio se relaciona con los pedidos.",
     "c": "no",
     "x": "Es el periodo del estudio, no una variable."
    },
    {
     "e": "💰",
     "q": "El «precio del platillo» se relaciona con el número de pedidos.",
     "c": "ind",
     "x": "Se propone que influye en los pedidos."
    },
    {
     "e": "🍹",
     "q": "La edad del cliente influye en «la bebida que elige».",
     "c": "dep",
     "x": "Es lo que depende de la edad."
    }
   ]
  },
  'memorama-hipotesis': {
   "clave": "memorama-hipotesis",
   "motor": "memorama",
   "n": 6,
   "intro": "Voltea dos cartas a la vez y encuentra las parejas: cada <b>concepto</b> de la etapa cinco con lo que significa.",
   "pares": [
    {
     "a": "Hipótesis",
     "b": "Explicación tentativa que se pone a prueba con datos"
    },
    {
     "a": "Hipótesis nula",
     "b": "Niega la relación que se propone"
    },
    {
     "a": "Variable",
     "b": "Propiedad que cambia y se puede medir"
    },
    {
     "a": "Variable independiente",
     "b": "La que se supone que influye"
    },
    {
     "a": "Variable dependiente",
     "b": "La que recibe el efecto"
    },
    {
     "a": "Definición conceptual",
     "b": "Qué significa la variable"
    },
    {
     "a": "Definición operacional",
     "b": "Cómo se va a medir la variable"
    },
    {
     "a": "Indicador",
     "b": "Lo observable que permite medir"
    }
   ]
  },
  'tipo-hipotesis': {
   "clave": "tipo-hipotesis",
   "motor": "clasificar",
   "n": 8,
   "intro": "¿Qué tipo de <b>hipótesis</b> es cada una? Toca o arrastra.",
   "cubetas": [
    [
     "des",
     "Descriptiva",
     "#2E6FA8",
     "📋",
     "Pronostica un valor"
    ],
    [
     "cor",
     "Correlacional",
     "#3F7A4F",
     "🔗",
     "Dos variables juntas"
    ],
    [
     "cau",
     "Causal",
     "#8E5BA8",
     "⚙️",
     "Una provoca la otra"
    ],
    [
     "nul",
     "Nula",
     "#C0503F",
     "∅",
     "Niega la relación"
    ]
   ],
   "items": [
    {
     "e": "☕",
     "q": "El gasto promedio por cliente en las cafeterías del centro será mayor a cien pesos.",
     "c": "des",
     "x": "Pronostica el valor de una variable."
    },
    {
     "e": "⏱️",
     "q": "A mayor tiempo de espera, menor satisfacción.",
     "c": "cor",
     "x": "Dos variables que van juntas."
    },
    {
     "e": "🍞",
     "q": "Hornear a mayor temperatura provoca que el pan se endurezca antes.",
     "c": "cau",
     "x": "Afirma que una provoca la otra."
    },
    {
     "e": "⏱️",
     "q": "No hay relación entre el tiempo de espera y la satisfacción.",
     "c": "nul",
     "x": "Niega la relación."
    },
    {
     "e": "🏨",
     "q": "Más del sesenta por ciento de los huéspedes desayunará en el hotel.",
     "c": "des",
     "x": "Pronostica un porcentaje."
    },
    {
     "e": "💰",
     "q": "Las mesas con más personas dejan más propina.",
     "c": "cor",
     "x": "Relación entre dos variables."
    },
    {
     "e": "📷",
     "q": "Poner fotografías en el menú aumenta la venta de postres.",
     "c": "cau",
     "x": "Propone un efecto de una variable sobre otra."
    },
    {
     "e": "🍹",
     "q": "No hay diferencia entre jóvenes y adultos en la bebida que eligen.",
     "c": "nul",
     "x": "Niega la diferencia."
    },
    {
     "e": "🍦",
     "q": "Entre más calor hace, más helado se vende.",
     "c": "cor",
     "x": "Van juntas, sin decir que una cause la otra."
    },
    {
     "e": "🎵",
     "q": "La música lenta hace que los clientes se queden más tiempo en la mesa.",
     "c": "cau",
     "x": "Afirma un efecto."
    }
   ]
  },
  'que-diseno': {
   "clave": "que-diseno",
   "motor": "clasificar",
   "n": 8,
   "intro": "Lee cómo se hizo cada estudio. ¿Qué <b>diseño</b> tiene? Fíjate en si se cambió algo a propósito, si hubo azar y cuántas veces se midió.",
   "cubetas": [
    [
     "exp",
     "Experimental",
     "#8E5BA8",
     "🧪",
     "Manipula y usa azar"
    ],
    [
     "cuasi",
     "Cuasiexperimental",
     "#E07B39",
     "⚗️",
     "Manipula, sin azar"
    ],
    [
     "trans",
     "No experimental transversal",
     "#2E6FA8",
     "📸",
     "Observa una vez"
    ],
    [
     "long",
     "No experimental longitudinal",
     "#3F7A4F",
     "🎞️",
     "Observa varias veces"
    ]
   ],
   "items": [
    {
     "e": "🍞",
     "q": "Se sortean cuarenta clientes en dos grupos: uno prueba pan con receta nueva y el otro con la de siempre.",
     "c": "exp",
     "x": "Hay manipulación y grupos al azar."
    },
    {
     "e": "☕",
     "q": "Se aplica una encuesta de satisfacción una sola vez, en la última semana de febrero.",
     "c": "trans",
     "x": "No se cambia nada y se mide una vez."
    },
    {
     "e": "📉",
     "q": "Cada mes, durante un año, se registra cuánto pan se desperdicia.",
     "c": "long",
     "x": "Se observa varias veces sin intervenir."
    },
    {
     "e": "🏪",
     "q": "Una sucursal cambia su menú y la otra no; se comparan las ventas.",
     "c": "cuasi",
     "x": "Hay cambio, pero las sucursales ya existían."
    },
    {
     "e": "🎵",
     "q": "Se asigna al azar qué días habrá música lenta y se mide cuánto tardan en comer.",
     "c": "exp",
     "x": "Manipulación con azar."
    },
    {
     "e": "🐟",
     "q": "Se mide una vez el tiempo de espera y la calificación en cuatro marisquerías.",
     "c": "trans",
     "x": "Observación en un solo momento."
    },
    {
     "e": "🎓",
     "q": "Dos grupos de la escuela: uno prueba una técnica nueva de emplatado y el otro no.",
     "c": "cuasi",
     "x": "Grupos que ya estaban formados."
    },
    {
     "e": "🏨",
     "q": "Se encuesta a los huéspedes de un hotel en enero, abril, julio y octubre.",
     "c": "long",
     "x": "Varias mediciones en el tiempo."
    },
    {
     "e": "🌶️",
     "q": "Cien clientes, sorteados en dos grupos, prueban una salsa con y sin chile habanero.",
     "c": "exp",
     "x": "Manipulación y azar."
    },
    {
     "e": "💰",
     "q": "Se revisan los tickets de un mes para ver si el precio se relaciona con los pedidos.",
     "c": "trans",
     "x": "Se observa lo que ya pasó, sin intervenir."
    }
   ]
  },
  'ordena-experimento': {
   "clave": "ordena-experimento",
   "motor": "ordenar",
   "intro": "Ordena los pasos. Toca una pieza y luego otra para cambiarlas de lugar.",
   "rondas": [
    {
     "titulo": "Un experimento con el pan",
     "pasos": [
      "Plantear la hipótesis: la temperatura cambia la textura",
      "Sortear a los catadores en dos grupos",
      "Hornear el pan a dos temperaturas distintas",
      "Medir la textura que perciben ambos grupos",
      "Comparar los resultados de los dos grupos"
     ],
     "x": "Hipótesis, grupos al azar, manipulación, medición y comparación."
    },
    {
     "titulo": "Un estudio no experimental transversal",
     "pasos": [
      "Definir la población: clientes de tres cafeterías",
      "Elegir la muestra",
      "Aplicar el cuestionario una sola vez",
      "Capturar los datos",
      "Describir y relacionar las variables"
     ],
     "x": "No se cambia nada: se mide lo que pasa, una vez."
    }
   ]
  },
  'diseno-cualitativo': {
   "clave": "diseno-cualitativo",
   "motor": "clasificar",
   "n": 8,
   "intro": "¿Qué <b>diseño cualitativo</b> tiene cada estudio? Toca o arrastra.",
   "cubetas": [
    [
     "etno",
     "Etnográfico",
     "#8E5BA8",
     "🏘️",
     "La cultura de un grupo"
    ],
    [
     "narr",
     "Narrativo",
     "#2E6FA8",
     "📖",
     "Historias de vida"
    ],
    [
     "feno",
     "Fenomenológico",
     "#3F7A4F",
     "💭",
     "Una experiencia compartida"
    ],
    [
     "teo",
     "Teoría fundamentada",
     "#E07B39",
     "🧱",
     "Construye una teoría"
    ],
    [
     "ia",
     "Investigación-acción",
     "#C0503F",
     "🛠️",
     "Estudia para cambiar"
    ]
   ],
   "items": [
    {
     "e": "🏘️",
     "q": "Convivir semanas con las cocineras de un mercado para entender sus costumbres.",
     "c": "etno",
     "x": "La cultura de un grupo."
    },
    {
     "e": "📖",
     "q": "Reconstruir la historia de vida de un panadero con cuarenta años en el oficio.",
     "c": "narr",
     "x": "Una historia de vida."
    },
    {
     "e": "💭",
     "q": "Comprender qué significó para varios cocineros perder su restaurante en la pandemia.",
     "c": "feno",
     "x": "Una experiencia que varios vivieron."
    },
    {
     "e": "🧱",
     "q": "Entrevistar a dueños de fondas para construir una explicación de por qué algunas sobreviven.",
     "c": "teo",
     "x": "La teoría surge de los datos."
    },
    {
     "e": "🛠️",
     "q": "Con las cocineras de una fonda, estudiar por qué se tira comida y probar juntas soluciones.",
     "c": "ia",
     "x": "Se investiga para cambiar."
    },
    {
     "e": "📖",
     "q": "Contar cómo una familia campechana ha preparado el pan de muerto por tres generaciones.",
     "c": "narr",
     "x": "Una historia a lo largo del tiempo."
    },
    {
     "e": "🏘️",
     "q": "Describir la vida diaria de los pescadores de Champotón y su forma de vender.",
     "c": "etno",
     "x": "Costumbres de un grupo."
    },
    {
     "e": "💭",
     "q": "Comprender qué significa para los meseros atender a turistas extranjeros.",
     "c": "feno",
     "x": "La esencia de una experiencia."
    },
    {
     "e": "🛠️",
     "q": "Con el personal de un comedor escolar, mejorar el menú y evaluar los cambios.",
     "c": "ia",
     "x": "Investigar y transformar con los participantes."
    },
    {
     "e": "🧱",
     "q": "A partir de entrevistas, proponer un modelo de cómo eligen los turistas dónde comer.",
     "c": "teo",
     "x": "Se construye un modelo desde los datos."
    }
   ]
  },
  'memorama-mixtos': {
   "clave": "memorama-mixtos",
   "motor": "memorama",
   "n": 6,
   "intro": "Voltea dos cartas a la vez y encuentra las parejas: cada <b>diseño</b> con lo que hace.",
   "pares": [
    {
     "a": "Etnográfico",
     "b": "Estudia la cultura y las costumbres de un grupo"
    },
    {
     "a": "Narrativo",
     "b": "Reconstruye historias de vida"
    },
    {
     "a": "Fenomenológico",
     "b": "Busca la esencia de una experiencia compartida"
    },
    {
     "a": "Teoría fundamentada",
     "b": "Construye una teoría desde los datos"
    },
    {
     "a": "Investigación-acción",
     "b": "Estudia un problema para cambiarlo"
    },
    {
     "a": "Explicativo secuencial",
     "b": "Primero números, después palabras"
    },
    {
     "a": "Exploratorio secuencial",
     "b": "Primero palabras, después números"
    },
    {
     "a": "Triangulación concurrente",
     "b": "Números y palabras al mismo tiempo"
    }
   ]
  },
  'que-muestra': {
   "clave": "que-muestra",
   "motor": "clasificar",
   "n": 8,
   "intro": "Lee cómo se eligió a los participantes. ¿Qué <b>tipo de muestra</b> es? Pregúntate: ¿todos tenían la misma posibilidad?",
   "cubetas": [
    [
     "simple",
     "Aleatoria simple",
     "#2E6FA8",
     "🎲",
     "Sorteo entre todos"
    ],
    [
     "estr",
     "Estratificada",
     "#3F7A4F",
     "🧱",
     "Grupos y sorteo en cada uno"
    ],
    [
     "rac",
     "Por racimos",
     "#8E5BA8",
     "🍇",
     "Se sortean grupos completos"
    ],
    [
     "conv",
     "Por conveniencia",
     "#C0503F",
     "🙋",
     "Los que estaban a la mano"
    ]
   ],
   "items": [
    {
     "e": "🎟️",
     "q": "Se numeran los tickets de febrero y se sortean ciento cincuenta.",
     "c": "simple",
     "x": "Todos tenían la misma posibilidad."
    },
    {
     "e": "🌎",
     "q": "Se divide a los huéspedes en nacionales y extranjeros y se sortea en cada grupo según su proporción.",
     "c": "estr",
     "x": "Estratos y azar en cada uno."
    },
    {
     "e": "🏪",
     "q": "Se sortean cinco fondas de las veinte del mercado y se encuesta a todos sus clientes de un día.",
     "c": "rac",
     "x": "Se eligieron grupos completos."
    },
    {
     "e": "☕",
     "q": "Se encuesta a los clientes que llegan el martes en la mañana, porque es cuando puedes ir.",
     "c": "conv",
     "x": "Los que estaban a tu alcance."
    },
    {
     "e": "🎓",
     "q": "Se sortean tres grupos de la escuela y se encuesta a todos sus alumnos.",
     "c": "rac",
     "x": "Grupos completos al azar."
    },
    {
     "e": "👥",
     "q": "Se encuesta a tus compañeros de clase porque te queda fácil.",
     "c": "conv",
     "x": "No hubo azar."
    },
    {
     "e": "📋",
     "q": "De la lista de los doscientos socios de una cooperativa, se sortean cuarenta.",
     "c": "simple",
     "x": "Sorteo entre todos."
    },
    {
     "e": "🧓",
     "q": "Se separa a los clientes por edad en tres grupos y se sortea en cada uno.",
     "c": "estr",
     "x": "Estratos por edad."
    },
    {
     "e": "📱",
     "q": "Se publica el cuestionario en una red social y contesta quien quiere.",
     "c": "conv",
     "x": "Contesta quien quiere: no hay azar."
    },
    {
     "e": "🏨",
     "q": "Se sortean cuatro hoteles del centro y se encuesta a todos sus huéspedes de una semana.",
     "c": "rac",
     "x": "Los hoteles son racimos."
    }
   ]
  },
  'mision-medidas': {
   "clave": "mision-medidas",
   "motor": "mision",
   "vidas": 3,
   "historia": "<b>🚨 Misión: las cinco medidas.</b><br>La dueña de una cafetería anotó los minutos que esperaron sus siete primeros clientes del sábado: <b>4, 6, 5, 7, 6, 8 y 34</b>. Abre cinco candados antes de que llegue la hora pico.",
   "final": "La dueña ya sabe cómo describir la espera de sus clientes",
   "retos": [
    {
     "titulo": "Candado uno · La media",
     "q": "Suma los minutos y divide entre siete. ¿Cuál es la media?",
     "ops": [
      "Diez minutos",
      "Seis minutos",
      "Siete minutos",
      "Treinta y cuatro minutos"
     ],
     "x": "La suma es setenta; entre siete, diez.",
     "pista": "Cuatro más seis más cinco más siete más seis más ocho más treinta y cuatro."
    },
    {
     "titulo": "Candado dos · La mediana",
     "q": "Ordena los datos de menor a mayor. ¿Qué valor queda en el centro?",
     "ops": [
      "Seis minutos",
      "Siete minutos",
      "Diez minutos",
      "Cinco minutos"
     ],
     "x": "Ordenados: 4, 5, 6, 6, 7, 8, 34. El del centro es seis.",
     "pista": "Con siete datos, el del centro es el cuarto."
    },
    {
     "titulo": "Candado tres · La moda",
     "q": "¿Qué valor se repite más?",
     "ops": [
      "Seis minutos",
      "Cuatro minutos",
      "Treinta y cuatro minutos",
      "No hay moda"
     ],
     "x": "El seis aparece dos veces.",
     "pista": "Busca el número que aparece más de una vez."
    },
    {
     "titulo": "Candado cuatro · El rango",
     "q": "¿Cuál es la diferencia entre el valor más alto y el más bajo?",
     "ops": [
      "Treinta minutos",
      "Treinta y cuatro minutos",
      "Cuatro minutos",
      "Diez minutos"
     ],
     "x": "Treinta y cuatro menos cuatro es treinta.",
     "pista": "Resta el menor al mayor."
    },
    {
     "titulo": "Candado cinco · La mejor medida",
     "q": "¿Qué medida describe mejor cuánto espera un cliente típico?",
     "ops": [
      "La mediana, porque no la mueve el treinta y cuatro",
      "La media, porque usa todos los valores",
      "El rango, porque dice la diferencia",
      "La moda, porque siempre es la mejor"
     ],
     "x": "El valor extremo infla la media a diez; la mediana, seis, describe a casi todos.",
     "pista": "¿Cuál medida no se deja llevar por un valor extremo?"
    }
   ]
  },
  'muestra-ruta': {
   "clave": "muestra-ruta",
   "motor": "clasificar",
   "n": 8,
   "intro": "Lee cómo se decidió la muestra. ¿Es propia de la ruta <b>cuantitativa</b>, de la <b>cualitativa</b> o de un estudio <b>mixto</b>?",
   "cubetas": [
    [
     "cuan",
     "Cuantitativa",
     "#2E6FA8",
     "🔢",
     "Representativa y al azar"
    ],
    [
     "cual",
     "Cualitativa",
     "#8E5BA8",
     "💬",
     "A propósito, hasta saturar"
    ],
    [
     "mix",
     "Mixta",
     "#3F7A4F",
     "🔀",
     "Una muestra para cada parte"
    ]
   ],
   "items": [
    {
     "e": "🎟️",
     "q": "Se sortean ciento cincuenta clientes para poder generalizar a toda la población.",
     "c": "cuan",
     "x": "Azar para generalizar."
    },
    {
     "e": "👵",
     "q": "Se elige a cocineras con más de veinte años en el mercado, porque saben más del oficio.",
     "c": "cual",
     "x": "Se elige a propósito, por lo que aportan."
    },
    {
     "e": "🔁",
     "q": "Se siguen haciendo entrevistas hasta que ya no aparece nada nuevo.",
     "c": "cual",
     "x": "Es la saturación."
    },
    {
     "e": "🔀",
     "q": "Se sortean doscientos clientes para la encuesta y, de ellos, se eligen diez para entrevistar.",
     "c": "mix",
     "x": "Una muestra para cada parte del estudio."
    },
    {
     "e": "🧮",
     "q": "Se usa la calculadora con noventa y cinco por ciento de confianza y cinco de error.",
     "c": "cuan",
     "x": "Es un cálculo estadístico."
    },
    {
     "e": "❄️",
     "q": "Cada entrevistada recomienda a otra cocinera que también podría participar.",
     "c": "cual",
     "x": "Es la muestra en cadena o bola de nieve."
    },
    {
     "e": "🔀",
     "q": "Primero ocho entrevistas para explorar y después una encuesta a trescientos elegidos al azar.",
     "c": "mix",
     "x": "Exploratorio secuencial con dos muestras."
    },
    {
     "e": "🧱",
     "q": "Se divide a los clientes por edad y se sortea en cada grupo.",
     "c": "cuan",
     "x": "Muestra estratificada."
    },
    {
     "e": "🌟",
     "q": "Se elige a los tres chefs más reconocidos de la ciudad por su experiencia.",
     "c": "cual",
     "x": "Casos elegidos por su riqueza de información."
    },
    {
     "e": "🔀",
     "q": "La misma semana se encuesta a cien clientes y se entrevista a cinco meseros.",
     "c": "mix",
     "x": "Triangulación con dos muestras."
    }
   ]
  },
  'confiable-valido': {
   "clave": "confiable-valido",
   "motor": "clasificar",
   "n": 8,
   "intro": "Lee cómo funciona cada instrumento. ¿Es <b>confiable y válido</b>, <b>confiable pero no válido</b> o <b>no es confiable</b>?",
   "cubetas": [
    [
     "ok",
     "Confiable y válido",
     "#3F7A4F",
     "🎯",
     "Consistente y mide lo que debe"
    ],
    [
     "cnv",
     "Confiable, no válido",
     "#E07B39",
     "🔁",
     "Consistente, pero mide otra cosa"
    ],
    [
     "nc",
     "No es confiable",
     "#C0503F",
     "🎲",
     "Da resultados distintos"
    ]
   ],
   "items": [
    {
     "e": "⚖️",
     "q": "Una báscula que marca 350 gramos y luego 410 con el mismo plato.",
     "c": "nc",
     "x": "No da resultados consistentes."
    },
    {
     "e": "⚖️",
     "q": "Una báscula que siempre marca el mismo peso y coincide con otra báscula calibrada.",
     "c": "ok",
     "x": "Consistente y correcta."
    },
    {
     "e": "⚖️",
     "q": "Una báscula que siempre marca cincuenta gramos de más.",
     "c": "cnv",
     "x": "Es consistente, pero no mide el peso real."
    },
    {
     "e": "📝",
     "q": "Un cuestionario de satisfacción con la comida que solo pregunta por el estacionamiento.",
     "c": "cnv",
     "x": "Aunque dé siempre lo mismo, mide otra cosa."
    },
    {
     "e": "📝",
     "q": "Un cuestionario con preguntas tan confusas que cada cliente las entiende distinto.",
     "c": "nc",
     "x": "Las respuestas cambian por la confusión, no por la opinión."
    },
    {
     "e": "📝",
     "q": "Un cuestionario de satisfacción probado en un piloto, con preguntas claras sobre sabor, servicio y precio.",
     "c": "ok",
     "x": "Mide lo que debe y de forma consistente."
    },
    {
     "e": "🌡️",
     "q": "Un termómetro de horno que marca distinto cada vez que lo metes a la misma temperatura.",
     "c": "nc",
     "x": "No es consistente."
    },
    {
     "e": "⏱️",
     "q": "Un cronómetro que siempre empieza a contar cinco segundos tarde.",
     "c": "cnv",
     "x": "Es consistente, pero no mide bien el tiempo real."
    },
    {
     "e": "🗒️",
     "q": "Una hoja de registro de platos devueltos con instrucciones claras, que dos observadores llenan igual.",
     "c": "ok",
     "x": "Los dos observadores coinciden y mide lo que debe."
    },
    {
     "e": "🗒️",
     "q": "Una hoja de registro que cada mesero llena como entiende.",
     "c": "nc",
     "x": "Sin criterios claros, los registros no coinciden."
    }
   ]
  },
  'buena-pregunta': {
   "clave": "buena-pregunta",
   "motor": "clasificar",
   "n": 8,
   "intro": "Cada una es una pregunta de un cuestionario. ¿Está <b>bien</b>, <b>pregunta dos cosas</b>, <b>induce la respuesta</b> o <b>confunde</b>?",
   "cubetas": [
    [
     "ok",
     "Está bien",
     "#3F7A4F",
     "✅",
     "Una idea, clara y neutra"
    ],
    [
     "dos",
     "Pregunta dos cosas",
     "#E07B39",
     "✌️",
     "Dos ideas en una"
    ],
    [
     "ind",
     "Induce la respuesta",
     "#8E5BA8",
     "👉",
     "Empuja a contestar algo"
    ],
    [
     "conf",
     "Confunde",
     "#C0503F",
     "🌀",
     "Doble negación o muy técnica"
    ]
   ],
   "items": [
    {
     "e": "🍽️",
     "q": "¿Le gustaron la comida y el servicio?",
     "c": "dos",
     "x": "Son dos cosas: quizá le gustó una y la otra no."
    },
    {
     "e": "🍽️",
     "q": "El tiempo de espera fue adecuado.",
     "c": "ok",
     "x": "Una sola idea, neutra."
    },
    {
     "e": "😋",
     "q": "¿Qué tan deliciosa le pareció nuestra famosa cochinita?",
     "c": "ind",
     "x": "«Deliciosa» y «famosa» empujan la respuesta."
    },
    {
     "e": "🌀",
     "q": "¿No le pareció que el servicio no fue lento?",
     "c": "conf",
     "x": "La doble negación confunde."
    },
    {
     "e": "🍹",
     "q": "¿Cuántas bebidas pidió en su visita de hoy?",
     "c": "ok",
     "x": "Clara y se responde con un dato."
    },
    {
     "e": "🧂",
     "q": "¿Considera que el índice de sodio del caldo es organolépticamente adecuado?",
     "c": "conf",
     "x": "Palabras demasiado técnicas para un cliente."
    },
    {
     "e": "💰",
     "q": "¿El precio y la cantidad de la porción le parecen justos?",
     "c": "dos",
     "x": "Precio y porción son dos cosas distintas."
    },
    {
     "e": "👍",
     "q": "Como a casi todos, ¿a usted también le gusta nuestra nueva terraza?",
     "c": "ind",
     "x": "Presiona a estar de acuerdo con «casi todos»."
    },
    {
     "e": "🧼",
     "q": "El baño estaba limpio.",
     "c": "ok",
     "x": "Una idea, neutra."
    },
    {
     "e": "🌀",
     "q": "¿No es verdad que nunca ha dejado de venir por falta de tiempo?",
     "c": "conf",
     "x": "Negaciones encadenadas."
    }
   ]
  },
  'ordena-instrumento': {
   "clave": "ordena-instrumento",
   "motor": "ordenar",
   "intro": "Ordena los pasos. Toca una pieza y luego otra para cambiarlas de lugar.",
   "rondas": [
    {
     "titulo": "De la variable a la pregunta",
     "pasos": [
      "Elegir la variable",
      "Escribir su definición operacional",
      "Dividirla en dimensiones",
      "Elegir indicadores para cada dimensión",
      "Escribir las preguntas de cada indicador"
     ],
     "x": "Es la operacionalización: de lo abstracto a lo que se pregunta."
    },
    {
     "titulo": "La prueba piloto",
     "pasos": [
      "Escribir el borrador del instrumento",
      "Aplicarlo a cuatro o cinco personas",
      "Anotar tiempos y preguntas confusas",
      "Corregir el instrumento",
      "Aplicarlo a la muestra"
     ],
     "x": "Se prueba y se corrige antes de aplicar."
    }
   ]
  },
  'ordena-captura': {
   "clave": "ordena-captura",
   "motor": "ordenar",
   "intro": "Ordena los pasos. Toca una pieza y luego otra para cambiarlas de lugar.",
   "rondas": [
    {
     "titulo": "De los cuestionarios a la primera tabla",
     "pasos": [
      "Numerar cada cuestionario",
      "Escribir el libro de códigos",
      "Capturar los datos en la matriz",
      "Limpiar los datos",
      "Obtener las tablas de frecuencias"
     ],
     "x": "Numerar, codificar, capturar, limpiar y tabular."
    },
    {
     "titulo": "Cómo se limpia un dato raro",
     "pasos": [
      "Encontrar un valor imposible, como un 8 en una escala del 1 al 5",
      "Buscar el número del cuestionario",
      "Revisar la respuesta en el papel",
      "Corregir la celda en la matriz",
      "Anotar la corrección"
     ],
     "x": "Nunca se inventa: se regresa al original."
    }
   ]
  },
  'que-grafica': {
   "clave": "que-grafica",
   "motor": "clasificar",
   "n": 8,
   "intro": "¿Qué <b>gráfica</b> conviene para mostrar cada cosa? Toca o arrastra.",
   "cubetas": [
    [
     "bar",
     "Barras",
     "#2E6FA8",
     "📊",
     "Comparar categorías"
    ],
    [
     "lin",
     "Líneas",
     "#3F7A4F",
     "📈",
     "Cambio en el tiempo"
    ],
    [
     "pas",
     "Pastel",
     "#E07B39",
     "🥧",
     "Partes de un todo, pocas"
    ],
    [
     "his",
     "Histograma",
     "#8E5BA8",
     "📶",
     "Una variable en intervalos"
    ],
    [
     "dis",
     "Dispersión",
     "#C0503F",
     "✴️",
     "Dos variables numéricas"
    ]
   ],
   "items": [
    {
     "e": "🍹",
     "q": "Cuántos clientes eligieron cada una de cinco bebidas.",
     "c": "bar",
     "x": "Comparar categorías."
    },
    {
     "e": "📅",
     "q": "El desperdicio de pan cada semana durante tres meses.",
     "c": "lin",
     "x": "Un cambio en el tiempo."
    },
    {
     "e": "🥧",
     "q": "El porcentaje de clientes que paga en efectivo, con tarjeta o por transferencia.",
     "c": "pas",
     "x": "Tres partes de un todo."
    },
    {
     "e": "⏱️",
     "q": "Cuántos clientes esperaron de cero a cinco, de cinco a diez y de diez a quince minutos.",
     "c": "his",
     "x": "Intervalos de una variable numérica."
    },
    {
     "e": "✴️",
     "q": "Si el tiempo de espera de cada cliente se relaciona con su calificación.",
     "c": "dis",
     "x": "Dos variables numéricas, un punto por cliente."
    },
    {
     "e": "🍽️",
     "q": "Los diez platillos más pedidos del mes.",
     "c": "bar",
     "x": "Muchas categorías: mejor barras que pastel."
    },
    {
     "e": "💰",
     "q": "Cómo cambiaron las ventas de postres de enero a abril.",
     "c": "lin",
     "x": "Tendencia en el tiempo."
    },
    {
     "e": "🧓",
     "q": "Cuántos clientes hay en cada rango de edad: dieciocho a veinticinco, veintiséis a treinta y cinco…",
     "c": "his",
     "x": "Una variable numérica agrupada."
    },
    {
     "e": "💵",
     "q": "Si el gasto de cada mesa se relaciona con el número de personas.",
     "c": "dis",
     "x": "Dos variables numéricas."
    },
    {
     "e": "🏨",
     "q": "El porcentaje de huéspedes nacionales y extranjeros.",
     "c": "pas",
     "x": "Dos partes de un todo."
    }
   ]
  },
  'dato-interpretacion': {
   "clave": "dato-interpretacion",
   "motor": "clasificar",
   "n": 8,
   "intro": "Cada frase salió de un reporte. ¿Presenta un <b>dato</b> o lo <b>interpreta</b>?",
   "cubetas": [
    [
     "dato",
     "Presenta un dato",
     "#2E6FA8",
     "🔢",
     "Qué se encontró"
    ],
    [
     "int",
     "Interpreta",
     "#3F7A4F",
     "💡",
     "Qué significa"
    ]
   ],
   "items": [
    {
     "e": "🔢",
     "q": "El sesenta por ciento de los clientes esperó más de diez minutos.",
     "c": "dato",
     "x": "Solo dice qué se encontró."
    },
    {
     "e": "💡",
     "q": "Como la mayoría espera más de diez minutos, la cocina no alcanza en las horas pico.",
     "c": "int",
     "x": "Dice qué significa el dato."
    },
    {
     "e": "🔢",
     "q": "La media de gasto fue de ciento doce pesos por persona.",
     "c": "dato",
     "x": "Es el resultado."
    },
    {
     "e": "💡",
     "q": "El gasto promedio indica que los clientes ven la cafetería como un lugar para desayunar, no solo para tomar café.",
     "c": "int",
     "x": "Le da sentido al número."
    },
    {
     "e": "🔢",
     "q": "La correlación entre espera y satisfacción fue de menos cero punto setenta.",
     "c": "dato",
     "x": "Presenta el coeficiente."
    },
    {
     "e": "💡",
     "q": "Esto coincide con Ramírez (2022): reducir la espera podría mejorar la satisfacción.",
     "c": "int",
     "x": "Compara e interpreta."
    },
    {
     "e": "🔢",
     "q": "Veinticuatro de los cuarenta clientes eligieron el café americano.",
     "c": "dato",
     "x": "Frecuencia."
    },
    {
     "e": "💡",
     "q": "La preferencia por el café americano sugiere que conviene tenerlo siempre listo a primera hora.",
     "c": "int",
     "x": "Saca una consecuencia."
    },
    {
     "e": "🔢",
     "q": "La tabla tres muestra las ventas por día de la semana.",
     "c": "dato",
     "x": "Describe qué contiene la tabla."
    },
    {
     "e": "💡",
     "q": "Los lunes se desperdicia más porque se hornea igual que el fin de semana.",
     "c": "int",
     "x": "Propone una explicación."
    }
   ]
  },
  'que-correl': {
   "clave": "que-correl",
   "motor": "clasificar",
   "n": 8,
   "intro": "Cada número es un <b>coeficiente de correlación</b> entre dos variables. ¿Qué tan fuerte es y hacia dónde va?",
   "cubetas": [
    [
     "pf",
     "Positiva fuerte",
     "#3F7A4F",
     "⬆️"
    ],
    [
     "pd",
     "Positiva débil",
     "#8BB89A",
     "↗️"
    ],
    [
     "nula",
     "Casi nula",
     "#9A9A9A",
     "➖"
    ],
    [
     "nd",
     "Negativa débil",
     "#E5A48E",
     "↘️"
    ],
    [
     "nf",
     "Negativa fuerte",
     "#C0503F",
     "⬇️"
    ]
   ],
   "items": [
    {
     "e": "🍦",
     "q": "Temperatura del día y ventas de helado: cero punto ochenta y cinco.",
     "c": "pf",
     "x": "Cerca de uno: positiva fuerte."
    },
    {
     "e": "⏱️",
     "q": "Tiempo de espera y satisfacción: menos cero punto setenta y ocho.",
     "c": "nf",
     "x": "Cerca de menos uno: negativa fuerte."
    },
    {
     "e": "🎂",
     "q": "Edad del cliente y propina: cero punto cero tres.",
     "c": "nula",
     "x": "Cerca de cero: casi no hay relación."
    },
    {
     "e": "👥",
     "q": "Personas en la mesa y gasto total: cero punto veinticinco.",
     "c": "pd",
     "x": "Positiva, pero débil."
    },
    {
     "e": "💰",
     "q": "Precio del platillo y número de pedidos: menos cero punto treinta.",
     "c": "nd",
     "x": "Negativa, pero débil."
    },
    {
     "e": "☕",
     "q": "Tazas de café y horas de sueño: menos cero punto ochenta.",
     "c": "nf",
     "x": "Negativa fuerte."
    },
    {
     "e": "📷",
     "q": "Fotos en el menú y postres pedidos: cero punto setenta.",
     "c": "pf",
     "x": "Positiva fuerte."
    },
    {
     "e": "🎵",
     "q": "Volumen de la música y tiempo en la mesa: menos cero punto dos.",
     "c": "nd",
     "x": "Negativa débil."
    },
    {
     "e": "📏",
     "q": "Estatura del mesero y propina: menos cero punto cero cinco.",
     "c": "nula",
     "x": "Casi nula."
    },
    {
     "e": "⭐",
     "q": "Años de experiencia del chef y calificación del platillo: cero punto treinta y cinco.",
     "c": "pd",
     "x": "Positiva débil."
    }
   ]
  },
  'en-que-apartado': {
   "clave": "en-que-apartado",
   "motor": "clasificar",
   "n": 8,
   "intro": "Cada frase salió de un reporte. ¿En qué <b>apartado</b> va? Toca o arrastra.",
   "cubetas": [
    [
     "met",
     "Método",
     "#8E5BA8",
     "🧪"
    ],
    [
     "res",
     "Resultados",
     "#2E6FA8",
     "📊"
    ],
    [
     "dis",
     "Discusión",
     "#3F7A4F",
     "💬"
    ],
    [
     "con",
     "Conclusiones",
     "#E07B39",
     "🏁"
    ],
    [
     "lim",
     "Limitaciones",
     "#C0503F",
     "⚠️"
    ]
   ],
   "items": [
    {
     "e": "🧪",
     "q": "Se aplicó un cuestionario de quince reactivos a ciento veinte clientes elegidos al azar.",
     "c": "met",
     "x": "Describe cómo se hizo."
    },
    {
     "e": "📊",
     "q": "El sesenta por ciento de los clientes esperó más de diez minutos (tabla dos).",
     "c": "res",
     "x": "Presenta un hallazgo con su tabla."
    },
    {
     "e": "💬",
     "q": "Este resultado coincide con Ramírez (2022), quien también encontró esperas largas en horas pico.",
     "c": "dis",
     "x": "Compara con otros estudios."
    },
    {
     "e": "🏁",
     "q": "Se concluye que la espera es el principal motivo de insatisfacción en las cafeterías estudiadas.",
     "c": "con",
     "x": "Responde a la pregunta."
    },
    {
     "e": "⚠️",
     "q": "La muestra fue por conveniencia y solo de una cafetería, por lo que no se puede generalizar.",
     "c": "lim",
     "x": "Reconoce un límite."
    },
    {
     "e": "🧪",
     "q": "El diseño fue no experimental y transversal.",
     "c": "met",
     "x": "Describe el diseño."
    },
    {
     "e": "📊",
     "q": "La media de satisfacción fue de tres punto ocho, en una escala del uno al cinco.",
     "c": "res",
     "x": "Presenta un dato."
    },
    {
     "e": "💬",
     "q": "A diferencia de lo que esperábamos, los clientes jóvenes no fueron los más exigentes.",
     "c": "dis",
     "x": "Interpreta y contrasta con lo esperado."
    },
    {
     "e": "⚠️",
     "q": "Solo se aplicó entre semana; los fines de semana podrían dar otros resultados.",
     "c": "lim",
     "x": "Es una limitación."
    },
    {
     "e": "🏁",
     "q": "Se cumplió el objetivo de describir el perfil de los clientes de las tres cafeterías.",
     "c": "con",
     "x": "Dice si se cumplió el objetivo."
    }
   ]
  },
};
