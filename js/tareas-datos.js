// tareas-datos.js — Tareas digitales y juegos de Metodología de la Investigación aplicada a la Gastronomía (Parcial 2).
// Todo sale del libro de texto de la materia (compendio del Aula Virtual).

// tipo: cuadro (en equipo o individual, en vivo, con clave) · practica (juego sin calificación) · pronto
// Las tareas digitales de cada clase se agregan aquí cuando haya temario.
export const TEMAS_TAREAS = [
  { tema: '1.1', titulo: '¿Qué es investigar? Los enfoques cuantitativo y cualitativo', fecha: '2027-01-06', fechaTexto: 'Mié 6 de enero', acts: [
    { id: 'es-investigar', tipo: 'practica', icono: '🔎', nombre: '¿Es investigar o todavía no?', modo: 'Juego de 5 minutos', desc: 'Situaciones de la cocina y del restaurante: ¿ya es una investigación o todavía no? Calentamiento de la clase.' },
    { id: 'que-enfoque', tipo: 'practica', icono: '⚖️', nombre: '¿Números o significados?', modo: 'Juego de práctica', desc: 'Estudios y rasgos de investigación en gastronomía: ¿enfoque cuantitativo o cualitativo?' },
  ] },
  { tema: '1.1', titulo: 'Diferencias entre enfoques y el enfoque mixto', fecha: '2027-01-07', fechaTexto: 'Jue 7 de enero', acts: [
    { id: 'tres-rutas', tipo: 'cuadro', icono: '🗺️', nombre: 'Cuadro de las tres rutas', modo: 'En equipo · en vivo', desc: 'Cuantitativo, cualitativo y mixto: para qué sirve, cómo son sus datos, su proceso, cómo analiza y un ejemplo de gastronomía.' },
    { id: 'en-que-ruta', tipo: 'practica', icono: '🧭', nombre: '¿En qué ruta estoy?', modo: 'Juego de cierre', desc: 'Una acción de investigación: ¿pertenece a la ruta cuantitativa, a la cualitativa o a la mixta?' },
  ] },
  { tema: '1.2', titulo: 'La investigación social cuantitativa y sus diez etapas', fecha: '2027-01-11', fechaTexto: 'Lun 11 de enero', acts: [
    { id: 'que-etapa', tipo: 'practica', icono: '🪜', nombre: '¿En qué etapa estoy?', modo: 'Juego de 5 minutos', desc: 'Una acción del investigador: ¿a cuál de las diez etapas del proceso cuantitativo pertenece?' },
    { id: 'ordena-camino', tipo: 'practica', icono: '🧩', nombre: 'Ordena el camino', modo: 'Juego de ordenar', desc: 'Acomoda las diez etapas del proceso cuantitativo en su orden, y un estudio completo de principio a fin.' },
  ] },
  { tema: '1.3', titulo: 'Etapa uno · La idea de investigación', fecha: '2027-01-13', fechaTexto: 'Mié 13 de enero', acts: [
    { id: 'de-donde-idea', tipo: 'practica', icono: '💡', nombre: '¿De dónde salió la idea?', modo: 'Juego de 5 minutos', desc: 'Ideas de investigación en gastronomía: ¿de qué fuente salieron? Calentamiento de la clase.' },
    { id: 'lluvia-ideas', tipo: 'cuadro', icono: '🌧️', nombre: 'Lluvia de ideas con criterio', modo: 'En equipo · en vivo', desc: 'Tres ideas de investigación: de dónde salen, desde qué mirada, si intrigan, si son novedosas, si sirven y si se pueden hacer.' },
    { id: 'buena-idea', tipo: 'practica', icono: '✅', nombre: '¿Es una buena idea para investigar?', modo: 'Juego de cierre', desc: 'Ideas de investigación: ¿buena idea, demasiado amplia, no viable o todavía no investigable?' },
  ] },
  { tema: '1.3', titulo: 'Etapa uno · Del tema amplio al tema delimitado', fecha: '2027-01-14', fechaTexto: 'Jue 14 de enero', acts: [
    { id: 'amplio-delimitado', tipo: 'practica', icono: '🔭', nombre: '¿Amplio o delimitado?', modo: 'Juego de 5 minutos', desc: 'Temas de investigación: ¿todavía son amplios o ya están delimitados? Calentamiento de la clase.' },
    { id: 'embudo', tipo: 'cuadro', icono: '🔻', nombre: 'El embudo: delimita tu tema', modo: 'En equipo · en vivo', desc: 'Tres temas amplios pasan por el embudo: qué, con quiénes, dónde y cuándo, hasta quedar delimitados.' },
    { id: 'que-falta', tipo: 'practica', icono: '🧩', nombre: '¿Qué le falta a este tema?', modo: 'Juego de cierre', desc: 'Temas casi delimitados: ¿les falta el qué, el con quiénes, el dónde, el cuándo, o ya están completos?' },
  ] },
  { tema: '1.3', titulo: 'Etapa dos · El planteamiento del problema y los objetivos', fecha: '2027-01-18', fechaTexto: 'Lun 18 de enero', acts: [
    { id: 'tema-problema-objetivo', tipo: 'practica', icono: '🗂️', nombre: '¿Tema, pregunta u objetivo?', modo: 'Juego de clasificar', desc: 'Manda cada tarjeta a su cubeta: ¿es un tema, una pregunta de investigación o un objetivo?' },
    { id: 'memorama-planteamiento', tipo: 'practica', icono: '🧠', nombre: 'Memorama del planteamiento', modo: 'Memorama', desc: 'Encuentra las parejas: cada elemento del planteamiento con lo que significa.' },
  ] },
  { tema: '1.3', titulo: 'Etapa dos · Preguntas, justificación y viabilidad', fecha: '2027-01-20', fechaTexto: 'Mié 20 de enero', acts: [
    { id: 'arma-objetivo', tipo: 'practica', icono: '🧱', nombre: 'Arma el objetivo', modo: 'Juego de armar', desc: 'Construye objetivos bien escritos eligiendo la pieza correcta para cada hueco: verbo, qué, dónde y cuándo.' },
    { id: 'clasifica-justificacion', tipo: 'practica', icono: '⚖️', nombre: '¿Qué criterio de justificación es?', modo: 'Juego de clasificar', desc: 'Manda cada frase a su criterio: conveniencia, relevancia social, implicaciones prácticas, valor teórico o utilidad metodológica.' },
    { id: 'arena-sem3', tipo: 'vivo', vivo: 'arena', set: 'sem3', icono: '⚡', nombre: 'Arena en vivo', modo: 'En vivo · en clase', desc: 'Todo el grupo al mismo tiempo: preguntas del planteamiento, puntos por rapidez y podio al final.' },
    { id: "cuadro-planteamiento", tipo: "cuadro", icono: "🧾", nombre: "El cuadro del planteamiento", modo: "En equipo · en vivo", desc: "El tema delimitado de cada integrante se vuelve planteamiento: objetivo, pregunta, justificación y viabilidad." },
  ] },
  { tema: '1.3', titulo: 'Etapa dos · Taller del planteamiento', fecha: '2027-01-21', fechaTexto: 'Jue 21 de enero', acts: [
    { id: 'mision-protocolo', tipo: 'practica', icono: '🗝️', nombre: 'Misión: el protocolo perdido', modo: 'Cuarto de escape', desc: 'Abre cinco candados arreglando el planteamiento de la chef Marisol antes de que llegue el comité.' },
    { id: 'ordena-planteamiento', tipo: 'practica', icono: '🧩', nombre: 'Ordena el planteamiento', modo: 'Juego de ordenar', desc: 'Acomoda las partes del planteamiento y las piezas de un objetivo en su orden.' },
  ] },
  { tema: "1.3.2", titulo: "Etapa tres · La revisión de la literatura", fecha: "2027-01-25", fechaTexto: "Lun 25 de enero", acts: [
    { id: "fuente-confiable", tipo: "practica", icono: "🔎", nombre: "¿Fuente confiable?", modo: "Juego de clasificar", desc: "¿Lo que encontraste es una fuente académica, solo una pista para buscar la original, o no sirve?" },
    { id: "memorama-fuentes", tipo: "practica", icono: "🧠", nombre: "Memorama de las fuentes", modo: "Memorama", desc: "Encuentra las parejas: cada tipo de fuente y cada base académica con lo que significa." },
  ] },
  { tema: "1.3.2", titulo: "Etapa tres · Buscar, consultar y citar en APA", fecha: "2027-01-27", fechaTexto: "Mié 27 de enero", acts: [
    { id: "fuentes-apa", tipo: "cuadro", individual: true, icono: "📚", nombre: "Mis fuentes en APA", modo: "Individual · en vivo", desc: "Tres fuentes académicas de tu tema: la búsqueda, la referencia en APA, la cita dentro del texto, el hallazgo y para qué te sirve." },
    { id: "cita-apa", tipo: "practica", icono: "✍️", nombre: "¿Bien citada?", modo: "Juego de clasificar", desc: "¿La cita o la referencia está bien en formato APA, le falta un dato o tiene la forma equivocada?" },
  ] },
  { tema: "1.3.2", titulo: "Etapa tres · Construir y redactar el marco teórico", fecha: "2027-01-28", fechaTexto: "Jue 28 de enero", acts: [
    { id: "indice-marco", tipo: "cuadro", icono: "🗂️", nombre: "El índice del marco teórico", modo: "En equipo · en vivo", desc: "El índice de temas de cada integrante, del más general al más particular, con las fuentes que van en cada apartado." },
    { id: "ordena-indice", tipo: "practica", icono: "🧩", nombre: "Ordena el índice", modo: "Juego de ordenar", desc: "Acomoda los apartados del marco teórico del más general al más particular." },
  ] },
  { tema: "1.3.3", titulo: "Etapa cuatro · El alcance: exploratorio y descriptivo", fecha: "2027-02-03", fechaTexto: "Mié 3 de febrero", acts: [
    { id: "que-alcance", tipo: "practica", icono: "🎯", nombre: "¿Qué alcance es?", modo: "Juego de clasificar", desc: "Un objetivo o una pregunta de gastronomía: ¿es exploratorio, descriptivo, correlacional o explicativo?" },
    { id: "memorama-alcances", tipo: "practica", icono: "🧠", nombre: "Memorama de los alcances", modo: "Memorama", desc: "Encuentra las parejas: cada alcance con lo que busca y con su verbo." },
  ] },
  { tema: "1.3.3", titulo: "Etapa cuatro · El alcance: correlacional y explicativo", fecha: "2027-02-04", fechaTexto: "Jue 4 de febrero", acts: [
    { id: "elige-alcance", tipo: "cuadro", icono: "🎯", nombre: "Elige tu alcance", modo: "En equipo · en vivo", desc: "Con el objetivo de cada integrante: qué alcance tiene, por qué, qué se sabe ya del tema y si es realista para un cuatrimestre." },
    { id: "correlacion-causa", tipo: "practica", icono: "🔗", nombre: "¿Relación o causa?", modo: "Juego de clasificar", desc: "Cada conclusión: ¿muestra solo una relación, prueba una causa o no se puede concluir nada?" },
  ] },
  { tema: "1.4", titulo: "Y si tu estudio es cualitativo: planteamiento e inmersión", fecha: "2027-02-10", fechaTexto: "Mié 10 de febrero", acts: [
    { id: "plan-inmersion", tipo: "cuadro", icono: "🧭", nombre: "Plan de inmersión en el campo", modo: "En equipo · en vivo", desc: "Un estudio cualitativo de gastronomía: el ambiente, a quién pedir permiso, qué observar primero, cómo tomar notas y qué podría cambiar del planteamiento." },
    { id: "hecho-impresion", tipo: "practica", icono: "📝", nombre: "¿Hecho o impresión?", modo: "Juego de clasificar", desc: "En las notas de campo: ¿lo que escribiste es un hecho que observaste o una impresión tuya?" },
  ] },
  { tema: "1.3", titulo: "Repaso del primer parcial y revisión de avances", fecha: "2027-02-11", fechaTexto: "Jue 11 de febrero", acts: [
    { id: "arena-repaso-p1", tipo: "vivo", icono: "⚡", nombre: "Arena en vivo: repaso del primer parcial", modo: "En vivo · en clase", desc: "Todo el grupo al mismo tiempo: quince preguntas de las etapas uno a cuatro, puntos por rapidez y podio al final.", vivo: "arena", set: "repaso-p1" },
  ] },
  { tema: "2.3", titulo: "Para qué sirve el método cuantitativo y cómo es una propuesta", fecha: "2027-02-22", fechaTexto: "Lun 22 de febrero", acts: [
    { id: "partes-propuesta", tipo: "practica", icono: "📑", nombre: "¿En qué parte de la propuesta va?", modo: "Juego de clasificar", desc: "Cada frase de un protocolo: ¿va en el planteamiento, el marco teórico, el método, el cronograma o el presupuesto?" },
  ] },
  { tema: "2.3.1", titulo: "Etapa cinco · Hipótesis y variables", fecha: "2027-02-24", fechaTexto: "Mié 24 de febrero", acts: [
    { id: "que-variable", tipo: "practica", icono: "🔀", nombre: "¿Qué variable es?", modo: "Juego de clasificar", desc: "En cada hipótesis, ¿la variable marcada es la independiente, la dependiente o no es una variable?" },
    { id: "memorama-hipotesis", tipo: "practica", icono: "🧠", nombre: "Memorama de la hipótesis", modo: "Memorama", desc: "Encuentra las parejas: cada tipo de hipótesis y cada concepto con lo que significa." },
  ] },
  { tema: "2.3.1", titulo: "Etapa cinco · Hipótesis nula y alternativa; definir las variables", fecha: "2027-02-25", fechaTexto: "Jue 25 de febrero", acts: [
    { id: "tabla-variables", tipo: "cuadro", icono: "📐", nombre: "La tabla de variables", modo: "En equipo · en vivo", desc: "La hipótesis de cada integrante con sus variables, su definición conceptual, su definición operacional y sus indicadores." },
    { id: "tipo-hipotesis", tipo: "practica", icono: "🧩", nombre: "¿Qué hipótesis es?", modo: "Juego de clasificar", desc: "¿Es una hipótesis descriptiva, correlacional, causal o nula?" },
  ] },
  { tema: "2.3.2", titulo: "Etapa seis · El diseño: experimental y no experimental", fecha: "2027-03-01", fechaTexto: "Lun 1 de marzo", acts: [
    { id: "que-diseno", tipo: "practica", icono: "🧪", nombre: "¿Qué diseño es?", modo: "Juego de clasificar", desc: "Un estudio de gastronomía: ¿es experimental, cuasiexperimental, no experimental transversal o no experimental longitudinal?" },
  ] },
  { tema: "2.3.2", titulo: "Etapa seis · Experimentos, cuasiexperimentos y estudios transversales", fecha: "2027-03-03", fechaTexto: "Mié 3 de marzo", acts: [
    { id: "elige-diseno", tipo: "cuadro", icono: "🧭", nombre: "Elige tu diseño", modo: "En equipo · en vivo", desc: "Con la hipótesis de cada integrante: qué diseño le corresponde, si manipula o no, cuántas veces mide y por qué." },
    { id: "ordena-experimento", tipo: "practica", icono: "🧩", nombre: "Ordena el experimento", modo: "Juego de ordenar", desc: "Acomoda los pasos de un experimento y de un estudio transversal en su orden." },
  ] },
  { tema: "2.3.2", titulo: "Etapa seis · Diseños cualitativos y mixtos", fecha: "2027-03-04", fechaTexto: "Jue 4 de marzo", acts: [
    { id: "diseno-cualitativo", tipo: "practica", icono: "🎭", nombre: "¿Qué diseño cualitativo es?", modo: "Juego de clasificar", desc: "¿Es etnográfico, narrativo, fenomenológico, de teoría fundamentada o de investigación-acción?" },
    { id: "memorama-mixtos", tipo: "practica", icono: "🧠", nombre: "Memorama de los diseños", modo: "Memorama", desc: "Encuentra las parejas: cada diseño cualitativo y mixto con lo que hace." },
  ] },
  { tema: "2.4", titulo: "Etapa siete · Población y muestra", fecha: "2027-03-08", fechaTexto: "Lun 8 de marzo", acts: [
    { id: "que-muestra", tipo: "practica", icono: "🎲", nombre: "¿Qué muestra es?", modo: "Juego de clasificar", desc: "¿Es una muestra aleatoria simple, estratificada, por racimos o por conveniencia?" },
  ] },
  { tema: "2.4", titulo: "Etapa siete · Tamaño de la muestra y conceptos básicos de estadística", fecha: "2027-03-10", fechaTexto: "Mié 10 de marzo", acts: [
    { id: "mi-muestra", tipo: "cuadro", individual: true, icono: "🎯", nombre: "Mi población y mi muestra", modo: "Individual · en vivo", desc: "Tu población, tu unidad de análisis, el tipo de muestra, cuántos casos y cómo los vas a elegir." },
    { id: "mision-medidas", tipo: "practica", icono: "🗝️", nombre: "Misión: las cinco medidas", modo: "Cuarto de escape", desc: "Abre cinco candados calculando la media, la mediana, la moda, el rango y eligiendo la medida correcta." },
  ] },
  { tema: "2.4", titulo: "Etapa siete · La muestra en el enfoque cualitativo y en el mixto", fecha: "2027-03-11", fechaTexto: "Jue 11 de marzo", acts: [
    { id: "muestra-ruta", tipo: "practica", icono: "🧭", nombre: "¿Muestra de qué ruta?", modo: "Juego de clasificar", desc: "Cada decisión de muestreo: ¿es propia de la ruta cuantitativa, de la cualitativa o de un estudio mixto?" },
  ] },
  { tema: "2.5", titulo: "Etapa ocho · Medir: confiabilidad, validez y de la variable a la pregunta", fecha: "2027-03-15", fechaTexto: "Lun 15 de marzo", acts: [
    { id: "confiable-valido", tipo: "practica", icono: "🎯", nombre: "¿Confiable, válido o ninguno?", modo: "Juego de clasificar", desc: "Cada instrumento: ¿es confiable y válido, confiable pero no válido, o no es confiable?" },
  ] },
  { tema: "2.5", titulo: "Etapa ocho · El cuestionario y la escala de Likert", fecha: "2027-03-17", fechaTexto: "Mié 17 de marzo", acts: [
    { id: "cuestionario", tipo: "cuadro", icono: "📝", nombre: "El borrador del cuestionario", modo: "En equipo · en vivo", desc: "De la variable a la pregunta: variable, dimensión, indicador y dos preguntas, una cerrada y una de Likert, para el estudio de cada integrante." },
    { id: "buena-pregunta", tipo: "practica", icono: "❓", nombre: "¿Buena pregunta?", modo: "Juego de clasificar", desc: "Cada pregunta de un cuestionario: ¿está bien, pregunta dos cosas, induce la respuesta o confunde?" },
  ] },
  { tema: "2.5", titulo: "Etapa ocho · La entrevista, la observación y la prueba piloto", fecha: "2027-03-18", fechaTexto: "Jue 18 de marzo", acts: [
    { id: "prueba-piloto", tipo: "cuadro", individual: true, icono: "🧪", nombre: "Mi prueba piloto", modo: "Individual · en vivo", desc: "Aplica tu instrumento a cuatro o cinco personas y anota qué no se entendió, cuánto tardaron y qué vas a corregir." },
    { id: "ordena-instrumento", tipo: "practica", icono: "🧩", nombre: "Ordena el instrumento", modo: "Juego de ordenar", desc: "Acomoda los pasos para pasar de la variable a la pregunta y para hacer una prueba piloto." },
  ] },
  { tema: "2.3.1", titulo: "Semana de exámenes: repaso del segundo parcial", fecha: "2027-03-29", fechaTexto: "Lun 29 de marzo", acts: [
    { id: "arena-repaso-p2", tipo: "vivo", icono: "⚡", nombre: "Arena en vivo: repaso del segundo parcial", modo: "En vivo · en clase", desc: "Todo el grupo al mismo tiempo: quince preguntas de las etapas cinco a ocho, puntos por rapidez y podio al final.", vivo: "arena", set: "repaso-p2" },
  ] },
  { tema: "3.1", titulo: "Etapa nueve · Codificar y tabular los datos", fecha: "2027-04-01", fechaTexto: "Jue 1 de abril", acts: [
    { id: "libro-codigos", tipo: "cuadro", individual: true, icono: "📒", nombre: "Mi libro de códigos", modo: "Individual · en vivo", desc: "Tres variables de tu instrumento: la pregunta, los códigos de cada respuesta, el código de sin respuesta y cómo queda en la matriz." },
    { id: "ordena-captura", tipo: "practica", icono: "🧩", nombre: "Ordena la captura", modo: "Juego de ordenar", desc: "Acomoda los pasos para pasar de los cuestionarios contestados a la primera tabla." },
  ] },
  { tema: "3.2", titulo: "Etapa nueve · Frecuencias, gráficas y promedios", fecha: "2027-04-05", fechaTexto: "Lun 5 de abril", acts: [
    { id: "que-grafica", tipo: "practica", icono: "📊", nombre: "¿Qué gráfica uso?", modo: "Juego de clasificar", desc: "Cada dato que quieres mostrar: ¿barras, líneas, pastel, histograma o dispersión?" },
  ] },
  { tema: "3.2", titulo: "Etapa nueve · Interpretar los resultados; y el análisis cualitativo", fecha: "2027-04-07", fechaTexto: "Mié 7 de abril", acts: [
    { id: "interpreta-resultados", tipo: "cuadro", individual: true, icono: "🔍", nombre: "Interpreta tus resultados", modo: "Individual · en vivo", desc: "Tres resultados de tus datos: el dato, qué significa para tu pregunta, cómo se compara con tu marco teórico y qué recomendarías." },
    { id: "dato-interpretacion", tipo: "practica", icono: "💡", nombre: "¿Dato o interpretación?", modo: "Juego de clasificar", desc: "Cada frase de un reporte: ¿presenta un dato o lo interpreta?" },
    { id: "que-correl", tipo: "practica", icono: "🔗", nombre: "¿Qué tan fuerte?", modo: "Juego de clasificar", desc: "Cada coeficiente de correlación: ¿positiva fuerte, positiva débil, casi nula, negativa débil o negativa fuerte?" },
  ] },
  { tema: "3.3", titulo: "Etapa diez · El reporte de resultados", fecha: "2027-04-08", fechaTexto: "Jue 8 de abril", acts: [
    { id: "resumen-reporte", tipo: "cuadro", individual: true, icono: "📄", nombre: "El resumen de mi reporte", modo: "Individual · en vivo", desc: "Tu reporte en cinco partes breves: propósito, método, resultados principales, conclusión y una limitación." },
    { id: "en-que-apartado", tipo: "practica", icono: "🗂️", nombre: "¿En qué apartado va?", modo: "Juego de clasificar", desc: "Cada frase de un reporte: ¿va en el método, los resultados, la discusión, las conclusiones o las limitaciones?" },
  ] },
  { tema: "3.2", titulo: "Repaso final y asesoría del protocolo", fecha: "2027-04-12", fechaTexto: "Lun 12 de abril", acts: [
    { id: "arena-repaso-final", tipo: "vivo", icono: "⚡", nombre: "Arena en vivo: repaso final", modo: "En vivo · en clase", desc: "Todo el grupo al mismo tiempo: quince preguntas de todo el curso, con énfasis en el análisis y el reporte.", vivo: "arena", set: "repaso-final" },
  ] },
];

export const TAREAS_DIG = Object.fromEntries(TEMAS_TAREAS.flatMap(t => t.acts.map(a => [a.id, { ...a, tema: t.tema, titulo: t.titulo, fecha: t.fecha, fechaTexto: t.fechaTexto, ...(t.cierre && a.tipo === 'cuadro' ? { cierre: t.cierre } : {}) }])));
export const califica = a => a && (a.tipo === 'cuadro' || a.tipo === 'ruta');
export const catalogoId = id => 'dig-' + id;
export const nombreCatalogo = a => `${a.tema} · ${a.nombre}`;
const r1 = n => Math.round(n * 10) / 10;
const palabras = t => (String(t || '').trim().match(/\S+/g) || []).length;

// ---------- Cuadros comparativos (en equipo: grupos/{g}/equipos/{e}/atlas/{id}; individual: alumnos/{a}/atlas/{ind})
// filas: [clave, título, ayuda, investiga?] · las filas con investiga piden su fuente ({fila}_fuente)
export const MIN_PALABRAS_CELDA = 5;
export const CUADROS = {
};
// ⚖️ Pon a prueba una idea: una sola columna, pero cada equipo recibe por sorteo una afirmación distinta
// (variantes), con su propia clave de respuestas de referencia.
// Sorteo de la afirmación: la misma formación de equipos baraja las variantes con su propio orden,
// y cada equipo toma la de su número (equipo 1 → primera del sorteo, equipo 2 → segunda…).
const semilla = s => [...String(s)].reduce((h, c) => (Math.imul(h ^ c.charCodeAt(0), 16777619)) >>> 0, 2166136261);
export function varianteDe(A, eq, alumnoId) {
  if (!A || !A.variantes) return null;
  const n = A.variantes.length, idx = [...Array(n).keys()];
  let r = semilla((eq ? eq.formacion || 'actual' : 'individual') + '|' + A.clave);
  for (let i = n - 1; i > 0; i--) { r = (Math.imul(r, 1103515245) + 12345) >>> 0; const j = r % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const num = eq ? (Number(eq.numero) || (semilla(eq.id) % n) + 1) : (semilla(alumnoId || '') % n) + 1;
  return A.variantes[idx[(num - 1) % n]];
}
export const respuestasDe = (A, V) => (V && V.respuestas) || A.respuestas || {};

// Coevaluación: criterios de 1 a 4
export const COEV = [
  ['dominio', 'Dominio del autor', 'Explican sus ideas con seguridad y sin leer todo.'],
  ['claridad', 'Claridad', 'Se entiende; usan ejemplos y sus propias palabras.'],
  ['pedagogia', 'Relación con la pedagogía', 'Muestran qué le dice el autor a la educación.'],
  ['tiempo', 'Tiempo y ficha', 'Respetan el tiempo y su ficha está completa.'],
];
export const COEV_NIV = [[1, 'En inicio'], [2, 'En desarrollo'], [3, 'Bien'], [4, 'Excelente']];

export function sugerirCuadro(A, celdas) {
  celdas = celdas || {};
  const total = A.filas.length * A.columnas.length;
  const textos = A.filas.flatMap(([f]) => A.columnas.map(([c]) => celdas[`${f}_${c}`]));
  const llenas = textos.filter(v => palabras(v) >= MIN_PALABRAS_CELDA).length, cortas = textos.filter(v => palabras(v) > 0 && palabras(v) < MIN_PALABRAS_CELDA).length;
  const inv = A.filas.filter(x => x[3]), fu = inv.filter(([f]) => (celdas[`${f}_fuente`] || '').trim()).length;
  const nota = inv.length ? 8 * llenas / total + 2 * fu / inv.length : 10 * llenas / total;
  return { nota: r1(nota), detalle: `${llenas}/${total} celdas llenas${cortas ? ` (+${cortas} con menos de ${MIN_PALABRAS_CELDA} palabras, no cuentan)` : ''}${inv.length ? ` · ${fu}/${inv.length} fuente${inv.length === 1 ? '' : 's'} de investigación` : ''}` };
}

// ---------- 🧭 ¿Qué paradigma es? · g: 'par' (P, I, S) o 'lin' (L lineal, S sistémica)
export const PARADIGMAS_OP = { par: [['P', 'Positivista', '#2E6FA8'], ['I', 'Interpretativo', '#3F7A4F'], ['S', 'Sociocrítico', '#A63D2F']], lin: [['L', 'Lineal', '#6B5B4B'], ['S', 'Sistémica', '#2BA3A0']] };
export const QUE_PARADIGMA = [
  { g: 'par', niv: 1, e: '📈', q: 'Efecto de un programa de lectura en voz alta sobre la comprensión lectora en alumnos de 4.º de primaria: estudio cuasiexperimental', c: 'P', x: 'Mide el efecto de una intervención comparando grupos: busca explicar y controlar. Es el ejemplo del compendio: «medir el efecto de un programa de lectura».' },
  { g: 'par', niv: 1, e: '📊', q: 'Relación entre el nivel socioeconómico y el rendimiento en matemáticas en telesecundarias de Campeche', c: 'P', x: 'Relaciona variables medibles para encontrar regularidades, como la tradición de Durkheim.' },
  { g: 'par', niv: 1, e: '🎙️', q: 'Ser maestra en una escuela multigrado: historias de vida de docentes rurales', c: 'I', x: 'Las historias de vida buscan comprender cómo viven las personas su experiencia: investigación cualitativa de la tradición comprensiva.' },
  { g: 'par', niv: 1, e: '🏫', q: 'Cómo viven los docentes de secundaria la llegada de la Nueva Escuela Mexicana: estudio fenomenológico', c: 'I', x: 'Busca el sentido que los docentes dan a la reforma: «entender cómo viven los docentes la reforma».' },
  { g: 'par', niv: 1, e: '🤝', q: 'Investigación-acción participativa con madres y padres para reducir la deserción en una secundaria técnica', c: 'S', x: 'La comunidad diagnostica y resuelve su propio problema: conocer para transformar.' },
  { g: 'par', niv: 1, e: '✊', q: 'Alfabetización crítica con jóvenes de una colonia popular desde la pedagogía de Paulo Freire', c: 'S', x: 'Freire y la educación popular son herederos de la tradición crítica: buscan la emancipación.' },
  { g: 'par', niv: 2, e: '🧪', q: 'Correlación entre las horas de sueño y el promedio escolar en estudiantes de bachillerato', c: 'P', x: 'Una correlación entre variables medidas: explicar y predecir.' },
  { g: 'par', niv: 2, e: '📝', q: 'Diseño y validación de un cuestionario para medir la ansiedad ante los exámenes', c: 'P', x: 'Construir un instrumento de medición confiable y válido es propio de la investigación cuantitativa.' },
  { g: 'par', niv: 2, e: '🌍', q: 'Comparación de los resultados de PISA entre escuelas públicas y privadas', c: 'P', x: 'Los grandes estudios internacionales como PISA son el ejemplo del compendio de la tradición positivista en educación.' },
  { g: 'par', niv: 2, e: '🔍', q: 'Los significados que los alumnos atendidos por USAER atribuyen a la inclusión: estudio de caso', c: 'I', x: 'El estudio de caso que busca significados es investigación interpretativa.' },
  { g: 'par', niv: 2, e: '🧸', q: 'Etnografía de un salón de preescolar: rutinas, juego y normas no escritas', c: 'I', x: 'La etnografía escolar es uno de los métodos típicos del paradigma interpretativo.' },
  { g: 'par', niv: 2, e: '♿', q: 'Talleres con la comunidad escolar para diagnosticar y transformar las prácticas de exclusión hacia alumnos con discapacidad', c: 'S', x: 'Talleres participativos con la intención de transformar: paradigma sociocrítico.' },
  { g: 'par', niv: 2, e: '🔁', q: 'Los docentes investigan su propia práctica para transformar la evaluación en su escuela', c: 'S', x: 'Es investigación-acción: los participantes investigan para cambiar su propia realidad.' },
  { g: 'par', niv: 2, e: '📋', q: '«La investigadora aplicó una encuesta a 400 docentes, mantuvo distancia y neutralidad y analizó los datos con estadística inferencial.»', c: 'P', x: 'Distancia, neutralidad, encuesta y estadística: los rasgos del paradigma positivista.' },
  { g: 'par', niv: 2, e: '📓', q: '«La investigadora convivió seis meses con la comunidad escolar, llevó un diario de campo y buscó comprender el sentido que las familias dan a la escuela.»', c: 'I', x: 'Interacción, implicación, observación y búsqueda de significados: paradigma interpretativo.' },
  { g: 'par', niv: 2, e: '⚖️', q: '«El conocimiento nunca es neutral: siempre está ligado a intereses, y esta investigación busca liberar a los participantes de la dominación.»', c: 'S', x: 'Es la tesis central de la tradición crítica, de Marx a la Escuela de Fráncfort.' },
  { g: 'par', niv: 3, e: '🧱', q: 'Durkheim: «hay que tratar los hechos sociales como cosas»', c: 'P', x: 'Las normas y las instituciones existen fuera de los individuos y pueden estudiarse objetivamente, desde fuera.' },
  { g: 'par', niv: 3, e: '🪜', q: 'Comte: la humanidad pasa por los estadios teológico, metafísico y positivo', c: 'P', x: 'En el estadio positivo solo se buscan, mediante la observación, las leyes que relacionan los hechos.' },
  { g: 'par', niv: 3, e: '💭', q: 'Weber: el científico social debe interpretar el sentido que los actores dan a sus acciones', c: 'I', x: 'Es la sociología comprensiva de Max Weber.' },
  { g: 'par', niv: 3, e: '🗨️', q: 'Gadamer: comprender es un diálogo entre el horizonte del intérprete y el de lo interpretado', c: 'I', x: 'La hermenéutica de Gadamer es el método general de las ciencias humanas.' },
  { g: 'par', niv: 3, e: '🛠️', q: 'Habermas: el interés técnico, que busca controlar la naturaleza', c: 'P', x: 'Es el interés de las ciencias empírico-analíticas.' },
  { g: 'par', niv: 3, e: '🤲', q: 'Habermas: el interés práctico, que busca el entendimiento entre las personas', c: 'I', x: 'Es el interés de las ciencias hermenéuticas.' },
  { g: 'par', niv: 3, e: '🕊️', q: 'Habermas: el interés emancipatorio, que busca liberar a las personas de la dominación', c: 'S', x: 'Es el interés de las ciencias críticas.' },
  { g: 'par', niv: 3, e: '🌐', q: 'La realidad es construida socialmente y hay múltiples realidades', c: 'I', x: 'Así entiende la realidad el paradigma interpretativo.' },
  { g: 'par', niv: 3, e: '🏛️', q: 'La realidad es histórica y está atravesada por relaciones de poder', c: 'S', x: 'Así entiende la realidad el paradigma sociocrítico.' },
  // pensamiento lineal o sistémico (3.2 y 3.3)
  { g: 'lin', niv: 1, e: '⏰', q: 'Kevin llega tarde, se le hace un reporte; si sigue llegando tarde, más reportes', c: 'L', x: 'Es la primera reacción lineal de la escuela en el caso de Kevin: causa → efecto. Los reportes se acumularon y nada cambió.' },
  { g: 'lin', niv: 1, e: '🏠', q: 'La trabajadora social descubre que Kevin cuida a sus hermanos porque su mamá entró al turno temprano; la escuela se coordina con una vecina', c: 'S', x: 'La escuela, la familia, el empleo de la madre y el transporte forman un sistema: la solución apareció al mirar el sistema completo.' },
  { g: 'lin', niv: 1, e: '🔄', q: 'El alumno no estudia porque no le gusta la materia, no le gusta porque reprueba y reprueba porque no estudia', c: 'S', x: 'Es una relación circular, con retroalimentación: no se entiende con una sola cadena de causas.' },
  { g: 'lin', niv: 2, e: '🧩', q: 'Para enseñar fracciones primero hay que dominar la división', c: 'L', x: 'Identificar prerrequisitos es un uso útil del pensamiento lineal en educación.' },
  { g: 'lin', niv: 2, e: '🌡️', q: 'El clima de una escuela surge de las relaciones entre todos, no de cada salón por separado', c: 'S', x: 'Es una propiedad emergente: el todo es más que la suma de las partes.' },
  { g: 'lin', niv: 2, e: '✂️', q: 'Descartes: dividir cada dificultad en tantas partes como sea posible para resolverla mejor', c: 'L', x: 'Es el precepto que la ciencia clásica combinó con el razonamiento lineal.' },
  { g: 'lin', niv: 2, e: '💧', q: 'El agua moja, pero ni el hidrógeno ni el oxígeno mojan por separado', c: 'S', x: 'Ejemplo de propiedad emergente de la Teoría General de los Sistemas de Bertalanffy.' },
  { g: 'lin', niv: 2, e: '🧮', q: 'Diseñar un experimento controlado: se cambia una sola variable y se mide su efecto', c: 'L', x: 'El experimento controlado aísla una causa y su efecto: pensamiento lineal.' },
  { g: 'lin', niv: 3, e: '🛤️', q: 'Equifinalidad: se puede llegar al mismo resultado por caminos distintos', c: 'S', x: 'Es una de las características de los sistemas.' },
  { g: 'lin', niv: 3, e: '🎯', q: 'Si A causa B y B causa C, conociendo A podemos predecir C, como fichas de dominó', c: 'L', x: 'Es la definición del razonamiento lineal de la ciencia clásica.' },
];

// ---------- ⚡ Arena en vivo: conjuntos de preguntas (o[0] es la correcta; se barajan)
export const ARENA = {
 "repaso-final": {
  "titulo": "Repaso final · todo el curso, con énfasis en las etapas nueve y diez",
  "preguntas": [
   {
    "q": "¿Qué es la población?",
    "o": [
     "Todos los casos que cumplen las características del estudio",
     "Solo los que contestan el cuestionario",
     "Los habitantes de México",
     "El investigador y su equipo"
    ],
    "x": "Es el conjunto completo."
   },
   {
    "q": "¿Qué es una corazonada?",
    "o": [
     "Una opinión o sospecha que todavía no se ha comprobado con datos",
     "Un resultado que ya se midió con cuidado",
     "Una conclusión publicada en una revista",
     "Una pregunta de investigación bien escrita"
    ],
    "x": "La corazonada es el punto de partida; la investigación la pone a prueba."
   },
   {
    "q": "¿Qué es el margen de error?",
    "o": [
     "Cuánto pueden variar los resultados de la muestra respecto a la población",
     "El número de errores de ortografía",
     "Los cuestionarios perdidos",
     "La diferencia entre dos muestras"
    ],
    "x": "Con un margen menor, la muestra necesita ser más grande."
   },
   {
    "q": "Según el compendio, ¿cuál enfoque es mejor?",
    "o": [
     "Ninguno: el mejor es el que responde tu pregunta",
     "El cuantitativo, porque usa estadística",
     "El cualitativo, porque escucha a las personas",
     "El mixto, porque siempre es más completo"
    ],
    "x": "Hernández Sampieri señala que ambos enfoques son igualmente valiosos."
   },
   {
    "q": "¿Qué es transcribir una entrevista?",
    "o": [
     "Pasar a texto, palabra por palabra, lo que se grabó",
     "Resumir en una línea",
     "Traducir al inglés",
     "Contar las palabras"
    ],
    "x": "Es el primer paso del análisis cualitativo."
   },
   {
    "q": "¿Qué son las «deficiencias en el conocimiento»?",
    "o": [
     "Lo que todavía no se sabe del tema y tu estudio puede aportar",
     "Los errores de ortografía del protocolo",
     "Las fallas del cuestionario",
     "Las faltas del alumno"
    ],
    "x": "Señalan el hueco que tu estudio va a llenar."
   },
   {
    "q": "¿Qué es triangular en lo cualitativo?",
    "o": [
     "Comparar varias fuentes o métodos sobre lo mismo",
     "Dibujar un triángulo",
     "Usar solo una entrevista",
     "Calcular la media"
    ],
    "x": "Da más solidez a lo que encuentras."
   },
   {
    "q": "¿Qué es un indicador?",
    "o": [
     "Lo observable que permite medir una dimensión",
     "La conclusión del estudio",
     "El título de la variable",
     "El autor más citado"
    ],
    "x": "Por ejemplo, la calificación del sabor del uno al cinco."
   },
   {
    "q": "¿Qué es la escala de Likert?",
    "o": [
     "Afirmaciones con opciones de acuerdo o desacuerdo",
     "Una báscula de cocina",
     "Un tipo de muestra",
     "Un diseño experimental"
    ],
    "x": "Por ejemplo: totalmente de acuerdo hasta totalmente en desacuerdo."
   },
   {
    "q": "¿Qué es el resumen de un reporte?",
    "o": [
     "Un texto breve con el propósito, el método, los resultados y la conclusión",
     "La lista de referencias",
     "El índice",
     "El cuestionario"
    ],
    "x": "Va al inicio."
   },
   {
    "q": "¿Qué indica un coeficiente de correlación cercano a uno?",
    "o": [
     "Una relación positiva fuerte",
     "Ninguna relación",
     "Una relación negativa fuerte",
     "Un error de captura"
    ],
    "x": "Cerca de menos uno sería negativa fuerte."
   },
   {
    "q": "¿Qué es limpiar los datos?",
    "o": [
     "Revisar y corregir errores de captura antes de analizar",
     "Borrar los datos que no gustan",
     "Lavar los cuestionarios",
     "Inventar los datos que faltan"
    ],
    "x": "Por ejemplo, un 7 en una escala del uno al cinco."
   },
   {
    "q": "¿Qué gráfica conviene para mostrar un cambio a lo largo del tiempo?",
    "o": [
     "La de líneas",
     "La de pastel",
     "La de barras apiladas",
     "Ninguna"
    ],
    "x": "Las líneas muestran tendencias."
   },
   {
    "q": "¿Qué se recomienda al final de un reporte?",
    "o": [
     "Sugerencias para el negocio y para futuros estudios",
     "Repetir todo el marco teórico",
     "Poner más tablas",
     "No escribir nada"
    ],
    "x": "Las recomendaciones salen de los resultados."
   },
   {
    "q": "¿Qué es codificar las respuestas?",
    "o": [
     "Asignar un número a cada respuesta para poder contarla",
     "Escribir las respuestas en clave secreta",
     "Borrar las respuestas raras",
     "Copiar las respuestas en el reporte"
    ],
    "x": "Por ejemplo: sí = 1, no = 2."
   }
  ]
 },
 "repaso-p2": {
  "titulo": "Repaso del segundo parcial · etapas cinco a ocho",
  "preguntas": [
   {
    "q": "La hipótesis alternativa es…",
    "o": [
     "una explicación distinta a la de investigación y a la nula",
     "igual a la nula",
     "la conclusión del estudio",
     "la pregunta de investigación"
    ],
    "x": "Ofrece otra posible respuesta."
   },
   {
    "q": "¿Qué escala tiene la pregunta «¿Cuántas veces al mes come fuera?»?",
    "o": [
     "Una escala numérica de razón: cuenta veces",
     "Una escala de Likert",
     "Una pregunta abierta",
     "Una escala nominal de colores"
    ],
    "x": "Es un conteo con cero real."
   },
   {
    "q": "¿Qué es la muestra?",
    "o": [
     "El subgrupo de la población que de verdad estudias",
     "Toda la población",
     "El resultado del estudio",
     "El cuestionario"
    ],
    "x": "Se estudia una parte para conocer el todo."
   },
   {
    "q": "¿Qué es un grupo de enfoque?",
    "o": [
     "Una entrevista en grupo sobre un tema, guiada por un moderador",
     "Un grupo de control en un experimento",
     "Una muestra al azar",
     "Un tipo de gráfica"
    ],
    "x": "Se conversa en grupo para conocer opiniones y experiencias."
   },
   {
    "q": "¿Qué forma práctica tiene un cronograma?",
    "o": [
     "Una tabla con las actividades en filas y las semanas en columnas",
     "Un párrafo largo",
     "Una gráfica de pastel",
     "Una lista de referencias"
    ],
    "x": "Así se ve qué se hace y cuándo."
   },
   {
    "q": "¿En qué etapa del protocolo van las referencias?",
    "o": [
     "Al final, con todas las fuentes citadas en APA",
     "Al principio, antes del título",
     "En el cronograma",
     "En la muestra"
    ],
    "x": "Todas las fuentes citadas, en orden alfabético."
   },
   {
    "q": "¿Qué es la hipótesis nula?",
    "o": [
     "La que niega la relación o la diferencia que se propone",
     "La que no sirve",
     "La que siempre es verdadera",
     "La que no tiene variables"
    ],
    "x": "Por ejemplo: «no hay relación entre espera y satisfacción»."
   },
   {
    "q": "¿Qué es una dimensión de una variable?",
    "o": [
     "Una de las partes en que se divide una variable compleja",
     "Su tamaño en centímetros",
     "Su promedio",
     "Su hipótesis nula"
    ],
    "x": "Por ejemplo, la satisfacción tiene dimensiones: sabor, servicio, precio."
   },
   {
    "q": "Comparas dos grupos de la escuela que ya existían: uno prueba una receta nueva y el otro no. ¿Qué diseño es?",
    "o": [
     "Cuasiexperimental",
     "Experimental puro",
     "No experimental transversal",
     "Narrativo"
    ],
    "x": "Hay manipulación, pero los grupos no se formaron al azar."
   },
   {
    "q": "¿Qué caracteriza a una muestra probabilística?",
    "o": [
     "Todos tienen la misma posibilidad de ser elegidos",
     "Se elige a los conocidos",
     "Se elige a quien quiera",
     "Se elige a los más cercanos"
    ],
    "x": "El azar la hace representativa."
   },
   {
    "q": "¿Qué parte de la propuesta corresponde a la etapa nueve?",
    "o": [
     "El plan de análisis",
     "El marco teórico",
     "El título",
     "El cronograma"
    ],
    "x": "Dice cómo se procesarán los datos."
   },
   {
    "q": "¿Qué diseño cualitativo estudia la cultura de un grupo?",
    "o": [
     "El etnográfico",
     "El narrativo",
     "El experimental",
     "El transversal"
    ],
    "x": "Describe y analiza las costumbres de un grupo."
   },
   {
    "q": "¿Qué es una entrevista semiestructurada?",
    "o": [
     "Una guía de preguntas con libertad para agregar otras",
     "Un cuestionario cerrado",
     "Una plática sin ninguna guía",
     "Una escala de Likert"
    ],
    "x": "Tiene guía, pero es flexible."
   },
   {
    "q": "¿Qué es un grupo de control?",
    "o": [
     "El grupo que no recibe el cambio, para comparar",
     "El grupo que dirige el estudio",
     "El grupo más grande",
     "El grupo que contesta primero"
    ],
    "x": "Sirve para saber si el cambio tuvo efecto."
   },
   {
    "q": "¿Qué es el rango?",
    "o": [
     "La diferencia entre el valor más alto y el más bajo",
     "El promedio",
     "El valor más repetido",
     "El número de datos"
    ],
    "x": "Es una medida sencilla de variabilidad."
   }
  ]
 },
 "repaso-p1": {
  "titulo": "Repaso del primer parcial · etapas uno a cuatro",
  "preguntas": [
   {
    "q": "«¿Cuánto gastan en promedio los turistas en comida en el centro histórico?» ¿Qué alcance tiene?",
    "o": [
     "Descriptivo",
     "Explicativo",
     "Correlacional",
     "Exploratorio"
    ],
    "x": "Mide una característica sin buscar relaciones ni causas."
   },
   {
    "q": "¿Dónde va la lista de referencias en APA?",
    "o": [
     "Al final del trabajo",
     "En la portada",
     "Después de la introducción",
     "En cada página"
    ],
    "x": "Las referencias completas van al final, en orden alfabético."
   },
   {
    "q": "¿Qué instrumento es más propio del enfoque cualitativo?",
    "o": [
     "La entrevista a profundidad",
     "El cuestionario con respuestas cerradas",
     "La báscula para pesar el desperdicio",
     "La tabla de frecuencias"
    ],
    "x": "En la ruta cualitativa el investigador escucha y observa a profundidad."
   },
   {
    "q": "¿Cuál de estos NO es un criterio de una buena idea?",
    "o": [
     "Que suene importante aunque no te interese",
     "Que te intrigue y te motive",
     "Que sirva para resolver un problema",
     "Que abra nuevas preguntas"
    ],
    "x": "Elegir una idea solo porque suena importante es un error común."
   },
   {
    "q": "Para delimitar un tema se usa…",
    "o": [
     "el embudo",
     "la ruleta",
     "la báscula",
     "el termómetro"
    ],
    "x": "El embudo va cerrando el tema con cuatro preguntas."
   },
   {
    "q": "Para un protocolo de un cuatrimestre, ¿qué alcance suele ser más realista?",
    "o": [
     "Descriptivo o correlacional",
     "Solo explicativo, con experimentos",
     "Siempre exploratorio, sin datos",
     "Ninguno: no hace falta decidirlo"
    ],
    "x": "El explicativo exige controlar muchas otras explicaciones."
   },
   {
    "q": "¿Qué es una corazonada?",
    "o": [
     "Una opinión o sospecha que todavía no se ha comprobado con datos",
     "Un resultado que ya se midió con cuidado",
     "Una conclusión publicada en una revista",
     "Una pregunta de investigación bien escrita"
    ],
    "x": "La corazonada es el punto de partida; la investigación la pone a prueba."
   },
   {
    "q": "En las notas de campo hay que separar…",
    "o": [
     "los hechos que observaste de tus impresiones",
     "las preguntas cerradas de las abiertas",
     "los números pares de los impares",
     "los nombres de los clientes de sus teléfonos"
    ],
    "x": "Mezclar lo que pasó con lo que opinas es un error común."
   },
   {
    "q": "¿Por qué a veces el mixto compensa debilidades?",
    "o": [
     "Porque los números no explican el porqué y las palabras no dicen cuántos",
     "Porque usa menos personas",
     "Porque no necesita análisis",
     "Porque no lleva objetivos"
    ],
    "x": "Cada ruta cubre lo que la otra no alcanza."
   },
   {
    "q": "La justificación responde a la pregunta…",
    "o": [
     "¿por qué vale la pena hacer el estudio?",
     "¿cuánto cuesta el estudio?",
     "¿quién hará el estudio?",
     "¿cuándo se entrega?"
    ],
    "x": "Justificar es decir para qué sirve y a quién beneficia."
   },
   {
    "q": "¿En qué etapas se trabaja en la recta final del curso?",
    "o": [
     "Nueve y diez: análisis y reporte",
     "Uno y dos: idea y planteamiento",
     "Tres y cuatro: literatura y alcance",
     "Cinco y seis: hipótesis y diseño"
    ],
    "x": "Al final del curso se analizan los datos y se escribe el reporte."
   },
   {
    "q": "¿Por qué se llama «social» una investigación sobre gastronomía?",
    "o": [
     "Porque estudia a personas: clientes, cocineros, familias y negocios",
     "Porque siempre se hace en equipo y se presenta frente a toda la sociedad",
     "Porque solo estudia fiestas y eventos sociales",
     "Porque se publica en redes sociales"
    ],
    "x": "Cuando estudias lo que las personas prefieren, hacen o piensan, haces investigación social."
   },
   {
    "q": "Primero haces grupos de enfoque y, con lo que dijeron, construyes un cuestionario para trescientas personas. ¿Qué diseño es?",
    "o": [
     "Exploratorio secuencial",
     "Triangulación concurrente",
     "Explicativo secuencial",
     "Experimental puro"
    ],
    "x": "Primero se explora con palabras y luego se mide con números."
   },
   {
    "q": "¿Qué es plantear el problema?",
    "o": [
     "Afinar y estructurar más formalmente la idea de investigación",
     "Escribir el título definitivo del trabajo y elegir el diseño de la portada",
     "Buscar una imagen para la portada",
     "Aplicar el cuestionario a la muestra"
    ],
    "x": "Hernández Sampieri, página treinta y seis."
   },
   {
    "q": "¿Dónde buscarías artículos científicos en español, gratis?",
    "o": [
     "En Redalyc, SciELO o Dialnet",
     "En un foro de cocina sin autores",
     "En la página de un restaurante",
     "En una red social de recetas"
    ],
    "x": "Es la lista cerrada de fuentes del curso."
   }
  ]
 },
 "sem1": {
  "titulo": "Semana 1 · Qué es investigar y las tres rutas",
  "preguntas": [
   {
    "q": "¿Qué tres características tiene la investigación, según Hernández Sampieri?",
    "o": [
     "Sistemática, crítica y empírica",
     "Rápida, barata y sencilla",
     "Opinión, intuición y gusto",
     "Teórica, abstracta y filosófica"
    ],
    "x": "Sistemática porque sigue un orden, crítica porque se evalúa constantemente y empírica porque usa datos de la realidad."
   },
   {
    "q": "Preguntar a cincuenta clientes qué salsa prefieren y anotar sus respuestas, ¿es investigar?",
    "o": [
     "Sí: hay pregunta, orden y datos de la realidad",
     "No: solo es platicar con clientes",
     "No: investigar solo se hace en laboratorios",
     "Sí, pero solo si se publica"
    ],
    "x": "Tiene una pregunta clara, un procedimiento y datos propios."
   },
   {
    "q": "¿Qué enfoque trabaja con números para medir y probar hipótesis?",
    "o": [
     "Cuantitativo",
     "Cualitativo",
     "Narrativo",
     "Ninguno"
    ],
    "x": "El enfoque cuantitativo mide con números y es secuencial."
   },
   {
    "q": "¿Qué enfoque busca comprender significados a profundidad con pocos casos?",
    "o": [
     "Cualitativo",
     "Cuantitativo",
     "Experimental",
     "Estadístico"
    ],
    "x": "El cualitativo escucha y observa a fondo, sin buscar generalizar."
   },
   {
    "q": "«¿Qué porcentaje de los clientes prefiere el picante?» ¿Qué enfoque es?",
    "o": [
     "Cuantitativo",
     "Cualitativo",
     "Mixto",
     "Ninguno"
    ],
    "x": "Se responde con un número: es cuantitativo."
   },
   {
    "q": "«¿Qué significa para un taquero su oficio?» ¿Qué enfoque es?",
    "o": [
     "Cualitativo",
     "Cuantitativo",
     "Experimental",
     "Correlacional"
    ],
    "x": "Busca comprender un significado: es cualitativo."
   },
   {
    "q": "¿Qué lógica sigue el enfoque cuantitativo?",
    "o": [
     "Deductiva: de lo general a lo particular",
     "Inductiva: de lo particular a lo general",
     "Circular y sin orden",
     "Ninguna"
    ],
    "x": "Parte de teorías e hipótesis y las pone a prueba con datos."
   },
   {
    "q": "¿Qué es lo propio del enfoque mixto?",
    "o": [
     "Integrar datos cuantitativos y cualitativos en conclusiones conjuntas",
     "Aplicar dos cuestionarios distintos",
     "Hacer la mitad del estudio en equipo",
     "Usar solo entrevistas abiertas"
    ],
    "x": "No basta con tener dos instrumentos: hay que integrar los resultados."
   },
   {
    "q": "Primero una encuesta a doscientos clientes y después entrevistas a diez para explicar los resultados. ¿Qué diseño mixto es?",
    "o": [
     "Explicativo secuencial",
     "Exploratorio secuencial",
     "Triangulación concurrente",
     "Cualitativo puro"
    ],
    "x": "Primero números y luego palabras para explicarlos."
   },
   {
    "q": "¿Cuál enfoque es mejor?",
    "o": [
     "El que responde tu pregunta",
     "Siempre el cuantitativo",
     "Siempre el cualitativo",
     "Siempre el mixto"
    ],
    "x": "Hernández Sampieri señala que los enfoques son igualmente valiosos."
   },
   {
    "q": "¿Cuántas etapas tiene la ruta cualitativa?",
    "o": [
     "Nueve",
     "Diez",
     "Cinco",
     "Tres"
    ],
    "x": "La cuantitativa tiene diez; la cualitativa, nueve."
   },
   {
    "q": "¿Cuál de estos NO es investigar?",
    "o": [
     "Copiar de una página web la definición de gastronomía",
     "Probar tres tiempos de horneado y medir cuál da el mejor pan",
     "Encuestar a clientes sobre el servicio",
     "Registrar cada día cuánto arroz se tira"
    ],
    "x": "Copiar una definición no tiene pregunta, método ni datos propios."
   }
  ]
 },
 "sem2": {
  "titulo": "Semana 2 · Las diez etapas, la idea y el tema delimitado",
  "preguntas": [
   {
    "q": "¿Cuál es la primera etapa del proceso cuantitativo?",
    "o": [
     "La idea",
     "El planteamiento del problema",
     "La muestra",
     "El reporte"
    ],
    "x": "Todo empieza con una idea, casi siempre vaga."
   },
   {
    "q": "¿En qué etapa se decide a quiénes y a cuántos estudiar?",
    "o": [
     "Siete: la muestra",
     "Dos: el planteamiento",
     "Cinco: la hipótesis",
     "Diez: el reporte"
    ],
    "x": "La muestra se decide en la etapa siete."
   },
   {
    "q": "«Con más clientes se desperdicia menos arroz.» ¿En qué etapa se escribe algo así?",
    "o": [
     "Cinco: la hipótesis",
     "Uno: la idea",
     "Tres: la literatura",
     "Ocho: los datos"
    ],
    "x": "Es una afirmación que se pondrá a prueba: una hipótesis."
   },
   {
    "q": "¿Qué etapas se ven en el primer parcial?",
    "o": [
     "De la uno a la cuatro",
     "De la cinco a la ocho",
     "La nueve y la diez",
     "Todas"
    ],
    "x": "Idea, planteamiento, literatura y alcance."
   },
   {
    "q": "Un cliente te comenta que ya no encuentra pan de cazón como el de antes. ¿De qué fuente salió la idea?",
    "o": [
     "Conversación",
     "Materiales escritos",
     "Teorías",
     "Intuición"
    ],
    "x": "Salió de una plática: conversación."
   },
   {
    "q": "¿Qué hace novedosa a una idea que ya se investigó?",
    "o": [
     "Llevarla a otro lugar, negocio, época o población",
     "Cambiarle el título",
     "Hacerla más larga",
     "Copiar el mismo estudio"
    ],
    "x": "Medir el desperdicio en Cancún no es lo mismo que en cocinas económicas de Campeche."
   },
   {
    "q": "«La gastronomía mexicana» como tema de protocolo es…",
    "o": [
     "Demasiado amplio",
     "Ya delimitado",
     "Perfecto para un cuatrimestre",
     "No es un tema"
    ],
    "x": "Hay que pasarlo por el embudo."
   },
   {
    "q": "¿Cuáles son las cuatro preguntas del embudo para delimitar?",
    "o": [
     "Qué, con quiénes, dónde y cuándo",
     "Quién, cómo, cuánto y por qué",
     "Idea, tema, título y autor",
     "Cuándo, cuánto, cuál y cómo"
    ],
    "x": "Con ellas el tema amplio queda delimitado."
   },
   {
    "q": "«El desperdicio de arroz en cinco cocinas económicas del centro de Campeche.» ¿Qué le falta?",
    "o": [
     "El cuándo",
     "El qué",
     "El dónde",
     "Con quiénes"
    ],
    "x": "No dice en qué periodo se hará."
   },
   {
    "q": "¿Qué se escribe primero?",
    "o": [
     "El tema delimitado",
     "El título llamativo",
     "Las conclusiones",
     "El índice"
    ],
    "x": "El título se afina al final."
   },
   {
    "q": "Una idea muy interesante, pero sin permiso para entrar a las cocinas, falla en…",
    "o": [
     "La viabilidad",
     "La novedad",
     "La intriga",
     "El título"
    ],
    "x": "Sin acceso, el estudio no se puede hacer."
   },
   {
    "q": "«Demostrar que la cochinita campechana es la más rica del mundo» es…",
    "o": [
     "Todavía no investigable: es un juicio de gusto",
     "Una buena idea",
     "Un tema delimitado",
     "Una hipótesis probada"
    ],
    "x": "Se podría volver investigable, por ejemplo, con una cata a ciegas."
   }
  ]
 },
 "sem3": {
  "titulo": "Semana 3 · Planteamiento: objetivos, preguntas y justificación",
  "preguntas": [
   {
    "q": "¿Qué es plantear el problema?",
    "o": [
     "Afinar y estructurar formalmente la idea de investigación",
     "Escribir el título del trabajo",
     "Buscar artículos en internet",
     "Aplicar el cuestionario"
    ],
    "x": "Hernández Sampieri, capítulo tres."
   },
   {
    "q": "¿Qué elementos lleva el planteamiento cuantitativo?",
    "o": [
     "Objetivos, preguntas, justificación, viabilidad y deficiencias",
     "Título, índice y portada",
     "Muestra, datos y análisis",
     "Hipótesis y conclusiones"
    ],
    "x": "Son los cinco elementos del planteamiento."
   },
   {
    "q": "¿Con qué se escribe un objetivo?",
    "o": [
     "Con un verbo en infinitivo",
     "Con una pregunta",
     "Con un adjetivo",
     "Con un número"
    ],
    "x": "Determinar, describir, comparar, identificar."
   },
   {
    "q": "¿Cuál objetivo está mejor escrito?",
    "o": [
     "Determinar el gasto promedio de los clientes de tres cafeterías del centro en enero de 2027",
     "Conocer la comida",
     "Hacer una encuesta bonita",
     "Ver qué pasa en las cafeterías"
    ],
    "x": "Tiene verbo, qué, con quiénes, dónde y cuándo."
   },
   {
    "q": "«Es conveniente porque ayudará a los dueños a reducir costos.» ¿Qué criterio de justificación es?",
    "o": [
     "Implicaciones prácticas",
     "Valor teórico",
     "Utilidad metodológica",
     "Viabilidad"
    ],
    "x": "Ayuda a resolver un problema real."
   },
   {
    "q": "«Dejará un formato sencillo para registrar la merma.» ¿Qué criterio es?",
    "o": [
     "Utilidad metodológica",
     "Relevancia social",
     "Valor teórico",
     "Conveniencia"
    ],
    "x": "Deja una herramienta que otros pueden usar."
   },
   {
    "q": "¿Qué pregunta la viabilidad?",
    "o": [
     "Si hay tiempo, dinero y acceso para hacer el estudio",
     "Si el tema es bonito",
     "Si ya existe el título",
     "Si el maestro lo aprueba"
    ],
    "x": "Recursos financieros, humanos y materiales, tiempo y acceso."
   },
   {
    "q": "¿Cuál pregunta de investigación se puede responder con datos?",
    "o": [
     "¿Qué calificación del uno al diez dan los clientes al sabor del menú del día?",
     "¿La comida es arte?",
     "¿Qué opino yo del servicio?",
     "¿Por qué existe la cocina?"
    ],
    "x": "Tiene algo concreto que se puede medir."
   }
  ]
 }
};

// ---------- ⚖️ Tribunal de la ciencia (en vivo): los casos y los veredictos vienen de data/laboratorio.json (casos, lentes).
// Cada alumno es juez con la «toga» de un autor; la toga cambia en cada caso para que todos pasen por varios autores.
export const TR_LENTES = ['viena', 'popper', 'kuhn', 'lakatos', 'feyerabend'];
export const TR_VER = [['si', '✅', 'Es ciencia', '#3F7A4F'], ['no', '❌', 'No es ciencia', '#C0503F'], ['dep', '🤔', 'Depende', '#C8952E']];
export const TR_MIN_ARG = 8;
const hashTxt = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const trLente = (alumnoId, idx) => TR_LENTES[(hashTxt(alumnoId) + idx) % TR_LENTES.length];
const nPal = t => (String(t || '').trim().match(/\S+/g) || []).length;
// 100 si coincide con lo que diría su autor; +50 si argumentó con al menos TR_MIN_ARG palabras.
export const trPuntos = (r, caso) => !r || !caso ? 0 : (r.v === (caso.v[r.l] || [])[0] ? 100 : 0) + (nPal(r.arg) >= TR_MIN_ARG ? 50 : 0);
export const TR_CASOS_SUGERIDOS = ['astro', 'psico', 'vak', 'homeo', 'milpa', 'ia'];

// ---------- 🧪 Modo prueba del docente: un «alumno» que no existe en la lista del grupo (no hay documento
// grupos/{g}/alumnos/prueba-docente), así no aparece en listas, calificaciones, reportes ni Coordinación.
// Escribe con la sesión del docente (las reglas ya le permiten todo). En los rankings va «fuera de concurso».
export const PRUEBA_ID = 'prueba-docente';
export const PRUEBA_NOMBRE = 'Docente (prueba)';

// ======================================================= ACTIVIDADES DESDE EL 9 DE NOVIEMBRE (sencillas, como en Orígenes)
// Cada clase: un juego de 5 minutos para calentar, una actividad corta (en equipo o individual), puesta en común y clave.

// ---------- 🧩 Mi autor en cuatro cuadros (Lun 9 nov · cierre del Tema 4). Una columna; a cada equipo le toca por
// sorteo un autor o subtema (variantes). La clave sale del compendio (4.4 a 4.7).

// ---------- 🪞 Mi inercia mental (Mar 10 nov · Tema 5). Individual y sin clave: es personal.

// ---------- 🌽 Saberes de la vida (Mar 10 nov · 6.1 y 6.2). Es el cuadro comparativo del programa (actividad con
// docente). A cada equipo le toca por sorteo un saber local; la clave es la misma para todos (lo que dice el compendio).

// ---------- 🧠 Analiza un producto «neuro» (Mar 17 nov · Tema 7). Es la tarea del programa (análisis de un producto «neuro»).

// ---------- 🎮 Juegos de 5 minutos (práctica, sin calificación)
// ¿Quién avanza así la ciencia? (Lun 9 nov)
export const AUTORES_T4 = [['viena', 'Círculo de Viena', '#6B5B4B'], ['popper', 'Popper', '#A63D2F'], ['kuhn', 'Kuhn', '#2E6FA8'], ['lakatos', 'Lakatos', '#3F7A4F'], ['feyerabend', 'Feyerabend', '#E07B39'], ['morin', 'Morin', '#8E5BA8']];
export const QUIEN_AVANZA = [
  { e: '✅', q: 'La ciencia avanza verificando: solo tiene sentido lo que se puede comprobar con la experiencia.', c: 'viena', niv: 1, x: 'Es el principio de verificación del Círculo de Viena (positivismo lógico).' },
  { e: '🦢', q: 'Mil cisnes blancos no prueban que todos lo sean; un solo cisne negro lo refuta.', c: 'popper', niv: 1, x: 'La asimetría entre verificar y refutar: por eso Popper propone la falsabilidad.' },
  { e: '🎯', q: 'Una teoría es científica si se puede imaginar una observación que la desmienta.', c: 'popper', niv: 1, x: 'Es la falsabilidad, el criterio de demarcación de Popper.' },
  { e: '🔄', q: 'La ciencia pasa por ciencia normal, anomalías, crisis y revoluciones.', c: 'kuhn', niv: 1, x: 'Es el ciclo de La estructura de las revoluciones científicas (1962).' },
  { e: '🦆', q: 'Después de una revolución, los científicos ven el mundo de otra manera, como el dibujo del pato-conejo.', c: 'kuhn', niv: 1, x: 'Cambiar de paradigma es como un cambio de percepción.' },
  { e: '🧱', q: 'Hay un núcleo duro que no se toca y un cinturón protector que se ajusta cuando llegan datos contrarios.', c: 'lakatos', niv: 1, x: 'Es la estructura de un programa de investigación.' },
  { e: '📈', q: 'Un programa es progresivo si predice hechos nuevos; degenerativo si solo se justifica después.', c: 'lakatos', niv: 1, x: 'Es el criterio de Lakatos para elegir entre programas.' },
  { e: '🎭', q: '«Todo vale»: ninguna regla metodológica fija garantiza el progreso.', c: 'feyerabend', niv: 1, x: 'Es el anarquismo epistemológico del Tratado contra el método (1975).' },
  { e: '🔭', q: 'Galileo defendió a Copérnico con retórica y propaganda cuando la evidencia no lo favorecía: si hubiera seguido «el método», la ciencia moderna no habría nacido.', c: 'feyerabend', niv: 2, x: 'Es el ejemplo histórico de Feyerabend contra el método único.' },
  { e: '🕸️', q: 'Complexus: lo que está tejido junto.', c: 'morin', niv: 1, x: 'Es la raíz de «complejidad» en el pensamiento complejo.' },
  { e: '✂️', q: 'La ciencia clásica simplificó con disyunción, reducción y abstracción.', c: 'morin', niv: 1, x: 'Son las tres operaciones del paradigma de simplificación.' },
  { e: '📚', q: 'Los siete saberes necesarios para la educación del futuro, por encargo de la UNESCO.', c: 'morin', niv: 1, x: 'Morin (1999).' },
  { e: '🏫', q: 'Los campos formativos y los ejes articuladores de la NEM buscan superar la fragmentación del conocimiento.', c: 'morin', niv: 2, x: 'Es la influencia de Morin en la Nueva Escuela Mexicana.' },
  { e: '🌐', q: 'La sociedad produce a los individuos y los individuos producen la sociedad.', c: 'morin', niv: 2, x: 'Es el principio de recursividad organizacional.' },
  { e: '🧩', q: 'Cada alumno lleva en sí la cultura de su comunidad: el todo está en la parte.', c: 'morin', niv: 2, x: 'Es el principio hologramático.' },
  { e: '⚖️', q: 'Un salón demasiado ordenado no aprende y uno en caos tampoco: orden y desorden se necesitan.', c: 'morin', niv: 2, x: 'Es el principio dialógico.' },
  { e: '🌱', q: 'Es bueno que proliferen teorías alternativas, aunque contradigan lo establecido.', c: 'feyerabend', niv: 2, x: 'La proliferación de teorías permite ver los puntos débiles de la dominante.' },
  { e: '🗳️', q: 'En una sociedad libre, los ciudadanos deberían decidir qué tradiciones enseñar; la ciencia es una más.', c: 'feyerabend', niv: 2, x: 'Feyerabend criticó que la ciencia ocupara el lugar de autoridad que tuvo la religión.' },
  { e: '🚫', q: 'Heurística negativa: lo que no se debe tocar; heurística positiva: qué problemas investigar.', c: 'lakatos', niv: 2, x: 'Cada programa de investigación tiene las dos.' },
  { e: '🤝', q: 'Quería un camino intermedio: aceptar que no se abandona una teoría a la primera refutación, pero que elegir entre teorías sea racional.', c: 'lakatos', niv: 2, x: 'Lakatos, entre Popper y Kuhn.' },
  { e: '🍎', q: 'El constructivismo: su núcleo es que el conocimiento se construye; si una estrategia falla, se ajusta el andamiaje.', c: 'lakatos', niv: 2, x: 'Es el ejemplo del compendio para el aula mexicana.' },
  { e: '👥', q: 'La comunidad científica decide, no sin resistencia, cambiar de paradigma.', c: 'kuhn', niv: 2, x: 'Para Kuhn, la comunidad es decisiva.' },
  { e: '📏', q: 'Dos paradigmas no se pueden comparar con una medida común.', c: 'kuhn', niv: 2, x: 'Es la inconmensurabilidad.' },
  { e: '🌘', q: 'El eclipse de 1919 pudo desmentir a Einstein y no lo hizo: su teoría quedó corroborada.', c: 'popper', niv: 2, x: 'Popper admiraba que Einstein se arriesgara a una predicción que podía fallar.' },
  { e: '🔮', q: 'La astrología y el psicoanálisis lo explican todo… y por eso no son ciencia.', c: 'popper', niv: 2, x: 'Una teoría que nada puede refutar no es científica.' },
  { e: '🧪', q: 'De muchos casos observados se generaliza una ley (inducción).', c: 'viena', niv: 2, x: 'Así entendía el avance de la ciencia el positivismo lógico, hasta chocar con el problema de la inducción.' },
  { e: '📜', q: 'La concepción científica del mundo (1929): solo son significativas las afirmaciones verificables o lógicamente verdaderas.', c: 'viena', niv: 2, x: 'Es el manifiesto del Círculo de Viena.' },
];
// ¿Qué obstáculo es? (Mar 10 nov) · los obstáculos epistemológicos de Bachelard (5.1)
export const OBSTACULOS = [['experiencia', 'Experiencia primera', '#C0503F'], ['generalizacion', 'Generalización apresurada', '#E07B39'], ['verbal', 'Obstáculo verbal', '#2E6FA8'], ['unitario', 'Conocimiento unitario y pragmático', '#3F7A4F'], ['sustancialista', 'Sustancialista', '#8E5BA8']];
export const QUE_OBSTACULO = [
  { e: '👀', q: '«Se ve que el Sol gira alrededor de la Tierra: sale por un lado y se mete por el otro.»', c: 'experiencia', niv: 1, x: 'Confiar sin crítica en la primera impresión de los sentidos.' },
  { e: '🌡️', q: '«El metal está más frío que la madera: tócalo.» (Están a la misma temperatura.)', c: 'experiencia', niv: 1, x: 'La sensación engaña: el metal conduce mejor el calor. Es una idea previa típica de los alumnos.' },
  { e: '🙋', q: '«Este alumno se ve distraído, seguro no le interesa la clase.»', c: 'experiencia', niv: 2, x: 'Juzgar por la primera impresión, sin indagar.' },
  { e: '🧒', q: '«Dos alumnos de esa colonia reprobaron: los de esa colonia no estudian.»', c: 'generalizacion', niv: 1, x: 'Sacar una conclusión general de pocos casos.' },
  { e: '📱', q: '«Mi sobrino usa mucho el celular y saca malas calificaciones: el celular baja el rendimiento de todos.»', c: 'generalizacion', niv: 1, x: 'Un caso no basta para una ley general.' },
  { e: '🏫', q: '«Probé los proyectos con un grupo y no funcionó: los proyectos no sirven.»', c: 'generalizacion', niv: 2, x: 'Generalizar a partir de una sola experiencia.' },
  { e: '🏷️', q: '«No aprende porque tiene TDAH.» (Y con eso se da por explicado todo.)', c: 'verbal', niv: 1, x: 'Creer que se explica algo solo por ponerle nombre; la etiqueta no explica qué le pasa ni qué hacer.' },
  { e: '🧲', q: '«El imán atrae porque tiene fuerza magnética.»', c: 'verbal', niv: 1, x: 'El nombre se vuelve explicación: no dice nada nuevo.' },
  { e: '💬', q: '«Ese alumno es así por su personalidad.»', c: 'verbal', niv: 2, x: 'La palabra «personalidad» parece explicar, pero solo nombra.' },
  { e: '🔑', q: '«Todo se explica por la motivación: si el alumno quiere, aprende.»', c: 'unitario', niv: 1, x: 'Querer explicarlo todo con un solo principio.' },
  { e: '🛠️', q: '«Si una técnica funciona, no importa por qué funciona.»', c: 'unitario', niv: 2, x: 'Valorar el conocimiento solo por su utilidad inmediata.' },
  { e: '🧬', q: '«Todo es genética: el que nace inteligente, aprende.»', c: 'unitario', niv: 2, x: 'Un solo principio para explicarlo todo (y además, la plasticidad lo desmiente).' },
  { e: '✨', q: '«Hay niños que tienen “el don” para las matemáticas.»', c: 'sustancialista', niv: 1, x: 'Atribuir una cualidad oculta que estaría «dentro» de la persona.' },
  { e: '🪨', q: '«La piedra cae porque tiene “pesadez”.»', c: 'sustancialista', niv: 1, x: 'Una cualidad oculta en la cosa, como en la física antigua.' },
  { e: '💎', q: '«Esa escuela tiene algo especial: ahí los alumnos salen buenos.»', c: 'sustancialista', niv: 2, x: 'Una esencia misteriosa en lugar de buscar qué prácticas lo explican.' },
  { e: '🔥', q: '«La madera se quema porque tiene fuego dentro.»', c: 'sustancialista', niv: 2, x: 'Es como el viejo «flogisto»: una sustancia oculta.' },
];
// ¿Neuromito o evidencia? (Mar 17 nov) · Tema 7
export const NEURO_OP = [['M', 'Neuromito', '#C0503F'], ['E', 'Con evidencia', '#3F7A4F']];
export const NEUROMITOS = [
  { e: '💯', q: 'Solo usamos el 10 % del cerebro.', c: 'M', niv: 1, x: 'Usamos prácticamente todo el cerebro; distintas zonas se activan según la tarea.' },
  { e: '🎨', q: 'Hay personas de hemisferio izquierdo y personas de hemisferio derecho.', c: 'M', niv: 1, x: 'Los hemisferios trabajan juntos; el mito salió de los estudios de Sperry mal interpretados.' },
  { e: '👁️', q: 'Se aprende mejor si se enseña según el estilo: visual, auditivo o kinestésico.', c: 'M', niv: 1, x: 'No hay evidencia (Pashler et al., 2008). Sí ayuda presentar la información en varios formatos a todos.' },
  { e: '🤸', q: 'La «gimnasia cerebral» conecta los dos hemisferios.', c: 'M', niv: 1, x: 'No hay evidencia de esos efectos; la actividad física en general sí favorece la salud.' },
  { e: '🎻', q: 'Escuchar a Mozart hace más inteligentes a los niños.', c: 'M', niv: 1, x: 'Fue un efecto pequeño y pasajero que no se ha confirmado de manera consistente.' },
  { e: '👶', q: 'Todo se juega antes de los tres años.', c: 'M', niv: 1, x: 'Hay periodos sensibles, pero la plasticidad dura toda la vida.' },
  { e: '🍬', q: 'El azúcar provoca hiperactividad.', c: 'M', niv: 2, x: 'Los estudios controlados no han encontrado ese efecto.' },
  { e: '🦎', q: 'Tenemos un cerebro reptiliano, uno límbico y uno racional superpuestos.', c: 'M', niv: 2, x: 'El cerebro triuno de MacLean es una simplificación que la neurociencia actual no sostiene.' },
  { e: '🔁', q: 'El cerebro cambia sus conexiones con la experiencia toda la vida.', c: 'E', niv: 1, x: 'Es la plasticidad cerebral: nadie está condenado por su cerebro.' },
  { e: '😴', q: 'Dormir es necesario para consolidar lo aprendido.', c: 'E', niv: 1, x: 'Durante el sueño el cerebro reactiva y reorganiza lo aprendido.' },
  { e: '📝', q: 'Intentar recordar con preguntas fortalece la memoria más que releer.', c: 'E', niv: 1, x: 'Es la práctica de recuperación o efecto de prueba (Roediger y Karpicke, 2006).' },
  { e: '📅', q: 'Estudiar en varias sesiones es mejor que todo la noche antes del examen.', c: 'E', niv: 1, x: 'Es la práctica espaciada, de utilidad alta en la revisión de Dunlosky et al. (2013).' },
  { e: '❤️', q: 'La emoción forma parte del aprendizaje: aprendemos lo que nos importa.', c: 'E', niv: 1, x: 'Immordino-Yang y Damasio: pensar y sentir no se separan.' },
  { e: '🔗', q: 'Las neuronas que se activan juntas tienden a conectarse.', c: 'E', niv: 2, x: 'Es la propuesta de Donald Hebb (1949), base de la plasticidad.' },
  { e: '❓', q: 'La curiosidad prepara al cerebro para aprender mejor.', c: 'E', niv: 2, x: 'Por eso funciona abrir una clase con una pregunta (las murallas de Campeche).' },
  { e: '😰', q: 'El estrés intenso y prolongado afecta la memoria y el aprendizaje.', c: 'E', niv: 2, x: 'Un poco de tensión moviliza, pero el estrés crónico perjudica.' },
  { e: '🧑‍🎓', q: 'La corteza prefrontal termina de madurar después de la adolescencia.', c: 'E', niv: 2, x: 'El cerebro adolescente está en plena reorganización.' },
  { e: '🖍️', q: 'Releer y subrayar son las técnicas de estudio más eficaces.', c: 'M', niv: 2, x: 'Son las más usadas, pero resultaron de baja utilidad en la revisión de Dunlosky et al. (2013).' },
  { e: '❌', q: 'El error es información: el cerebro aprende de la diferencia entre lo que esperaba y lo que pasó.', c: 'E', niv: 2, x: 'Es la retroalimentación del error, uno de los cuatro pilares de Dehaene.' },
  { e: '🔀', q: 'Alternar tipos de problemas ayuda a distinguir cuándo usar cada estrategia.', c: 'E', niv: 2, x: 'Es la práctica intercalada.' },
];

// =====================================================================================
// SESIONES 8 Y 9 · Temas 8, 9 y 10 (para el Examen Final)
// =====================================================================================

// ---------- 🔭 Un caso, tres miradas (Mar 24 nov · Temas 8 y 9). En equipo, con sorteo de caso.

// ---------- 📑 Ficha APA: economía y educación (Mar 24 nov · 9.3). Individual. Es la tarea del programa.

// ---------- 🏫 La NEM con evidencia (Lun 30 nov · 10.1 a 10.3). En equipo, con sorteo de elemento.

// ---------- 🧭 Mi respuesta a la pregunta guía (Lun 30 nov · 10.4). Individual. Alimenta la pregunta 18 y el ensayo.

// ---------- 🎮 ¿Desde qué paradigma se orienta? (Mar 24 nov · Tema 8 y 9.3). Usa PARADIGMAS_OP.par.
export const QUE_ORIENTA = [
  { e: '🧪', q: 'Un test vocacional mide tus aptitudes e intereses y te recomienda la carrera que «mejor se ajusta» a tus rasgos.', c: 'P', niv: 1, x: 'Es el modelo de rasgos y factores de Parsons (1909): rasgos medibles, instrumentos estandarizados y una respuesta correcta.' },
  { e: '📖', q: 'La orientadora le pide al alumno que cuente su historia y qué quiere construir con su vida.', c: 'I', niv: 1, x: 'Comprender los significados que la persona da a su historia: relato de vida y acompañamiento del proyecto de vida.' },
  { e: '🚧', q: 'La maestra de apoyo revisa qué hay en la escuela que impide aprender a una alumna con baja visión.', c: 'S', niv: 1, x: 'Barreras para el aprendizaje y la participación (Booth y Ainscow, 2000): el problema deja de ubicarse solo en la alumna.' },
  { e: '📊', q: 'Se ordena a los alumnos por su puntaje en una prueba para decidir quién «sirve» para el bachillerato general.', c: 'P', niv: 1, x: 'Medir rasgos estables para predecir. El riesgo de esta mirada: confundir un momento con un destino.' },
  { e: '🏘️', q: 'El departamento de orientación trabaja con la comunidad para que las chicas de la colonia no dejen la secundaria por cuidar a sus hermanos.', c: 'S', niv: 1, x: 'Intervención social: analizar las desigualdades del entorno (aquí, de género) y transformarlas.' },
  { e: '🎙️', q: 'Entrevistas a profundidad para entender por qué un alumno dice que «la escuela no es para él».', c: 'I', niv: 1, x: 'Busca el sentido que el alumno da a su experiencia: tradición comprensiva.' },
  { e: '💰', q: 'Calcular cuánto aumenta el salario por cada año más de escolaridad.', c: 'P', niv: 1, x: 'Capital humano (Schultz, 1961; Becker, 1964): la evidencia son los ingresos y el método, la estadística. Paradigma positivista (9.3).' },
  { e: '🎓', q: 'Mostrar que la escuela premia el capital cultural de las clases privilegiadas y lo hace pasar por mérito personal.', c: 'S', niv: 1, x: 'Teoría de la reproducción de Bourdieu y Passeron (1970): mirada sociocrítica (9.3).' },
  { e: '🩺', q: 'Cuando un alumno no aprende, se busca qué le falta, se le clasifica y se le atiende fuera del aula regular.', c: 'P', niv: 2, x: 'Es el modelo del déficit: diagnosticar y clasificar ubica el problema solo en el individuo.' },
  { e: '🧭', q: 'Acompañar a una alumna a imaginar varias trayectorias posibles y a darles sentido como una historia que ella va escribiendo.', c: 'I', niv: 2, x: 'Super y los enfoques constructivistas: la carrera como una historia que la persona escribe e interpreta.' },
  { e: '📋', q: 'El orientador aplica una batería de cuestionarios estandarizados de personalidad e intereses y entrega un reporte con su recomendación.', c: 'P', niv: 2, x: 'El orientador como experto que diagnostica y recomienda: base positivista.' },
  { e: '✊', q: 'Un taller de tutoría ayuda al grupo a reconocer y cuestionar los estereotipos de género al elegir carrera.', c: 'S', niv: 2, x: 'Conocer para transformar una desigualdad: tradición sociocrítica.' },
  { e: '🪞', q: 'Un alumno escribe su autobiografía escolar y el tutor la comenta con él para comprender su trayectoria.', c: 'I', niv: 2, x: 'Relato de vida: comprensión de significados.' },
  { e: '♿', q: 'Ajustar los materiales, el pizarrón y el lugar en el salón en vez de etiquetar al alumno.', c: 'S', niv: 2, x: 'Identificar barreras y diseñar ajustes: base de la educación inclusiva (Ley General de Educación, 2019).' },
  { e: '📈', q: 'Predecir quién terminará la universidad a partir del puntaje del examen de admisión.', c: 'P', niv: 2, x: 'Explicar y predecir con variables medibles: tradición positivista.' },
  { e: '🔍', q: 'Estudiar cómo influyen la familia, la economía y el género en las decisiones de jóvenes rurales, para proponer cambios en las políticas.', c: 'S', niv: 2, x: 'Las decisiones vocacionales como fenómeno sistémico y desigual, con intención de transformar.' },
];

// ---------- 🎮 ¿De dónde viene esta idea de la NEM? (Lun 30 nov · 10.2)
export const FUENTES_NEM = [['complejo', 'Pensamiento complejo (Morin)', '#8E5BA8'], ['saberes', 'Diálogo de saberes (Freire, Sousa Santos)', '#3F7A4F'], ['critico', 'Paradigma sociocrítico (Freire, Habermas)', '#A63D2F'], ['investigador', 'Docente investigador (Stenhouse, Schön)', '#2E5E8C'], ['inclusion', 'Barreras e inclusión (Booth y Ainscow)', '#C98A2C']];
export const DE_DONDE_NEM = [
  { e: '🧩', q: 'Organizar el currículo en cuatro campos formativos en lugar de asignaturas aisladas.', c: 'complejo', niv: 1, x: 'Responde a la crítica de Morin a la fragmentación del conocimiento (tabla de 10.2).' },
  { e: '🌐', q: 'Siete ejes articuladores que atraviesan todos los campos.', c: 'complejo', niv: 1, x: 'Unir lo que estaba separado: «tejer junto» (complexus).' },
  { e: '💧', q: 'Estudiar la contaminación del agua de la colonia con lenguaje, ciencia, ética, historia y acción comunitaria a la vez.', c: 'complejo', niv: 2, x: 'Un problema real no se presenta dividido en materias: es el ejemplo del compendio (10.2).' },
  { e: '🌽', q: 'Reconocer en la escuela los saberes de los pueblos originarios y afromexicanos.', c: 'saberes', niv: 1, x: 'Ecología de saberes de Boaventura de Sousa Santos (Tema 6).' },
  { e: '🗣️', q: 'La interculturalidad crítica: diálogo entre culturas que reconoce las desigualdades de poder entre ellas.', c: 'saberes', niv: 1, x: 'Dimensión dialógica (Tema 5) y epistemologías del Sur.' },
  { e: '👵', q: 'Invitar a una partera de la comunidad a dialogar con el grupo junto con lo que dice la ciencia sobre el embarazo.', c: 'saberes', niv: 2, x: 'Diálogo de saberes con rigor: ni desprecio ni relativismo ingenuo (Tema 6).' },
  { e: '🏘️', q: 'La comunidad como núcleo integrador de la escuela.', c: 'critico', niv: 1, x: 'Paradigma sociocrítico y pensamiento sistémico: Habermas y Bertalanffy (tabla de 10.2).' },
  { e: '✊', q: 'La idea de que la educación debe transformar la realidad y no solo adaptarse a ella.', c: 'critico', niv: 1, x: 'Tradición sociocrítica y pedagogía de Paulo Freire.' },
  { e: '🏦', q: 'La educación no como depósito de contenidos, sino como proceso dialógico ligado a la vida de la comunidad.', c: 'critico', niv: 2, x: 'Es la crítica de Freire a la educación bancaria.' },
  { e: '📝', q: 'El colectivo docente elabora su programa analítico a partir de un diagnóstico de su escuela.', c: 'investigador', niv: 1, x: 'Codiseño: el programa analítico es un acto epistemológico (Stenhouse, Elliott, Carr y Kemmis).' },
  { e: '🧑‍🏫', q: 'Reconocer al magisterio como profesional que toma decisiones, no como técnico que aplica programas.', c: 'investigador', niv: 1, x: 'Autonomía profesional: Stenhouse y Schön (Tema 6).' },
  { e: '🔄', q: 'Diagnosticar, planificar, actuar, observar y reflexionar durante el ciclo escolar para ajustar los proyectos.', c: 'investigador', niv: 2, x: 'Es un ciclo de investigación-acción, como en el caso de la secundaria técnica del compendio (10.2).' },
  { e: '♿', q: 'El eje articulador «Inclusión».', c: 'inclusion', niv: 1, x: 'Barreras para el aprendizaje y la participación (Booth y Ainscow, Tema 8).' },
  { e: '🚪', q: 'Que la escuela regular haga ajustes para que todos aprendan, en vez de enviar a otros espacios a los que no encajan.', c: 'inclusion', niv: 2, x: 'Educación inclusiva de la Ley General de Educación (2019).' },
];

// ---------- ⚡ Arena de repaso del Examen Final: sale del banco del Examen Final (bloque 2 y Temas 8 a 10; la primera opción es la correcta).


// ============================================ Métodos de la investigación aplicado a la gastronomía · semana 1
export const ES_INV_OP = [['S', 'Ya es investigar', '#3F7A4F'], ['N', 'Todavía no', '#C0503F']];
export const ES_INVESTIGAR = [
  { e: '📋', q: 'Una estudiante aplica el mismo cuestionario a 120 comensales de cinco fondas para saber qué platillo piden más y por qué.', c: 'S', niv: 1, x: 'Tiene una pregunta, un procedimiento ordenado y datos recogidos de la realidad: es investigar.' },
  { e: '📱', q: 'Un estudiante ve tres videos de TikTok sobre el mejor ceviche y escribe cuál le gustó más.', c: 'N', niv: 1, x: 'Es una opinión con fuentes poco confiables y sin un procedimiento: todavía no es investigar.' },
  { e: '🍲', q: 'Un chef prueba su salsa y decide que le falta sal.', c: 'N', niv: 1, x: 'Es experiencia y juicio profesional, muy valiosos, pero no un proceso sistemático para generar conocimiento.' },
  { e: '🗣️', q: 'Un estudiante entrevista a ocho cocineras tradicionales de Campeche con una guía de preguntas y analiza qué tienen en común sus relatos.', c: 'S', niv: 1, x: 'Pregunta clara, técnica definida y análisis ordenado de lo que dijeron: es investigar (enfoque cualitativo).' },
  { e: '📖', q: 'Una alumna copia la definición de «gastronomía» de una página de internet para su tarea.', c: 'N', niv: 1, x: 'Buscar y copiar información no es investigar: no hay problema, ni método, ni datos propios.' },
  { e: '⚖️', q: 'Un restaurante registra durante un mes cuántos clientes devuelven el plato y en qué turno, para saber si el problema es de la cocina de la tarde.', c: 'S', niv: 1, x: 'Se parte de un problema, se recogen datos de forma sistemática y se analizan para responder: es investigar.' },
  { e: '💭', q: 'Dos amigos discuten si la cochinita campechana es mejor que la yucateca.', c: 'N', niv: 2, x: 'Es un debate de gustos. Se volvería investigación si se planteara una pregunta y se recogieran datos con un método.' },
  { e: '🧪', q: 'En el laboratorio de cocina, se preparan dos versiones de un pan con distinta harina y 30 personas califican cuál prefieren sin saber cuál es cuál.', c: 'S', niv: 2, x: 'Es un pequeño experimento: se controla lo que cambia, se mide la preferencia y se compara.' },
  { e: '📸', q: 'Una estudiante sube a redes sociales fotos de los platillos del mercado.', c: 'N', niv: 2, x: 'Documentar no basta: falta una pregunta de investigación y un análisis.' },
  { e: '📊', q: 'Un estudiante revisa las ventas de una cafetería de tres años para ver si los días de lluvia se vende más chocolate caliente.', c: 'S', niv: 2, x: 'Usa datos existentes con una pregunta precisa y los analiza: es investigar.' },
  { e: '🤔', q: 'Una chef tiene la corazonada de que a los clientes jóvenes no les gusta el picante.', c: 'N', niv: 2, x: 'Es una idea o una hipótesis posible. Para que sea investigación, hay que ponerla a prueba con datos.' },
  { e: '📚', q: 'Un estudiante lee cinco artículos científicos sobre el desperdicio de alimentos en restaurantes y compara lo que encontraron.', c: 'S', niv: 2, x: 'Una revisión sistemática de la literatura también es investigación: es la base del marco teórico.' },
];
export const ENFOQUE_OP = [['Q', 'Cuantitativo', '#2E6FA8'], ['L', 'Cualitativo', '#3F7A4F']];
export const QUE_ENFOQUE = [
  { e: '🔢', q: 'Mide con números y analiza con estadística.', c: 'Q', niv: 1, x: 'Medir y usar estadística es el sello del enfoque cuantitativo.' },
  { e: '💬', q: 'Busca comprender el significado que las personas dan a lo que viven.', c: 'L', niv: 1, x: 'Comprender significados desde la mirada de los participantes es propio del enfoque cualitativo.' },
  { e: '🧾', q: 'Encuesta a 300 clientes para saber qué porcentaje pagaría más por ingredientes orgánicos.', c: 'Q', niv: 1, x: 'Muchos casos, una pregunta cerrada y un porcentaje: cuantitativo.' },
  { e: '👵', q: 'Conversa a fondo con cinco abuelas sobre qué significa para ellas preparar el relleno negro en Día de Muertos.', c: 'L', niv: 1, x: 'Pocos casos, a profundidad, para entender significados: cualitativo.' },
  { e: '🎯', q: 'Plantea una hipótesis antes de recoger los datos y luego la pone a prueba.', c: 'Q', niv: 1, x: 'En el enfoque cuantitativo las hipótesis van antes y se prueban.' },
  { e: '🔄', q: 'Puede ajustar sus preguntas mientras recoge los datos.', c: 'L', niv: 1, x: 'El proceso cualitativo es flexible: va y viene entre los datos y las preguntas.' },
  { e: '📏', q: 'Busca que sus resultados se puedan generalizar a toda la población.', c: 'Q', niv: 2, x: 'Generalizar a partir de una muestra representativa es una meta cuantitativa.' },
  { e: '👀', q: 'Observa durante semanas la vida de una cocina de mercado y escribe notas de campo.', c: 'L', niv: 2, x: 'La observación prolongada con notas de campo es una técnica cualitativa.' },
  { e: '📈', q: 'Compara el tiempo promedio de servicio entre dos turnos de un restaurante.', c: 'Q', niv: 2, x: 'Comparar promedios es análisis cuantitativo.' },
  { e: '🧩', q: 'Su análisis organiza lo que dijeron los entrevistados en categorías y temas.', c: 'L', niv: 2, x: 'Codificar en categorías y temas es el análisis cualitativo.' },
  { e: '🪜', q: 'Sigue un proceso secuencial: no se brinca etapas.', c: 'Q', niv: 2, x: 'Sampieri describe el proceso cuantitativo como secuencial y probatorio.' },
  { e: '🌱', q: 'Va de lo particular a lo general: primero explora y luego propone ideas.', c: 'L', niv: 2, x: 'La lógica inductiva es propia del enfoque cualitativo.' },
];
export const RUTA_OP = [['Q', 'Cuantitativa', '#2E6FA8'], ['L', 'Cualitativa', '#3F7A4F'], ['M', 'Mixta', '#E07B39']];
export const EN_QUE_RUTA = [
  { e: '📋', q: 'Aplico un cuestionario con escala del uno al cinco a 150 clientes y saco promedios.', c: 'Q', niv: 1, x: 'Datos numéricos de muchos casos, analizados con estadística: ruta cuantitativa.' },
  { e: '🎙️', q: 'Entrevisté a cinco cocineras tradicionales y fui ajustando mis preguntas.', c: 'L', niv: 1, x: 'Pocos casos, a profundidad y con preguntas flexibles: ruta cualitativa.' },
  { e: '🔀', q: 'Primero encuesto a 200 comensales y después entrevisto a diez para entender por qué respondieron así.', c: 'M', niv: 1, x: 'Combina números y significados en un mismo estudio: ruta mixta (diseño explicativo secuencial).' },
  { e: '🧪', q: 'Comparo en una cata a ciegas dos recetas de marquesita y cuento cuántos prefieren cada una.', c: 'Q', niv: 1, x: 'Controla lo que cambia y cuenta preferencias: ruta cuantitativa.' },
  { e: '📓', q: 'Llevo una bitácora de campo de lo que observo en la cocina de una fonda durante un mes.', c: 'L', niv: 1, x: 'Observación prolongada con notas de campo: ruta cualitativa.' },
  { e: '🤝', q: 'Integro los porcentajes de la encuesta con las citas de las entrevistas para sacar conclusiones conjuntas.', c: 'M', niv: 1, x: 'Integrar los dos tipos de resultados es el paso propio de la ruta mixta.' },
  { e: '🎯', q: 'Pongo a prueba la hipótesis de que los clientes de la tarde gastan más.', c: 'Q', niv: 2, x: 'Probar una hipótesis con datos medibles: ruta cuantitativa.' },
  { e: '🌀', q: 'La inmersión inicial en el campo me hizo cambiar mi planteamiento.', c: 'L', niv: 2, x: 'La inmersión en el campo y el planteamiento que se ajusta son propios de la ruta cualitativa.' },
  { e: '⚖️', q: 'Al mismo tiempo recojo las ventas del mes y grabo conversaciones con los meseros, y al final comparo ambos resultados.', c: 'M', niv: 2, x: 'Recolección simultánea de datos numéricos y de texto: ruta mixta (diseño concurrente).' },
  { e: '🎲', q: 'Elijo a los participantes al azar para que representen a toda la población.', c: 'Q', niv: 2, x: 'La muestra probabilística busca representar: ruta cuantitativa.' },
  { e: '🔑', q: 'Escojo a los participantes que más información me pueden dar sobre el tema.', c: 'L', niv: 2, x: 'La muestra se elige por lo que cada caso aporta: ruta cualitativa.' },
  { e: '🏗️', q: 'Con lo que dijeron en los grupos de enfoque, construyo un cuestionario y lo aplico a 300 personas.', c: 'M', niv: 2, x: 'Primero cualitativo para explorar y luego cuantitativo para medir: ruta mixta (diseño exploratorio secuencial).' },
];
CUADROS['tres-rutas'] = {
  id: 'act-tres-rutas', ind: 'tarea-tres-rutas', clave: 'tresRutas',
  titulo: 'Cuadro comparativo de las tres rutas de la investigación', kicker: 'Programa ITES 1.1 · Complemento del docente: enfoque mixto', archivo: 'Cuadro_tres_rutas',
  ayuda: 'Escriban con sus palabras lo que vimos en clase y en el compendio (Hernández Sampieri et al., 2014, capítulo 1 y capítulo 17). La fila marcada <b>🔎 Investiga</b> pide un estudio real de gastronomía de cada ruta: búsquenlo en Redalyc, SciELO o Dialnet y anoten su referencia.',
  columnas: [['cuanti', 'Cuantitativa', '#2E6FA8'], ['cuali', 'Cualitativa', '#3F7A4F'], ['mixta', 'Mixta', '#E07B39']],
  filas: [
    ['para', 'Para qué sirve', '¿Qué busca: medir, comprender o las dos cosas?'],
    ['datos', 'Cómo son sus datos', '¿Números, palabras, imágenes, o ambos?'],
    ['proceso', 'Cómo es su proceso', '¿Secuencial, flexible, o combina?'],
    ['hipotesis', 'Las hipótesis', '¿Se plantean antes y se prueban, surgen durante el estudio…?'],
    ['muestra', 'La muestra', '¿Muchos casos representativos, pocos casos elegidos por lo que aportan…?'],
    ['analisis', 'Cómo analiza', '¿Estadística, categorías y temas, integración…?'],
    ['ejemplo', 'Un ejemplo de gastronomía', 'Inventen un estudio que usarían en esta ruta.'],
    ['real', 'Un estudio real', 'Título, autor y año de un estudio real de gastronomía de cada ruta.', true],
  ],
  respuestas: {
    para: ['Medir y probar hipótesis para explicar y generalizar.', 'Comprender a profundidad los significados y experiencias de las personas.', 'Obtener una visión más completa combinando medición y comprensión.'],
    datos: ['Numéricos, medibles.', 'Palabras, imágenes, observaciones.', 'Numéricos y de texto, en el mismo estudio.'],
    proceso: ['Secuencial y probatorio: no se brinca etapas.', 'Flexible y circular: va y viene entre datos y preguntas.', 'Combina ambas, al mismo tiempo o una después de la otra.'],
    hipotesis: ['Se plantean antes y se ponen a prueba.', 'No se prueban; pueden surgir durante el estudio.', 'Puede haberlas en su parte cuantitativa.'],
    muestra: ['Representativa, muchos casos, de preferencia al azar.', 'Pocos casos, elegidos por la información que aportan.', 'Combina los dos tipos de muestra.'],
    analisis: ['Estadístico: frecuencias, porcentajes, promedios.', 'Por categorías y temas a partir de lo que dijeron u observaron.', 'Analiza cada parte y luego integra los resultados.'],
    ejemplo: ['Encuestar a 200 clientes sobre su gasto promedio.', 'Entrevistar a cocineras tradicionales sobre el recado negro.', 'Encuestar y después entrevistar a algunos para entender sus respuestas.'],
    real: ['Respuesta abierta: una encuesta o un experimento con datos numéricos.', 'Respuesta abierta: entrevistas, etnografía o historias de vida.', 'Respuesta abierta: un estudio que combine encuesta y entrevistas.'],
  },
  ejemplo: { caso: '🍰 La repostería (ustedes escriban sobre otro tema de gastronomía)', celdas: {
    'para_cuanti': 'Saber qué porcentaje de clientes prefiere postres sin azúcar.',
    'para_cuali': 'Entender qué significa para una familia su receta de dulce de papaya.',
    'para_mixta': 'Medir cuántos prefieren un postre y entender por qué.',
    'datos_cuanti': 'Calificaciones del uno al diez que dan los clientes a un pastel.',
    'datos_cuali': 'Lo que cuenta una repostera sobre cómo aprendió el oficio.',
    'datos_mixta': 'Calificaciones de la cata y comentarios de los catadores.',
    'proceso_cuanti': 'Primero la hipótesis, luego la encuesta y al final el análisis, en ese orden.',
    'proceso_cuali': 'Empecé con una pregunta y la fui ajustando según lo que me contaban.',
    'proceso_mixta': 'Primero la encuesta y después las entrevistas para explicar los resultados.',
    'hipotesis_cuanti': '«Los clientes menores de treinta años prefieren el pastel de tres leches».',
    'hipotesis_cuali': 'No puse hipótesis: quería ver qué surgía de las entrevistas.',
    'hipotesis_mixta': 'Una hipótesis para la parte de la encuesta; ninguna para las entrevistas.',
    'muestra_cuanti': 'Cien clientes elegidos al azar de la lista de la pastelería.',
    'muestra_cuali': 'Cuatro reposteras con más de veinte años de experiencia.',
    'muestra_mixta': 'Cien clientes al azar y cuatro de ellos para entrevistar.',
    'analisis_cuanti': 'Saqué el porcentaje de cada postre y el promedio de calificación.',
    'analisis_cuali': 'Agrupé lo que dijeron en temas: la familia, la tradición, el negocio.',
    'analisis_mixta': 'Comparé los porcentajes con los temas de las entrevistas.',
    'ejemplo_cuanti': '¿Qué postre se vende más en las pastelerías del centro?',
    'ejemplo_cuali': '¿Cómo viven las reposteras tradicionales el cambio a la venta por redes?',
    'ejemplo_mixta': '¿Qué postre prefieren y qué los hace elegirlo?',
    'real_cuanti': '(Su referencia real va aquí, con autor, año y título.)',
    'real_cuali': '(Su referencia real va aquí, con autor, año y título.)',
    'real_mixta': '(Su referencia real va aquí, con autor, año y título.)',
  } },
};


// ============================================ Semana 2 · Metodología aplicada a la gastronomía
export const ETAPA_OP = [['1', '1 · Idea', '#8E5BA8'], ['2', '2 · Planteamiento', '#2E6FA8'], ['3', '3 · Literatura', '#2BA3A0'], ['4', '4 · Alcance', '#3F7A4F'], ['5', '5 · Hipótesis', '#C98A2C'], ['6', '6 · Diseño', '#E07B39'], ['7', '7 · Muestra', '#C0503F'], ['8', '8 · Datos', '#A63D2F'], ['9', '9 · Análisis', '#5B6B86'], ['10', '10 · Reporte', '#16213A']];
export const QUE_ETAPA = [
  { e: '💡', q: 'En tus prácticas notas que en el restaurante se tira mucho arroz y te preguntas por qué.', c: '1', niv: 1, x: 'Surge una idea, todavía vaga: etapa uno, la idea.' },
  { e: '🎯', q: 'Escribes tu objetivo general: «Determinar cuánto arroz se desperdicia en cinco cocinas económicas».', c: '2', niv: 1, x: 'Los objetivos son parte del planteamiento del problema: etapa dos.' },
  { e: '📚', q: 'Buscas en Redalyc y SciELO estudios sobre desperdicio de comida en restaurantes.', c: '3', niv: 1, x: 'Revisar lo que ya se sabe es la etapa tres: revisión de la literatura y marco teórico.' },
  { e: '🔮', q: 'Escribes: «Los días con más clientes se desperdicia menos arroz».', c: '5', niv: 1, x: 'Es una afirmación que pondrás a prueba: etapa cinco, la hipótesis.' },
  { e: '👥', q: 'Decides encuestar a 150 clientes elegidos al azar.', c: '7', niv: 1, x: 'Definir a quiénes y a cuántos estudiarás es la etapa siete: la muestra.' },
  { e: '📋', q: 'Aplicas tu cuestionario en las cocinas durante las vacaciones.', c: '8', niv: 1, x: 'Aplicar el instrumento es la etapa ocho: recolección de los datos.' },
  { e: '📊', q: 'Pasas las respuestas a una hoja de cálculo y sacas porcentajes y promedios.', c: '9', niv: 1, x: 'Procesar los números es la etapa nueve: análisis de los datos.' },
  { e: '📝', q: 'Redactas tus conclusiones y las presentas a los dueños de las cocinas.', c: '10', niv: 1, x: 'Comunicar los resultados es la etapa diez: el reporte.' },
  { e: '🔭', q: 'Decides que tu estudio solo va a describir cuánto se desperdicia, sin buscar causas.', c: '4', niv: 2, x: 'Decidir hasta dónde llega el estudio es la etapa cuatro: el alcance.' },
  { e: '🧭', q: 'Decides que vas a medir una sola vez, sin manipular nada, en un mes normal de trabajo.', c: '6', niv: 2, x: 'Elegir cómo vas a estudiar el problema es la etapa seis: el diseño.' },
  { e: '⚖️', q: 'Explicas por qué conviene estudiar el desperdicio y a quién beneficia.', c: '2', niv: 2, x: 'La justificación es parte del planteamiento del problema: etapa dos.' },
  { e: '🗂️', q: 'Organizas en un índice lo que dicen los autores sobre la merma en cocinas.', c: '3', niv: 2, x: 'Construir el marco teórico es parte de la etapa tres.' },
  { e: '🎲', q: 'Calculas cuántos clientes necesitas para que tus resultados representen a todos.', c: '7', niv: 2, x: 'El tamaño de la muestra se decide en la etapa siete.' },
  { e: '🔗', q: 'Revisas si el número de clientes del día se relaciona con el arroz que se tira.', c: '9', niv: 2, x: 'Probar relaciones con tus datos es parte del análisis: etapa nueve.' },
];

export const FUENTE_IDEA_OP = [['exp', 'Experiencia propia', '#C0503F'], ['esc', 'Materiales escritos', '#2E6FA8'], ['con', 'Conversación', '#3F7A4F'], ['obs', 'Observación', '#E07B39'], ['teo', 'Teorías o estudios', '#8E5BA8'], ['int', 'Intuición o creencia', '#C98A2C']];
export const DE_DONDE_IDEA = [
  { e: '👨‍🍳', q: 'Trabajaste un verano en un hotel y te quedó la duda de por qué el bufé de desayuno tenía tanta merma.', c: 'exp', niv: 1, x: 'Nace de algo que viviste tú mismo: experiencia propia.' },
  { e: '📰', q: 'Leíste una nota del periódico sobre el cierre de fondas en el centro y quisiste saber las causas.', c: 'esc', niv: 1, x: 'Un periódico es un material escrito, igual que libros, revistas o artículos.' },
  { e: '💬', q: 'Un cliente te comentó que ya no encuentra pan de cazón «como el de antes».', c: 'con', niv: 1, x: 'Surgió de una plática: conversación.' },
  { e: '👀', q: 'Cada tarde ves que en la cafetería de la esquina hay fila solo entre las cinco y las seis.', c: 'obs', niv: 1, x: 'Surgió de mirar con atención lo que pasa a tu alrededor: observación.' },
  { e: '🔬', q: 'Un artículo de Redalyc encontró que el color del plato cambia cómo se percibe el sabor, y quieres probarlo en Campeche.', c: 'teo', niv: 1, x: 'Parte de un descubrimiento de otra investigación: teorías o estudios.' },
  { e: '🤔', q: 'Tienes la corazonada de que los turistas prefieren los platillos menos picantes.', c: 'int', niv: 1, x: 'Es una intuición: vale como punto de partida, siempre que la pongas a prueba con datos.' },
  { e: '📖', q: 'En una tesis de la biblioteca leíste sobre la cocina de los mercados de Mérida y te preguntaste si en Campeche pasa lo mismo.', c: 'esc', niv: 2, x: 'Una tesis es un material escrito; además, llevar un estudio a otro lugar lo vuelve novedoso.' },
  { e: '🧑‍🏫', q: 'Tu maestra de costos mencionó en clase que pocas cocinas económicas llevan registro de su merma.', c: 'con', niv: 2, x: 'La idea llegó de lo que alguien te dijo: conversación.' },
  { e: '🏪', q: 'En tus prácticas en una panadería familiar notaste que los sábados se acaba el pan dulce antes del mediodía.', c: 'exp', niv: 2, x: 'Lo viviste en tu práctica profesional: experiencia propia.' },
  { e: '📐', q: 'La teoría de la calidad en el servicio dice que la puntualidad influye en la satisfacción, y quieres comprobarlo en marisquerías.', c: 'teo', niv: 2, x: 'Parte de una teoría ya propuesta: teorías o estudios.' },
  { e: '🙏', q: 'Crees que la comida hecha en casa siempre sabe mejor que la de restaurante.', c: 'int', niv: 2, x: 'Es una creencia. Se vuelve idea de investigación si la conviertes en algo que se pueda probar.' },
  { e: '🛒', q: 'Recorriendo el mercado viste que cada vez hay más puestos de comida vegana.', c: 'obs', niv: 2, x: 'Lo notaste al observar tu entorno: observación.' },
];

export const BUENA_IDEA_OP = [['B', 'Buena idea', '#3F7A4F'], ['A', 'Demasiado amplia', '#E07B39'], ['V', 'No es viable', '#C0503F'], ['I', 'Todavía no es investigable', '#8E5BA8']];
export const BUENA_IDEA = [
  { e: '🌎', q: 'La gastronomía mexicana.', c: 'A', niv: 1, x: 'Es un tema enorme: no cabe ni en diez tesis. Hay que pasarlo por el embudo.' },
  { e: '🍚', q: 'Cuánto arroz cocido se desperdicia en cinco cocinas económicas del centro de Campeche durante febrero.', c: 'B', niv: 1, x: 'Precisa qué, dónde y cuándo, y se puede medir en un cuatrimestre.' },
  { e: '✈️', q: 'Comparar la cocina de todos los restaurantes de Europa y América.', c: 'V', niv: 1, x: 'Con el tiempo y el dinero de un estudiante, no se puede hacer: no es viable.' },
  { e: '😋', q: 'Demostrar que la cochinita campechana es la más rica del mundo.', c: 'I', niv: 1, x: 'Es un juicio de gusto, no una pregunta que se responda con datos. Se podría investigar, por ejemplo, qué cochinita prefieren los comensales en una cata.' },
  { e: '⏱️', q: 'Si el tiempo de espera se relaciona con la calificación del servicio en tres marisquerías del malecón.', c: 'B', niv: 1, x: 'Tiene variables medibles, un lugar concreto y se puede hacer con permiso de los dueños.' },
  { e: '🍽️', q: 'Los restaurantes.', c: 'A', niv: 1, x: 'No dice qué de los restaurantes, ni cuáles, ni dónde: demasiado amplio.' },
  { e: '🔐', q: 'Analizar las recetas secretas de una cadena internacional de comida rápida.', c: 'V', niv: 2, x: 'No tendrías acceso a esa información: sin acceso, el estudio no es viable.' },
  { e: '🌮', q: 'Los hábitos alimenticios de los mexicanos en el siglo veintiuno.', c: 'A', niv: 2, x: 'Demasiadas personas y demasiado tiempo: hay que precisar con quiénes, dónde y cuándo.' },
  { e: '👻', q: 'Si la comida sabe mejor cuando se cocina con buena energía.', c: 'I', niv: 2, x: 'Así planteado no se puede observar ni medir. Habría que convertirlo en algo que se pueda probar con datos.' },
  { e: '🥖', q: 'Qué pan dulce prefieren los clientes de una panadería de San Román, según una encuesta de dos semanas.', c: 'B', niv: 2, x: 'Delimitada, medible y posible con los recursos de un estudiante.' },
  { e: '🧬', q: 'Analizar en un laboratorio genético el ADN del chile habanero de toda la península.', c: 'V', niv: 2, x: 'Requiere equipo, dinero y conocimientos que no están a tu alcance este cuatrimestre.' },
  { e: '💭', q: 'Qué opino yo de la comida rápida.', c: 'I', niv: 2, x: 'Tu opinión no necesita investigación. Investigable sería, por ejemplo, cuántas veces a la semana comen comida rápida los estudiantes del ITES.' },
];

export const DELIM_OP = [['A', 'Todavía amplio', '#E07B39'], ['D', 'Ya delimitado', '#3F7A4F']];
export const AMPLIO_DELIMITADO = [
  { e: '🍤', q: 'Los mariscos en México.', c: 'A', niv: 1, x: 'No dice qué de los mariscos, ni con quiénes, ni cuándo.' },
  { e: '☕', q: 'El gasto promedio de los clientes de tres cafeterías del centro de Campeche en enero de 2027.', c: 'D', niv: 1, x: 'Dice qué, con quiénes, dónde y cuándo.' },
  { e: '🍰', q: 'La repostería.', c: 'A', niv: 1, x: 'Un tema enorme: hay que cerrarlo.' },
  { e: '🥗', q: 'La preferencia por platillos veganos entre estudiantes de gastronomía del ITES en el cuatrimestre 27-2.', c: 'D', niv: 1, x: 'Qué, con quiénes, dónde y cuándo están claros.' },
  { e: '🏨', q: 'El servicio en los hoteles.', c: 'A', niv: 1, x: 'No precisa qué aspecto del servicio, qué hoteles ni cuándo.' },
  { e: '🐟', q: 'El desperdicio de pescado en cuatro marisquerías del malecón durante la temporada de Cuaresma de 2027.', c: 'D', niv: 1, x: 'Está delimitado: se puede planear cómo estudiarlo.' },
  { e: '🌶️', q: 'El uso del chile en la cocina campechana.', c: 'A', niv: 2, x: 'Suena concreto, pero sigue siendo amplio: ¿qué chile, en qué platillos, con quiénes, cuándo?' },
  { e: '🧁', q: 'Las ventas de pan dulce en una panadería de Santa Ana los fines de semana de febrero.', c: 'D', niv: 2, x: 'Qué, dónde y cuándo están claros.' },
  { e: '👩‍🍳', q: 'La experiencia de las cocineras tradicionales.', c: 'A', niv: 2, x: 'Faltan el dónde y el cuándo, y precisar a cuáles cocineras.' },
  { e: '🍹', q: 'La satisfacción de los turistas con las bebidas de los restaurantes.', c: 'A', niv: 2, x: 'No dice qué turistas, qué restaurantes, dónde ni cuándo.' },
  { e: '🥘', q: 'El tiempo de preparación del relleno negro en tres cocinas del mercado principal durante el mes de noviembre.', c: 'D', niv: 2, x: 'Delimitado en qué, dónde y cuándo.' },
  { e: '🍕', q: 'La comida rápida y la salud.', c: 'A', niv: 2, x: 'Dos temas enormes juntos: todavía muy amplio.' },
];

export const FALTA_OP = [['que', 'El qué', '#2E6FA8'], ['quien', 'Con quiénes', '#3F7A4F'], ['donde', 'El dónde', '#E07B39'], ['cuando', 'El cuándo', '#8E5BA8'], ['nada', 'Nada: ya está', '#16213A']];
export const QUE_FALTA = [
  { e: '🍚', q: 'El desperdicio de arroz en cinco cocinas económicas del centro de Campeche.', c: 'cuando', niv: 1, x: 'Dice qué, con quiénes y dónde, pero no en qué periodo.' },
  { e: '☕', q: 'La satisfacción con el café durante febrero de 2027 en cafeterías del centro de Campeche.', c: 'quien', niv: 1, x: 'Falta precisar a quiénes: ¿clientes, baristas, turistas?' },
  { e: '🏪', q: 'Los clientes de tres fondas durante enero de 2027.', c: 'que', niv: 1, x: 'No dice qué se va a estudiar de esos clientes: ¿su gasto, su satisfacción, sus preferencias?' },
  { e: '🐟', q: 'El precio del pescado que pagan los dueños de marisquerías en marzo de 2027.', c: 'donde', niv: 1, x: 'Falta el lugar: ¿en qué ciudad, en qué zona?' },
  { e: '🥖', q: 'Las preferencias de pan dulce de los clientes de una panadería de San Román en febrero de 2027.', c: 'nada', niv: 1, x: 'Tiene qué, con quiénes, dónde y cuándo: ya está delimitado.' },
  { e: '🍰', q: 'Los estudiantes del ITES en el cuatrimestre 27-2.', c: 'que', niv: 2, x: 'Tiene quiénes, dónde y cuándo, pero no dice qué se estudiará de ellos.' },
  { e: '🌮', q: 'El gasto en comida de los turistas extranjeros durante Semana Santa de 2027.', c: 'donde', niv: 2, x: 'Falta el lugar: ¿el centro histórico, el malecón, todo Campeche?' },
  { e: '🍹', q: 'El consumo de aguas frescas en los puestos del parque principal en abril de 2027.', c: 'quien', niv: 2, x: 'Falta de quiénes: ¿los clientes, los vendedores?' },
  { e: '🥘', q: 'Cómo aprendieron el oficio las cocineras tradicionales del mercado principal de Campeche.', c: 'cuando', niv: 2, x: 'En un estudio también hay que decir cuándo se hará, aunque sea cualitativo.' },
  { e: '🍤', q: 'El tiempo de espera de los comensales de cuatro marisquerías del malecón de Campeche los sábados de febrero de 2027.', c: 'nada', niv: 2, x: 'Qué, con quiénes, dónde y cuándo: completo.' },
];

CUADROS['lluvia-ideas'] = {
  id: 'act-lluvia-ideas', ind: 'tarea-lluvia-ideas', clave: 'lluviaIdeas',
  titulo: 'Lluvia de ideas con criterio', kicker: 'Programa ITES 1.3 · Etapa uno: la idea', archivo: 'Lluvia_de_ideas',
  ayuda: 'Cada columna es una idea de investigación del equipo. Pásenla por los criterios que vimos en clase y en el compendio (subtema 1.3; Hernández Sampieri et al., 2014, capítulo 2). La fila marcada <b>🔎 Investiga</b> pide un estudio real que ya haya tratado algo parecido: búsquenlo en Redalyc, SciELO o Dialnet.',
  columnas: [['uno', 'Idea uno', '#8E5BA8'], ['dos', 'Idea dos', '#2E6FA8'], ['tres', 'Idea tres', '#3F7A4F']],
  filas: [
    ['idea', 'La idea', '¿Qué les inquieta? Escríbanlo como una duda.'],
    ['fuente', 'De dónde salió', 'Experiencia, lectura, conversación, observación, un estudio o una intuición.'],
    ['mirada', 'Desde qué mirada', 'Costos, servicio, cultura, sostenibilidad, salud, mercado…'],
    ['intriga', '¿Les intriga?', '¿Por qué les interesa de verdad?'],
    ['novedosa', '¿Qué tiene de novedoso?', 'Otro lugar, otro tipo de negocio, otra población…'],
    ['sirve', '¿Para qué serviría?', '¿A quién ayudaría saber la respuesta?'],
    ['viable', '¿Se puede hacer?', '¿En un cuatrimestre, con su dinero y su acceso?'],
    ['real', 'Un estudio que ya la investigó', 'Título, autor y año de un estudio parecido.', true],
  ],
  respuestas: {
    idea: ['Respuesta abierta: una duda concreta de la industria gastronómica.', 'Respuesta abierta.', 'Respuesta abierta.'],
    fuente: ['Una de las fuentes de ideas del capítulo dos.', 'Una de las fuentes de ideas del capítulo dos.', 'Una de las fuentes de ideas del capítulo dos.'],
    mirada: ['Una perspectiva desde la cual se estudiará.', 'Una perspectiva desde la cual se estudiará.', 'Una perspectiva desde la cual se estudiará.'],
    intriga: ['Razón personal y profesional.', 'Razón personal y profesional.', 'Razón personal y profesional.'],
    novedosa: ['Qué la distingue de lo ya estudiado.', 'Qué la distingue de lo ya estudiado.', 'Qué la distingue de lo ya estudiado.'],
    sirve: ['A quién beneficia.', 'A quién beneficia.', 'A quién beneficia.'],
    viable: ['Tiempo, dinero y acceso.', 'Tiempo, dinero y acceso.', 'Tiempo, dinero y acceso.'],
    real: ['Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.'],
  },
  ejemplo: { caso: '🥖 La panadería (ustedes escriban sobre otros temas)', celdas: {
    idea_uno: '¿Por qué se queda tanto pan sin vender al cierre?', idea_dos: '¿Qué pan dulce prefieren los niños?', idea_tres: '¿Cómo aprendieron el oficio los panaderos de barrio?',
    fuente_uno: 'Experiencia propia: lo vi en mis prácticas.', fuente_dos: 'Conversación con la dueña de una panadería.', fuente_tres: 'Observación: cada vez hay menos panaderías de barrio.',
    mirada_uno: 'Costos y desperdicio.', mirada_dos: 'Mercado y preferencias del cliente.', mirada_tres: 'Cultura y tradición del oficio.',
    intriga_uno: 'Me duele ver que se tire comida y quiero saber si se puede evitar.', intriga_dos: 'Quiero abrir una panadería familiar algún día.', intriga_tres: 'Mi abuelo era panadero y quiero entender su oficio.',
    novedosa_uno: 'Hay estudios de merma en hoteles, pero casi no en panaderías de Campeche.', novedosa_dos: 'No encontré nada sobre niños de Campeche.', novedosa_tres: 'Nadie ha recogido la historia de los panaderos de mi colonia.',
    sirve_uno: 'A los dueños, para producir la cantidad justa.', sirve_dos: 'A quien quiera diseñar un menú infantil.', sirve_tres: 'A conservar la memoria del oficio.',
    viable_uno: 'Sí: tengo permiso en la panadería donde hice prácticas.', viable_dos: 'Difícil: necesito permiso para encuestar a niños.', viable_tres: 'Sí, si los panaderos aceptan la entrevista.',
    real_uno: '(Su referencia real va aquí, con autor, año y título.)', real_dos: '(Su referencia real va aquí, con autor, año y título.)', real_tres: '(Su referencia real va aquí, con autor, año y título.)',
  } },
};

CUADROS['embudo'] = {
  id: 'act-embudo', ind: 'tarea-embudo', clave: 'embudo',
  titulo: 'El embudo: del tema amplio al tema delimitado', kicker: 'Programa ITES 1.3 · Etapa uno: la idea', archivo: 'Embudo_tema',
  ayuda: 'Cada integrante lleva un tema amplio por el embudo: precisen qué, con quiénes, dónde y cuándo, hasta que quede un tema que se pueda investigar en un cuatrimestre (compendio, subtema 1.3). La fila marcada <b>🔎 Investiga</b> pide un antecedente real de ese tema en Redalyc, SciELO o Dialnet.',
  columnas: [['uno', 'Tema uno', '#8E5BA8'], ['dos', 'Tema dos', '#2E6FA8'], ['tres', 'Tema tres', '#3F7A4F']],
  filas: [
    ['amplio', 'Tema amplio', 'El tema tal como se les ocurrió.'],
    ['que', 'Qué exactamente', '¿Qué aspecto del tema van a estudiar?'],
    ['quienes', 'Con quiénes', '¿Clientes, cocineros, dueños, turistas, estudiantes…?'],
    ['donde', 'Dónde', '¿En qué negocios, colonia o ciudad?'],
    ['cuando', 'Cuándo', '¿En qué periodo?'],
    ['delimitado', 'Tema delimitado', 'Júntenlo todo en una sola oración.'],
    ['real', 'Un antecedente real', 'Título, autor y año de un estudio sobre un tema parecido.', true],
  ],
  respuestas: {
    amplio: ['Un tema general de gastronomía.', 'Un tema general de gastronomía.', 'Un tema general de gastronomía.'],
    que: ['El aspecto concreto que se estudiará.', 'El aspecto concreto que se estudiará.', 'El aspecto concreto que se estudiará.'],
    quienes: ['Las personas o casos del estudio.', 'Las personas o casos del estudio.', 'Las personas o casos del estudio.'],
    donde: ['El lugar preciso.', 'El lugar preciso.', 'El lugar preciso.'],
    cuando: ['El periodo del estudio.', 'El periodo del estudio.', 'El periodo del estudio.'],
    delimitado: ['Una oración con qué, con quiénes, dónde y cuándo.', 'Una oración con qué, con quiénes, dónde y cuándo.', 'Una oración con qué, con quiénes, dónde y cuándo.'],
    real: ['Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.'],
  },
  ejemplo: { caso: '🦐 Los mariscos (ustedes escriban sobre otros temas)', celdas: {
    amplio_uno: 'Los mariscos en Campeche.', amplio_dos: 'El servicio en las marisquerías.', amplio_tres: 'La pesca y la cocina.',
    que_uno: 'El precio de los cócteles de camarón.', que_dos: 'El tiempo de espera de los platillos.', que_tres: 'Cómo preparan el pescado a la campechana.',
    quienes_uno: 'Los dueños de las marisquerías.', quienes_dos: 'Los comensales.', quienes_tres: 'Las cocineras de las marisquerías familiares.',
    donde_uno: 'Cinco marisquerías del malecón de Campeche.', donde_dos: 'Tres marisquerías de la avenida Resurgimiento.', donde_tres: 'Dos marisquerías familiares de Lerma.',
    cuando_uno: 'Durante la Cuaresma de 2027.', cuando_dos: 'Los sábados de febrero de 2027.', cuando_tres: 'Entre enero y marzo de 2027.',
    delimitado_uno: 'El precio de los cócteles de camarón en cinco marisquerías del malecón de Campeche durante la Cuaresma de 2027.', delimitado_dos: 'El tiempo de espera de los comensales en tres marisquerías de la avenida Resurgimiento los sábados de febrero de 2027.', delimitado_tres: 'La preparación del pescado a la campechana por las cocineras de dos marisquerías familiares de Lerma, de enero a marzo de 2027.',
    real_uno: '(Su referencia real va aquí, con autor, año y título.)', real_dos: '(Su referencia real va aquí, con autor, año y título.)', real_tres: '(Su referencia real va aquí, con autor, año y título.)',
  } },
};

CUADROS['cuadro-planteamiento'] = {
 "id": "act-cuadro-planteamiento",
 "ind": "tarea-cuadro-planteamiento",
 "clave": "cuadroPlanteamiento",
 "titulo": "El cuadro del planteamiento",
 "kicker": "Programa ITES 1.3 · Etapa dos: el planteamiento",
 "archivo": "Cuadro_planteamiento",
 "ayuda": "Cada columna es el tema delimitado de un integrante. Escriban su objetivo general, la pregunta que le corresponde, por qué vale la pena y si se puede hacer (compendio, subtema 1.3.1). La fila marcada <b>🔎 Investiga</b> pide un dato real que muestre que el problema existe.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "tema",
   "Tema delimitado",
   "El que sacaron del embudo: qué, con quiénes, dónde y cuándo."
  ],
  [
   "objetivo",
   "Objetivo general",
   "Con verbo en infinitivo: determinar, describir, identificar, comparar."
  ],
  [
   "pregunta",
   "Pregunta de investigación",
   "La pregunta que corresponde a ese objetivo. Que se responda con datos."
  ],
  [
   "justifica",
   "Justificación",
   "¿Para qué sirve y a quién beneficia? Nombra el criterio."
  ],
  [
   "viable",
   "Viabilidad",
   "¿Tiempo, dinero, acceso y permiso? Sé honesto."
  ],
  [
   "real",
   "Un dato real del problema",
   "Una cifra, una nota o un estudio que muestre que el problema existe, con su fuente.",
   true
  ]
 ],
 "respuestas": {
  "tema": [
   "El tema delimitado del integrante.",
   "El tema delimitado del integrante.",
   "El tema delimitado del integrante."
  ],
  "objetivo": [
   "Un objetivo con verbo en infinitivo y delimitado.",
   "Un objetivo con verbo en infinitivo y delimitado.",
   "Un objetivo con verbo en infinitivo y delimitado."
  ],
  "pregunta": [
   "Una pregunta que se responde con datos.",
   "Una pregunta que se responde con datos.",
   "Una pregunta que se responde con datos."
  ],
  "justifica": [
   "Al menos un criterio de justificación, explicado.",
   "Al menos un criterio de justificación, explicado.",
   "Al menos un criterio de justificación, explicado."
  ],
  "viable": [
   "Tiempo, recursos y acceso revisados.",
   "Tiempo, recursos y acceso revisados.",
   "Tiempo, recursos y acceso revisados."
  ],
  "real": [
   "Respuesta abierta: un dato con su fuente.",
   "Respuesta abierta: un dato con su fuente.",
   "Respuesta abierta: un dato con su fuente."
  ]
 },
 "ejemplo": {
  "caso": "☕ Las cafeterías del centro (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "tema_uno": "El gasto de los clientes de tres cafeterías del centro de Campeche en febrero de 2027.",
   "tema_dos": "Las bebidas que piden los estudiantes en dos cafeterías cerca del ITES durante marzo de 2027.",
   "tema_tres": "Cómo eligen su café los adultos mayores que desayunan en el centro, de enero a marzo de 2027.",
   "objetivo_uno": "Determinar el gasto promedio por cliente en tres cafeterías del centro de Campeche en febrero de 2027.",
   "objetivo_dos": "Identificar las bebidas más pedidas por los estudiantes en dos cafeterías cercanas al ITES en marzo de 2027.",
   "objetivo_tres": "Comprender cómo eligen su café los adultos mayores que desayunan en el centro.",
   "pregunta_uno": "¿Cuánto gasta en promedio cada cliente en tres cafeterías del centro en febrero de 2027?",
   "pregunta_dos": "¿Qué bebidas piden más los estudiantes en dos cafeterías cercanas al ITES?",
   "pregunta_tres": "¿Cómo deciden qué café tomar los adultos mayores que desayunan en el centro?",
   "justifica_uno": "Implicaciones prácticas: los dueños podrán ajustar sus precios y promociones.",
   "justifica_dos": "Conveniencia: servirá para decidir qué bebidas ofrecer en temporada de exámenes.",
   "justifica_tres": "Valor teórico: casi no hay estudios sobre adultos mayores como clientes de cafeterías.",
   "viable_uno": "Sí: los dueños aceptan; basta con registrar los tickets dos semanas.",
   "viable_dos": "Sí: están a dos cuadras y los estudiantes contestan rápido.",
   "viable_tres": "Sí, con cuidado: hay que pedir permiso y hacer entrevistas cortas.",
   "real_uno": "(Aquí va su dato real con su fuente.)",
   "real_dos": "(Aquí va su dato real con su fuente.)",
   "real_tres": "(Aquí va su dato real con su fuente.)"
  }
 }
};

CUADROS['fuentes-apa'] = {
 "id": "act-fuentes-apa",
 "ind": "tarea-fuentes-apa",
 "clave": "fuentesApa",
 "titulo": "Mis fuentes para el marco teórico",
 "kicker": "Programa ITES 1.3 · Etapa tres: la literatura",
 "archivo": "Fuentes_APA",
 "ayuda": "Individual. Busca en Redalyc, SciELO o Dialnet tres fuentes académicas sobre tu tema delimitado. De cada una escribe la búsqueda que usaste, la referencia en formato APA, cómo la citarías dentro del texto, su hallazgo principal y para qué te sirve (compendio, subtema 1.3.2, y el Curso APA de la plataforma).",
 "columnas": [
  [
   "uno",
   "Fuente uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Fuente dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Fuente tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "busqueda",
   "Dónde y cómo la encontraste",
   "La base (Redalyc, SciELO o Dialnet) y las palabras que escribiste."
  ],
  [
   "referencia",
   "Referencia en formato APA",
   "Autor, año, título, revista en cursiva, volumen, número, páginas y enlace."
  ],
  [
   "cita",
   "Cita dentro del texto",
   "Cómo la citarías en un párrafo: entre paréntesis o con el autor en la oración."
  ],
  [
   "hallazgo",
   "Hallazgo principal",
   "Lo más importante que encontró el estudio, con tus palabras."
  ],
  [
   "sirve",
   "Para qué me sirve",
   "¿Justifica tu problema, te da una definición, un método o un hueco que tu estudio llena?"
  ]
 ],
 "respuestas": {
  "busqueda": [
   "Base académica y búsqueda con palabras clave.",
   "Base académica y búsqueda con palabras clave.",
   "Base académica y búsqueda con palabras clave."
  ],
  "referencia": [
   "Referencia completa en APA séptima edición.",
   "Referencia completa en APA séptima edición.",
   "Referencia completa en APA séptima edición."
  ],
  "cita": [
   "Apellido y año, entre paréntesis o en la oración.",
   "Apellido y año, entre paréntesis o en la oración.",
   "Apellido y año, entre paréntesis o en la oración."
  ],
  "hallazgo": [
   "El resultado central del estudio, parafraseado.",
   "El resultado central del estudio, parafraseado.",
   "El resultado central del estudio, parafraseado."
  ],
  "sirve": [
   "Cómo se conecta con tu planteamiento.",
   "Cómo se conecta con tu planteamiento.",
   "Cómo se conecta con tu planteamiento."
  ]
 },
 "ejemplo": {
  "caso": "🍞 El desperdicio de pan (tú escribe sobre tu propio tema; estas referencias son de ejemplo)",
  "celdas": {
   "busqueda_uno": "Redalyc: \"desperdicio de alimentos\" AND panadería.",
   "busqueda_dos": "SciELO: \"merma\" AND restaurantes AND México.",
   "busqueda_tres": "Dialnet: \"pérdida de alimentos\" AND comercio minorista.",
   "referencia_uno": "Ramírez, L. (2022). Desperdicio de pan en panaderías de barrio. Revista de Alimentos y Sociedad, 9(2), 30-45. https://doi.org/…",
   "referencia_dos": "Cruz, M. y Pech, A. (2021). La merma en restaurantes familiares. Estudios Gastronómicos, 4(1), 12-28.",
   "referencia_tres": "Uc, R., Ku, S. y Chan, T. (2023). Pérdida de alimentos en tiendas pequeñas. Economía y Consumo, 15(3), 60-77.",
   "cita_uno": "(Ramírez, 2022) o «Ramírez (2022) encontró que…»",
   "cita_dos": "(Cruz y Pech, 2021)",
   "cita_tres": "(Uc et al., 2023)",
   "hallazgo_uno": "Casi una quinta parte del pan dulce se queda sin vender al cierre.",
   "hallazgo_dos": "Los restaurantes que registran su merma desperdician menos.",
   "hallazgo_tres": "El pan y las frutas son lo que más se pierde en tiendas pequeñas.",
   "sirve_uno": "Justifica que el problema existe en negocios parecidos.",
   "sirve_dos": "Me da la idea de usar una hoja de registro.",
   "sirve_tres": "Me muestra un hueco: no estudiaron Campeche."
  }
 }
};

CUADROS['indice-marco'] = {
 "id": "act-indice-marco",
 "ind": "tarea-indice-marco",
 "clave": "indiceMarco",
 "titulo": "El índice del marco teórico",
 "kicker": "Programa ITES 1.3 · Etapa tres: el marco teórico",
 "archivo": "Indice_marco",
 "ayuda": "Cada columna es el tema de un integrante. Armen su índice con el método de índices: del tema más general al más particular, y anoten qué fuente va en cada apartado (compendio, subtema 1.3.2). La fila marcada <b>🔎 Investiga</b> pide una definición real, citada en APA.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "tema",
   "Tema delimitado",
   "El del integrante."
  ],
  [
   "general",
   "Apartado uno: lo más general",
   "El contexto amplio del tema y una fuente que lo sostenga."
  ],
  [
   "medio",
   "Apartado dos: el tema en el tipo de negocio",
   "Cómo se ha estudiado en negocios parecidos, con su fuente."
  ],
  [
   "particular",
   "Apartado tres: lo más particular",
   "Lo que se sabe de tu caso o de tu región, con su fuente."
  ],
  [
   "hueco",
   "Lo que no encontramos",
   "El hueco: lo que nadie ha estudiado y tu estudio aporta."
  ],
  [
   "definicion",
   "Una definición citada",
   "La definición de un concepto clave de tu tema, en APA.",
   true
  ]
 ],
 "respuestas": {
  "tema": [
   "El tema delimitado.",
   "El tema delimitado.",
   "El tema delimitado."
  ],
  "general": [
   "Un apartado general con su fuente.",
   "Un apartado general con su fuente.",
   "Un apartado general con su fuente."
  ],
  "medio": [
   "Un apartado intermedio con su fuente.",
   "Un apartado intermedio con su fuente.",
   "Un apartado intermedio con su fuente."
  ],
  "particular": [
   "Un apartado particular con su fuente.",
   "Un apartado particular con su fuente.",
   "Un apartado particular con su fuente."
  ],
  "hueco": [
   "Un hueco del conocimiento.",
   "Un hueco del conocimiento.",
   "Un hueco del conocimiento."
  ],
  "definicion": [
   "Respuesta abierta: una definición con cita real.",
   "Respuesta abierta: una definición con cita real.",
   "Respuesta abierta: una definición con cita real."
  ]
 },
 "ejemplo": {
  "caso": "🍹 Las bebidas en las fiestas (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "tema_uno": "Las bebidas que se sirven en las bodas de Campeche en 2027.",
   "tema_dos": "El precio de las aguas frescas en fiestas infantiles.",
   "tema_tres": "Lo que significa el chocolate en las fiestas de Hanal Pixán.",
   "general_uno": "El consumo de bebidas en celebraciones en México (Pérez, 2020).",
   "general_dos": "Los precios en los servicios de banquetes (Díaz, 2019).",
   "general_tres": "Las bebidas rituales en la cultura maya (Ek, 2018).",
   "medio_uno": "Las bebidas en banquetes de bodas en el sureste (Cruz, 2022).",
   "medio_dos": "Cuánto cuestan las bebidas en fiestas familiares (Uc, 2021).",
   "medio_tres": "El chocolate en las festividades de Yucatán (May, 2020).",
   "particular_uno": "Lo que se sabe de bodas en Campeche (sin estudios: solo notas).",
   "particular_dos": "No hay datos de fiestas infantiles en Campeche.",
   "particular_tres": "Relatos de familias campechanas (Chi, 2023).",
   "hueco_uno": "No hay estudios de bodas en Campeche.",
   "hueco_dos": "Nadie ha medido el precio en fiestas infantiles de la región.",
   "hueco_tres": "No se ha estudiado qué significa hoy para los jóvenes.",
   "definicion_uno": "(Aquí va su definición con cita real.)",
   "definicion_dos": "(Aquí va su definición con cita real.)",
   "definicion_tres": "(Aquí va su definición con cita real.)"
  }
 }
};

CUADROS['elige-alcance'] = {
 "id": "act-elige-alcance",
 "ind": "tarea-elige-alcance",
 "clave": "eligeAlcance",
 "titulo": "Elige tu alcance",
 "kicker": "Programa ITES 1.2 · Etapa cuatro: el alcance",
 "archivo": "Elige_alcance",
 "ayuda": "Cada columna es el objetivo general de un integrante. Decidan su alcance, justifíquenlo con lo que ya se sabe del tema y revisen si es realista con el tiempo y los recursos del cuatrimestre (compendio, subtema 1.3.3). La fila marcada <b>🔎 Investiga</b> pide un estudio real con el mismo alcance.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "objetivo",
   "Objetivo general",
   "El del protocolo del integrante."
  ],
  [
   "verbo",
   "El verbo y lo que anuncia",
   "¿Qué verbo usaron y qué alcance anuncia?"
  ],
  [
   "alcance",
   "Alcance elegido",
   "Exploratorio, descriptivo, correlacional o explicativo. Puede ser más de uno."
  ],
  [
   "sabe",
   "Lo que ya se sabe del tema",
   "¿Hay muchos estudios, pocos o ninguno? Eso decide el alcance."
  ],
  [
   "realista",
   "¿Es realista?",
   "¿Se puede lograr en un cuatrimestre con un cuestionario o unas entrevistas?"
  ],
  [
   "real",
   "Un estudio con ese alcance",
   "Título, autor y año de un estudio real con el mismo alcance.",
   true
  ]
 ],
 "respuestas": {
  "objetivo": [
   "El objetivo del integrante.",
   "El objetivo del integrante.",
   "El objetivo del integrante."
  ],
  "verbo": [
   "El verbo y su alcance.",
   "El verbo y su alcance.",
   "El verbo y su alcance."
  ],
  "alcance": [
   "Uno o más alcances.",
   "Uno o más alcances.",
   "Uno o más alcances."
  ],
  "sabe": [
   "Lo que dicen los antecedentes.",
   "Lo que dicen los antecedentes.",
   "Lo que dicen los antecedentes."
  ],
  "realista": [
   "Revisión honesta de lo que se puede lograr.",
   "Revisión honesta de lo que se puede lograr.",
   "Revisión honesta de lo que se puede lograr."
  ],
  "real": [
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real."
  ]
 },
 "ejemplo": {
  "caso": "🍦 Las heladerías (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "objetivo_uno": "Describir los sabores de helado más vendidos en tres heladerías del malecón en abril de 2027.",
   "objetivo_dos": "Relacionar la temperatura del día con las ventas de helado en una heladería del centro.",
   "objetivo_tres": "Explorar cómo eligen los turistas dónde comprar helado en el centro histórico.",
   "verbo_uno": "Describir: anuncia un estudio descriptivo.",
   "verbo_dos": "Relacionar: anuncia un estudio correlacional.",
   "verbo_tres": "Explorar: anuncia un estudio exploratorio.",
   "alcance_uno": "Descriptivo.",
   "alcance_dos": "Correlacional, con una parte descriptiva.",
   "alcance_tres": "Exploratorio.",
   "sabe_uno": "Hay estudios de ventas en otras ciudades, no en Campeche.",
   "sabe_dos": "Hay estudios que relacionan clima y ventas de bebidas.",
   "sabe_tres": "No encontramos ninguno sobre turistas y helado.",
   "realista_uno": "Sí: basta con registrar las ventas dos semanas.",
   "realista_dos": "Sí: registro diario de ventas y temperatura durante un mes.",
   "realista_tres": "Sí: unas ocho entrevistas cortas.",
   "real_uno": "(Aquí va su referencia real.)",
   "real_dos": "(Aquí va su referencia real.)",
   "real_tres": "(Aquí va su referencia real.)"
  }
 }
};

CUADROS['plan-inmersion'] = {
 "id": "act-plan-inmersion",
 "ind": "tarea-plan-inmersion",
 "clave": "planInmersion",
 "titulo": "Plan de inmersión en el campo",
 "kicker": "Complemento del docente · Inicio del proceso cualitativo",
 "archivo": "Plan_inmersion",
 "ayuda": "Cada columna es un estudio cualitativo posible de un integrante. Planeen la inmersión inicial: el ambiente, el permiso, qué observar primero, cómo registrar y qué podría cambiar (compendio, subtema 1.4). La fila marcada <b>🔎 Investiga</b> pide un estudio cualitativo real sobre un ambiente parecido.",
 "columnas": [
  [
   "uno",
   "Estudio uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Estudio dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Estudio tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "pregunta",
   "Pregunta cualitativa",
   "Empieza con cómo o qué significa."
  ],
  [
   "ambiente",
   "El ambiente",
   "El lugar, los horarios y quiénes están ahí."
  ],
  [
   "permiso",
   "A quién pedir permiso y qué decirle",
   "El responsable y para qué es el estudio."
  ],
  [
   "observar",
   "Qué observar en la primera visita",
   "Dos o tres cosas concretas."
  ],
  [
   "notas",
   "Cómo tomar las notas",
   "Cuándo escribes y cómo separas hechos de impresiones."
  ],
  [
   "real",
   "Un estudio cualitativo parecido",
   "Título, autor y año de un estudio real.",
   true
  ]
 ],
 "respuestas": {
  "pregunta": [
   "Una pregunta que busca comprender.",
   "Una pregunta que busca comprender.",
   "Una pregunta que busca comprender."
  ],
  "ambiente": [
   "El ambiente descrito.",
   "El ambiente descrito.",
   "El ambiente descrito."
  ],
  "permiso": [
   "Permiso y propósito.",
   "Permiso y propósito.",
   "Permiso y propósito."
  ],
  "observar": [
   "Observaciones iniciales concretas.",
   "Observaciones iniciales concretas.",
   "Observaciones iniciales concretas."
  ],
  "notas": [
   "Registro con hechos e impresiones separados.",
   "Registro con hechos e impresiones separados.",
   "Registro con hechos e impresiones separados."
  ],
  "real": [
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real."
  ]
 },
 "ejemplo": {
  "caso": "🫓 Las tortillerías (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "pregunta_uno": "¿Cómo viven los tortilleros de un barrio la llegada de las tortillas de supermercado?",
   "pregunta_dos": "¿Qué significa para las familias comprar la tortilla a mano?",
   "pregunta_tres": "¿Cómo aprendieron el oficio las mujeres que echan tortillas en el mercado?",
   "ambiente_uno": "Dos tortillerías de Santa Ana, de seis a dos de la tarde.",
   "ambiente_dos": "La fila de la tortillería al mediodía, con vecinos del barrio.",
   "ambiente_tres": "Los puestos del mercado principal, por la mañana.",
   "permiso_uno": "A los dueños: es un trabajo escolar y no se publican nombres.",
   "permiso_dos": "Al dueño y a cada persona antes de platicar.",
   "permiso_tres": "A la administración del mercado y a cada señora.",
   "observar_uno": "Cuánta gente llega y qué comentan del precio.",
   "observar_dos": "Quién compra y qué dice mientras espera.",
   "observar_tres": "Cómo se reparten el trabajo y cómo enseñan a las nuevas.",
   "notas_uno": "Al salir, en una libreta: lo que vi en una columna y lo que pensé en otra.",
   "notas_dos": "Notas cortas en el celular y después completas en casa.",
   "notas_tres": "En el momento, solo palabras clave; completas al salir.",
   "real_uno": "(Aquí va su referencia real.)",
   "real_dos": "(Aquí va su referencia real.)",
   "real_tres": "(Aquí va su referencia real.)"
  }
 }
};

CUADROS['tabla-variables'] = {
 "id": "act-tabla-variables",
 "ind": "tarea-tabla-variables",
 "clave": "tablaVariables",
 "titulo": "La tabla de variables",
 "kicker": "Complemento del docente · Etapa cinco: hipótesis y variables",
 "archivo": "Tabla_variables",
 "ayuda": "Cada columna es el estudio de un integrante. Escriban su hipótesis, la hipótesis nula, y definan sus dos variables principales: qué significan y cómo se van a medir (compendio, subtema 2.3.1). La fila marcada <b>🔎 Investiga</b> pide una definición conceptual real, citada en APA.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "hipotesis",
   "Hipótesis de investigación",
   "Una afirmación que se pueda poner a prueba con datos."
  ],
  [
   "nula",
   "Hipótesis nula",
   "La que niega la relación o la diferencia."
  ],
  [
   "var1",
   "Variable uno y cómo se mide",
   "Su nombre y su definición operacional: qué se cuenta o se pregunta."
  ],
  [
   "var2",
   "Variable dos y cómo se mide",
   "Su nombre y su definición operacional."
  ],
  [
   "indicadores",
   "Indicadores",
   "Dos o tres cosas observables que miden las variables."
  ],
  [
   "real",
   "Definición conceptual citada",
   "Qué significa una de sus variables, según un autor real, en APA.",
   true
  ]
 ],
 "respuestas": {
  "hipotesis": [
   "Una hipótesis que se puede probar.",
   "Una hipótesis que se puede probar.",
   "Una hipótesis que se puede probar."
  ],
  "nula": [
   "Niega la relación propuesta.",
   "Niega la relación propuesta.",
   "Niega la relación propuesta."
  ],
  "var1": [
   "La variable con su definición operacional.",
   "La variable con su definición operacional.",
   "La variable con su definición operacional."
  ],
  "var2": [
   "La variable con su definición operacional.",
   "La variable con su definición operacional.",
   "La variable con su definición operacional."
  ],
  "indicadores": [
   "Indicadores observables.",
   "Indicadores observables.",
   "Indicadores observables."
  ],
  "real": [
   "Respuesta abierta: una definición con cita real.",
   "Respuesta abierta: una definición con cita real.",
   "Respuesta abierta: una definición con cita real."
  ]
 },
 "ejemplo": {
  "caso": "🌮 Las taquerías (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "hipotesis_uno": "A mayor precio del taco, menor número de pedidos por mesa.",
   "hipotesis_dos": "Los clientes jóvenes piden más refresco que los adultos.",
   "hipotesis_tres": "La salsa más picante recibe mejor calificación entre los clientes habituales.",
   "nula_uno": "No hay relación entre el precio del taco y el número de pedidos.",
   "nula_dos": "No hay diferencia en el consumo de refresco entre jóvenes y adultos.",
   "nula_tres": "No hay diferencia en la calificación de las salsas entre habituales y nuevos.",
   "var1_uno": "Precio: pesos que cuesta cada taco, según el menú.",
   "var1_dos": "Edad: años cumplidos que dice el cliente.",
   "var1_tres": "Picante: tipo de salsa que probó, suave, media o fuerte.",
   "var2_uno": "Pedidos: tacos por mesa, según el ticket.",
   "var2_dos": "Consumo de refresco: número de refrescos en el ticket.",
   "var2_tres": "Calificación: del uno al cinco, al terminar de comer.",
   "indicadores_uno": "Precio en el menú; número de tacos en el ticket.",
   "indicadores_dos": "Edad declarada; refrescos por ticket.",
   "indicadores_tres": "Salsa elegida; calificación del uno al cinco.",
   "real_uno": "(Aquí va su definición con cita real.)",
   "real_dos": "(Aquí va su definición con cita real.)",
   "real_tres": "(Aquí va su definición con cita real.)"
  }
 }
};

CUADROS['elige-diseno'] = {
 "id": "act-elige-diseno",
 "ind": "tarea-elige-diseno",
 "clave": "eligeDiseno",
 "titulo": "Elige tu diseño",
 "kicker": "Complemento del docente · Etapa seis: el diseño",
 "archivo": "Elige_diseno",
 "ayuda": "Cada columna es el estudio de un integrante. Con su hipótesis y su alcance, decidan el diseño: si van a manipular algo o solo observar, cuántas veces medirán y por qué conviene (compendio, subtema 2.3.2). La fila marcada <b>🔎 Investiga</b> pide un estudio real con el mismo diseño.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "hipotesis",
   "Hipótesis o pregunta",
   "La del integrante."
  ],
  [
   "manipula",
   "¿Manipula algo?",
   "¿Van a cambiar algo a propósito o solo a observar lo que pasa?"
  ],
  [
   "mide",
   "¿Cuántas veces mide?",
   "¿Una sola vez o varias a lo largo del tiempo?"
  ],
  [
   "diseno",
   "Diseño elegido",
   "Experimental, cuasiexperimental, no experimental transversal o longitudinal."
  ],
  [
   "porque",
   "Por qué conviene",
   "Relaciónenlo con su alcance y con lo que pueden hacer en el cuatrimestre."
  ],
  [
   "real",
   "Un estudio con ese diseño",
   "Título, autor y año de un estudio real.",
   true
  ]
 ],
 "respuestas": {
  "hipotesis": [
   "La hipótesis del estudio.",
   "La hipótesis del estudio.",
   "La hipótesis del estudio."
  ],
  "manipula": [
   "Si hay manipulación o solo observación.",
   "Si hay manipulación o solo observación.",
   "Si hay manipulación o solo observación."
  ],
  "mide": [
   "Una o varias mediciones.",
   "Una o varias mediciones.",
   "Una o varias mediciones."
  ],
  "diseno": [
   "El nombre del diseño.",
   "El nombre del diseño.",
   "El nombre del diseño."
  ],
  "porque": [
   "Justificación del diseño.",
   "Justificación del diseño.",
   "Justificación del diseño."
  ],
  "real": [
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real."
  ]
 },
 "ejemplo": {
  "caso": "🍨 Las paleterías (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "hipotesis_uno": "Los sabores de fruta de temporada se venden más que los de siempre.",
   "hipotesis_dos": "Poner las paletas a la vista aumenta las ventas.",
   "hipotesis_tres": "¿Cómo cambian las ventas de paletas a lo largo del año?",
   "manipula_uno": "No: solo se registran las ventas.",
   "manipula_dos": "Sí: una semana a la vista y otra no.",
   "manipula_tres": "No: solo se registra.",
   "mide_uno": "Una vez: las ventas de marzo.",
   "mide_dos": "Dos periodos comparados.",
   "mide_tres": "Cada mes durante el año.",
   "diseno_uno": "No experimental transversal.",
   "diseno_dos": "Cuasiexperimental.",
   "diseno_tres": "No experimental longitudinal.",
   "porque_uno": "Es descriptivo y cabe en un mes.",
   "porque_dos": "Quiere ver el efecto, pero no puede sortear a los clientes.",
   "porque_tres": "Le interesa el cambio en el tiempo.",
   "real_uno": "(Aquí va su referencia real.)",
   "real_dos": "(Aquí va su referencia real.)",
   "real_tres": "(Aquí va su referencia real.)"
  }
 }
};

CUADROS['mi-muestra'] = {
 "id": "act-mi-muestra",
 "ind": "tarea-mi-muestra",
 "clave": "miMuestra",
 "titulo": "Mi población y mi muestra",
 "kicker": "Programa ITES 2.4 · Etapa siete: la muestra",
 "archivo": "Mi_muestra",
 "ayuda": "Individual. Con tu protocolo, define tu población, la unidad de análisis, el tipo de muestra, cuántos casos estudiarás y cómo los vas a elegir (compendio, subtema 2.4). Usa la calculadora de muestra de «Mi protocolo». En la tercera columna escribe qué harías si no pudieras elegir al azar.",
 "columnas": [
  [
   "uno",
   "Mi estudio",
   "#2E6FA8"
  ],
  [
   "dos",
   "Cómo lo haré",
   "#3F7A4F"
  ],
  [
   "tres",
   "Si no puedo al azar",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "poblacion",
   "Población",
   "¿Todos los casos que cumplen las características?"
  ],
  [
   "unidad",
   "Unidad de análisis",
   "¿A quiénes o qué vas a medir?"
  ],
  [
   "tipo",
   "Tipo de muestra",
   "Probabilística o no probabilística, y de qué tipo."
  ],
  [
   "tamano",
   "Cuántos casos",
   "El número y de dónde sale: calculadora, toda la población o saturación."
  ],
  [
   "seleccion",
   "Cómo los elegirás",
   "Paso a paso: la lista, el sorteo o el criterio."
  ]
 ],
 "respuestas": {
  "poblacion": [
   "La población completa y delimitada.",
   "La población completa y delimitada.",
   "La población completa y delimitada."
  ],
  "unidad": [
   "La unidad de análisis.",
   "La unidad de análisis.",
   "La unidad de análisis."
  ],
  "tipo": [
   "El tipo de muestra.",
   "El tipo de muestra.",
   "El tipo de muestra."
  ],
  "tamano": [
   "El tamaño con su justificación.",
   "El tamaño con su justificación.",
   "El tamaño con su justificación."
  ],
  "seleccion": [
   "El procedimiento de selección.",
   "El procedimiento de selección.",
   "El procedimiento de selección."
  ]
 },
 "ejemplo": {
  "caso": "🥐 Los clientes de una panadería (tú escribe sobre tu propio estudio)",
  "celdas": {
   "poblacion_uno": "Los clientes que compran en la panadería durante marzo de 2027.",
   "poblacion_dos": "Unos seiscientos, según los tickets del mes anterior.",
   "poblacion_tres": "Los clientes que lleguen los días que pueda ir.",
   "unidad_uno": "Cada cliente que compra.",
   "unidad_dos": "Un cliente por ticket.",
   "unidad_tres": "Cada cliente que acepte contestar.",
   "tipo_uno": "Probabilística aleatoria simple.",
   "tipo_dos": "Sorteo con los números de ticket.",
   "tipo_tres": "No probabilística por conveniencia.",
   "tamano_uno": "Doscientos treinta y cuatro clientes.",
   "tamano_dos": "Calculadora: noventa y cinco por ciento de confianza y cinco de error.",
   "tamano_tres": "Los que pueda en dos semanas; no podré generalizar.",
   "seleccion_uno": "Numerar los tickets y sortear.",
   "seleccion_dos": "Generar números al azar y encuestar a esos clientes.",
   "seleccion_tres": "Encuestar a quien salga de la panadería de ocho a diez."
  }
 }
};

CUADROS['cuestionario'] = {
 "id": "act-cuestionario",
 "ind": "tarea-cuestionario",
 "clave": "cuestionario",
 "titulo": "El borrador del cuestionario",
 "kicker": "Programa ITES 2.5 · Etapa ocho: la recolección",
 "archivo": "Borrador_cuestionario",
 "ayuda": "Cada columna es el estudio de un integrante. Pasen de la variable a la pregunta: elijan una variable, una de sus dimensiones, un indicador y escriban una pregunta cerrada y una afirmación tipo Likert (compendio, subtema 2.5). La fila marcada <b>🔎 Investiga</b> pide un cuestionario real publicado sobre un tema parecido.",
 "columnas": [
  [
   "uno",
   "Integrante uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Integrante dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Integrante tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "variable",
   "Variable",
   "La que van a medir, con su definición operacional."
  ],
  [
   "dimension",
   "Dimensión",
   "Una de las partes de la variable."
  ],
  [
   "indicador",
   "Indicador",
   "Lo observable que mide esa dimensión."
  ],
  [
   "cerrada",
   "Pregunta cerrada",
   "Con sus opciones de respuesta."
  ],
  [
   "likert",
   "Afirmación tipo Likert",
   "Una sola idea, neutra, sin doble negación."
  ],
  [
   "real",
   "Un cuestionario publicado",
   "Autor, año y qué mide un cuestionario real parecido.",
   true
  ]
 ],
 "respuestas": {
  "variable": [
   "La variable y cómo se mide.",
   "La variable y cómo se mide.",
   "La variable y cómo se mide."
  ],
  "dimension": [
   "Una dimensión de la variable.",
   "Una dimensión de la variable.",
   "Una dimensión de la variable."
  ],
  "indicador": [
   "Un indicador observable.",
   "Un indicador observable.",
   "Un indicador observable."
  ],
  "cerrada": [
   "Una pregunta cerrada con opciones.",
   "Una pregunta cerrada con opciones.",
   "Una pregunta cerrada con opciones."
  ],
  "likert": [
   "Una afirmación neutra con escala de acuerdo.",
   "Una afirmación neutra con escala de acuerdo.",
   "Una afirmación neutra con escala de acuerdo."
  ],
  "real": [
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real.",
   "Respuesta abierta: una referencia real."
  ]
 },
 "ejemplo": {
  "caso": "🍕 Las pizzerías (ustedes escriban sobre sus propios temas)",
  "celdas": {
   "variable_uno": "Satisfacción: calificación del uno al cinco al terminar.",
   "variable_dos": "Frecuencia de consumo: veces al mes que pide pizza.",
   "variable_tres": "Tiempo de entrega: minutos desde el pedido.",
   "dimension_uno": "El sabor.",
   "dimension_dos": "Pedidos a domicilio.",
   "dimension_tres": "Entrega a domicilio.",
   "indicador_uno": "Qué tan de acuerdo está con que la pizza estaba sabrosa.",
   "indicador_dos": "Número de pedidos a domicilio en el último mes.",
   "indicador_tres": "Minutos que recuerda haber esperado.",
   "cerrada_uno": "¿Volvería a pedir aquí? Sí / No / No sé.",
   "cerrada_dos": "¿Cuántas veces pidió pizza a domicilio en el último mes? Ninguna / Una / Dos o tres / Cuatro o más.",
   "cerrada_tres": "¿Cuánto esperó? Menos de treinta minutos / De treinta a cuarenta y cinco / Más de cuarenta y cinco.",
   "likert_uno": "La pizza llegó caliente a mi mesa.",
   "likert_dos": "Pedir a domicilio me resulta cómodo.",
   "likert_tres": "El tiempo de entrega fue adecuado.",
   "real_uno": "(Aquí va su referencia real.)",
   "real_dos": "(Aquí va su referencia real.)",
   "real_tres": "(Aquí va su referencia real.)"
  }
 }
};

CUADROS['prueba-piloto'] = {
 "id": "act-prueba-piloto",
 "ind": "tarea-prueba-piloto",
 "clave": "pruebaPiloto",
 "titulo": "Mi prueba piloto",
 "kicker": "Programa ITES 2.5 · Etapa ocho: la recolección",
 "archivo": "Prueba_piloto",
 "ayuda": "Individual. Aplica tu cuestionario o tu guía de entrevista a cuatro o cinco personas parecidas a tu muestra. Anota qué pasó y qué vas a corregir antes de aplicarlo en las vacaciones (compendio, subtema 2.5).",
 "columnas": [
  [
   "uno",
   "Lo que pasó",
   "#2E6FA8"
  ],
  [
   "dos",
   "Lo que voy a corregir",
   "#3F7A4F"
  ],
  [
   "tres",
   "Cómo quedó",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "quienes",
   "A quiénes lo apliqué",
   "Cuántas personas y por qué se parecen a tu muestra."
  ],
  [
   "tiempo",
   "Cuánto tardaron",
   "En minutos. ¿Es demasiado?"
  ],
  [
   "confusa",
   "Pregunta que no se entendió",
   "Cuál fue y qué contestaron."
  ],
  [
   "opciones",
   "Opciones que faltaron",
   "¿Alguien no encontró su respuesta?"
  ],
  [
   "final",
   "Versión corregida",
   "Cómo queda la pregunta después de corregirla."
  ]
 ],
 "respuestas": {
  "quienes": [
   "Personas parecidas a la muestra.",
   "Personas parecidas a la muestra.",
   "Personas parecidas a la muestra."
  ],
  "tiempo": [
   "El tiempo de aplicación.",
   "El tiempo de aplicación.",
   "El tiempo de aplicación."
  ],
  "confusa": [
   "Una pregunta confusa identificada.",
   "Una pregunta confusa identificada.",
   "Una pregunta confusa identificada."
  ],
  "opciones": [
   "Opciones que faltaron o sobraron.",
   "Opciones que faltaron o sobraron.",
   "Opciones que faltaron o sobraron."
  ],
  "final": [
   "La pregunta corregida.",
   "La pregunta corregida.",
   "La pregunta corregida."
  ]
 },
 "ejemplo": {
  "caso": "🍔 Las hamburgueserías (tú escribe sobre tu propio instrumento)",
  "celdas": {
   "quienes_uno": "Cinco compañeros que comen hamburguesas al menos una vez al mes.",
   "quienes_dos": "Agregar a una persona mayor, porque mi muestra incluye adultos.",
   "quienes_tres": "Cinco personas, de dieciocho a sesenta años.",
   "tiempo_uno": "Tardaron de seis a nueve minutos.",
   "tiempo_dos": "Quitar dos preguntas repetidas.",
   "tiempo_tres": "Ahora tardan cinco minutos.",
   "confusa_uno": "«¿Con qué frecuencia consume comida rápida?»: no sabían si contaba el pollo frito.",
   "confusa_dos": "Decir qué cuenta como comida rápida.",
   "confusa_tres": "«¿Cuántas veces comió hamburguesa o pollo frito el último mes?»",
   "opciones_uno": "Dos no encontraron su respuesta en el precio.",
   "opciones_dos": "Agregar «más de doscientos pesos».",
   "opciones_tres": "Cinco rangos de precio.",
   "final_uno": "La escala tenía tres opciones y todos elegían la de en medio.",
   "final_dos": "Pasarla a cinco opciones.",
   "final_tres": "Escala de Likert de cinco puntos."
  }
 }
};

CUADROS['libro-codigos'] = {
 "id": "act-libro-codigos",
 "ind": "tarea-libro-codigos",
 "clave": "libroCodigos",
 "titulo": "Mi libro de códigos",
 "kicker": "Programa ITES 3.1 · Etapa nueve: codificar y tabular",
 "archivo": "Libro_codigos",
 "ayuda": "Individual. Elige tres variables de tu instrumento. Para cada una escribe la pregunta, qué número le toca a cada respuesta, qué código usarás cuando no contesten, el nombre corto de la columna y la primera frecuencia que obtuviste (compendio, subtema 3.1).",
 "columnas": [
  [
   "uno",
   "Variable uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Variable dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Variable tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "pregunta",
   "Pregunta del instrumento",
   "Tal como aparece en tu cuestionario."
  ],
  [
   "codigos",
   "Códigos de cada respuesta",
   "Qué número le toca a cada opción."
  ],
  [
   "sin",
   "Código de sin respuesta",
   "El número que usarás si no contestaron."
  ],
  [
   "columna",
   "Nombre de la columna",
   "Corto y claro, como P3_bebida."
  ],
  [
   "frecuencia",
   "Primera frecuencia",
   "Cuántos eligieron cada respuesta, con su porcentaje."
  ]
 ],
 "respuestas": {
  "pregunta": [
   "La pregunta textual.",
   "La pregunta textual.",
   "La pregunta textual."
  ],
  "codigos": [
   "Un código para cada respuesta.",
   "Un código para cada respuesta.",
   "Un código para cada respuesta."
  ],
  "sin": [
   "Un código especial, como noventa y nueve.",
   "Un código especial, como noventa y nueve.",
   "Un código especial, como noventa y nueve."
  ],
  "columna": [
   "Un nombre de columna claro.",
   "Un nombre de columna claro.",
   "Un nombre de columna claro."
  ],
  "frecuencia": [
   "Frecuencias y porcentajes de la variable.",
   "Frecuencias y porcentajes de la variable.",
   "Frecuencias y porcentajes de la variable."
  ]
 },
 "ejemplo": {
  "caso": "🍩 Una cafetería de donas (tú escribe sobre tus propios datos)",
  "celdas": {
   "pregunta_uno": "¿Qué bebida pidió hoy?",
   "pregunta_dos": "¿Cuántas veces al mes viene?",
   "pregunta_tres": "«El servicio fue rápido.»",
   "codigos_uno": "1 = café, 2 = té, 3 = chocolate, 4 = jugo.",
   "codigos_dos": "Número tal cual: cero, uno, dos…",
   "codigos_tres": "1 = totalmente en desacuerdo … 5 = totalmente de acuerdo.",
   "sin_uno": "99.",
   "sin_dos": "99.",
   "sin_tres": "99.",
   "columna_uno": "P1_bebida",
   "columna_dos": "P2_visitas",
   "columna_tres": "P5_rapidez",
   "frecuencia_uno": "Café 48 (40 %), té 12 (10 %), chocolate 36 (30 %), jugo 24 (20 %).",
   "frecuencia_dos": "Media de 3.2 visitas; mediana de 3.",
   "frecuencia_tres": "De acuerdo o totalmente de acuerdo: 70 %."
  }
 }
};

CUADROS['interpreta-resultados'] = {
 "id": "act-interpreta-resultados",
 "ind": "tarea-interpreta-resultados",
 "clave": "interpretaResultados",
 "titulo": "Interpreta tus resultados",
 "kicker": "Programa ITES 3.2 · Etapa nueve: el análisis",
 "archivo": "Interpreta_resultados",
 "ayuda": "Individual. Elige tres resultados de tus propios datos. De cada uno escribe el dato, qué significa para tu pregunta de investigación, cómo se compara con lo que dice tu marco teórico y qué recomendarías (compendio, subtema 3.2). Si tu estudio es cualitativo, en lugar del dato escribe una categoría y una cita textual.",
 "columnas": [
  [
   "uno",
   "Resultado uno",
   "#2E6FA8"
  ],
  [
   "dos",
   "Resultado dos",
   "#3F7A4F"
  ],
  [
   "tres",
   "Resultado tres",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "dato",
   "El dato",
   "El número, la tabla o la gráfica; o la categoría con una cita textual."
  ],
  [
   "significa",
   "Qué significa para mi pregunta",
   "Conéctalo con tu objetivo o tu hipótesis."
  ],
  [
   "compara",
   "Cómo se compara con mi marco teórico",
   "¿Coincide o difiere de lo que encontraron otros? Cítalos."
  ],
  [
   "recomienda",
   "Qué recomendaría",
   "Una acción concreta para el negocio o un estudio futuro."
  ]
 ],
 "respuestas": {
  "dato": [
   "Un resultado concreto.",
   "Un resultado concreto.",
   "Un resultado concreto."
  ],
  "significa": [
   "Interpretación conectada con la pregunta.",
   "Interpretación conectada con la pregunta.",
   "Interpretación conectada con la pregunta."
  ],
  "compara": [
   "Comparación con la literatura, citada.",
   "Comparación con la literatura, citada.",
   "Comparación con la literatura, citada."
  ],
  "recomienda": [
   "Una recomendación coherente con el dato.",
   "Una recomendación coherente con el dato.",
   "Una recomendación coherente con el dato."
  ]
 },
 "ejemplo": {
  "caso": "🍣 Un restaurante de sushi (tú escribe sobre tus propios datos)",
  "celdas": {
   "dato_uno": "El 62 % de los clientes esperó más de quince minutos.",
   "dato_dos": "Correlación de menos cero punto sesenta y cinco entre espera y satisfacción.",
   "dato_tres": "Categoría «la frescura»: «aquí el pescado sí sabe a mar».",
   "significa_uno": "La espera es un problema en la mayoría de las visitas.",
   "significa_dos": "Mi hipótesis se sostiene: a más espera, menos satisfacción.",
   "significa_tres": "Los clientes valoran más la frescura que el precio.",
   "compara_uno": "Es más alto que lo que encontró López (2021) en Mérida, un 40 %.",
   "compara_dos": "Coincide con Cruz y Pech (2021), que hallaron una relación parecida.",
   "compara_tres": "Se parece a lo que describe Chi (2023) sobre mariscos frescos.",
   "recomienda_uno": "Preparar antes los rollos más pedidos en las horas pico.",
   "recomienda_dos": "Medir otra vez después de reorganizar la cocina.",
   "recomienda_tres": "Destacar el origen del pescado en el menú."
  }
 }
};

CUADROS['resumen-reporte'] = {
 "id": "act-resumen-reporte",
 "ind": "tarea-resumen-reporte",
 "clave": "resumenReporte",
 "titulo": "El resumen de mi reporte",
 "kicker": "Programa ITES 3.3 · Etapa diez: el reporte",
 "archivo": "Resumen_reporte",
 "ayuda": "Individual. Escribe el resumen de tu reporte en cinco partes breves. En la primera columna, la versión larga; en la segunda, la versión de una sola oración para tu presentación; en la tercera, qué tabla o gráfica lo respalda (compendio, subtema 3.3).",
 "columnas": [
  [
   "uno",
   "Lo que va en el reporte",
   "#2E6FA8"
  ],
  [
   "dos",
   "En una oración para presentar",
   "#3F7A4F"
  ],
  [
   "tres",
   "Qué tabla o gráfica lo respalda",
   "#8E5BA8"
  ]
 ],
 "filas": [
  [
   "proposito",
   "Propósito",
   "Qué se quiso saber y por qué."
  ],
  [
   "metodo",
   "Método",
   "Diseño, muestra e instrumento, en pasado."
  ],
  [
   "resultados",
   "Resultados principales",
   "Los dos o tres hallazgos más importantes."
  ],
  [
   "conclusion",
   "Conclusión",
   "La respuesta a tu pregunta de investigación."
  ],
  [
   "limitacion",
   "Una limitación",
   "Algo que no salió como se planeó o que limita lo que puedes afirmar."
  ]
 ],
 "respuestas": {
  "proposito": [
   "El objetivo y su razón.",
   "El objetivo y su razón.",
   "El objetivo y su razón."
  ],
  "metodo": [
   "Cómo se hizo, en pasado.",
   "Cómo se hizo, en pasado.",
   "Cómo se hizo, en pasado."
  ],
  "resultados": [
   "Hallazgos con datos.",
   "Hallazgos con datos.",
   "Hallazgos con datos."
  ],
  "conclusion": [
   "Respuesta a la pregunta.",
   "Respuesta a la pregunta.",
   "Respuesta a la pregunta."
  ],
  "limitacion": [
   "Una limitación honesta.",
   "Una limitación honesta.",
   "Una limitación honesta."
  ]
 },
 "ejemplo": {
  "caso": "🥗 Una barra de ensaladas (tú escribe sobre tu propio estudio)",
  "celdas": {
   "proposito_uno": "Se quiso describir qué ingredientes eligen más los clientes, para ajustar las compras.",
   "proposito_dos": "Saber qué ingredientes piden más para comprar mejor.",
   "proposito_tres": "—",
   "metodo_uno": "Diseño no experimental transversal; se registraron los pedidos de ciento veinte clientes durante dos semanas.",
   "metodo_dos": "Registramos ciento veinte pedidos en dos semanas.",
   "metodo_tres": "Tabla uno: la muestra.",
   "resultados_uno": "La lechuga y el pollo aparecieron en el 80 % de los pedidos; la quinoa, en el 10 %.",
   "resultados_dos": "Casi todos piden pollo; casi nadie, quinoa.",
   "resultados_tres": "Figura uno: gráfica de barras por ingrediente.",
   "conclusion_uno": "Conviene comprar más pollo y menos quinoa.",
   "conclusion_dos": "Hay que comprar distinto.",
   "conclusion_tres": "Figura uno.",
   "limitacion_uno": "Solo se registraron días entre semana.",
   "limitacion_dos": "Faltan los fines de semana.",
   "limitacion_tres": "—"
  }
 }
};
