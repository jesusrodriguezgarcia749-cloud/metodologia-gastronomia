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
};
