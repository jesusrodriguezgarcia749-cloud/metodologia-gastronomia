// materia.js — lo que distingue a esta plataforma de las demás del Aula Virtual.
// Fechas del calendario oficial ITES 27-2 (escolarizado). Si la coordinación mueve un examen,
// basta con cambiar «cortes» (y la fecha del evento en data/curso.json).
export const MATERIA = {
  id: 'metodologia-gastronomia',
  nombre: 'Metodología de la Investigación aplicada a la Gastronomía',
  grupo: '8.º cuatrimestre · Artes Culinarias · turno escolarizado',
  area: 'gastronomia',
  prefijo: 'mg',
  carrera: 'Artes Culinarias',
  // Constructor del protocolo: true = ruta completa (con aplicación, análisis y reporte);
  // false = hasta el diseño del instrumento, sin aplicarlo.
  protocoloCompleto: true,
  turno: 'escolarizado',
  parciales: ["p1", "p2", "final"],
  // Clases hasta esta fecha (inclusive) cuentan para ese parcial; después, para el Examen Final.
  cortes: [["2027-02-19", "p1"], ["2027-04-02", "p2"]],
  inicio: '2027-01-04',
  fin: '2027-04-15',
  // Meta de participaciones en clase para los 10 puntos de cada parcial.
  metaParticipacion: {"p1": 4, "p2": 4, "final": 4},
  // Temas cuyas actividades de aprendizaje cuentan (15 pts) en cada parcial. Vacío = aún sin asignar.
  actividadesParcial: { p1: [1, 2, 3, 4, 5, 6, 7, 8], p2: [9, 10, 11, 12, 13], final: [14, 15, 16, 17] },
  // Cierre de las actividades de cada parcial: la víspera del examen, a las 23:59.
  cierreActividades: { p1: '2027-02-16T23:59', p2: '2027-03-30T23:59', final: '2027-04-13T23:59' },
};
export const PARCIALES_M = MATERIA.parciales;
export const NOMBRE_P = { p1: 'Parcial 1', p2: 'Parcial 2', final: 'Examen Final' };
export const parcialDeFecha = f => {
  if (!f) return PARCIALES_M[0];
  const c = MATERIA.cortes.find(([hasta]) => f <= hasta);
  return c ? c[1] : 'final';
};
// El Examen Final con estructura propia (80/15/5) solo existe en el turno escolarizado.
export const finalEspecial = p => p === 'final' && MATERIA.turno !== 'ejecutivo';
