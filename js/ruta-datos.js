// ruta-datos.js — «Clase autoguiada»: una clase que el alumno recorre solo, por estaciones que se desbloquean.
// Se guarda en grupos/{g}/alumnos/{a}/atlas/{RUTA.ind}:
//   hechas.{estación} = ms · checks.{tarjeta} = { ok, intentos } · juego = { bien, total }
//   salida.{p1,p2,p3} · bitacora.{campo} · entregado = { t }
// Cuenta como tarea del Parcial 2 (dig-clase-autoguiada). (La bitácora de la conferencia se quitó: R.bitacora es opcional.)

const palabras = t => (String(t || '').trim().match(/\S+/g) || []).length;
const r1 = n => Math.round(n * 10) / 10;

export const MIN_SALIDA = 15;     // palabras por respuesta de salida
export const MIN_BITACORA = 8;    // palabras por campo de la bitácora

export const RUTAS = {}; // Las rutas eran de Epistemología; esta materia no las usa.

// Calificación sugerida (sobre 10): 6 puntos por las estaciones terminadas (una cada una),
// 1 por las tarjetas acertadas al primer intento y 3 por el boleto de salida (uno por respuesta completa).
export function sugerirRuta(R, S) {
  S = S || {};
  const est = R.estaciones, hechas = est.filter(e => (S.hechas || {})[e.id]).length;
  const tarjetas = est.filter(e => e.tipo === 'leccion').flatMap(e => e.tarjetas.map((_, i) => `${e.id}_${i}`));
  const primera = tarjetas.filter(k => { const c = (S.checks || {})[k]; return c && c.ok && (c.intentos || 1) === 1; }).length;
  const sal = est.find(e => e.tipo === 'salida'), resp = sal ? sal.preguntas.filter(([k]) => palabras((S.salida || {})[k]) >= MIN_SALIDA).length : 0;
  const nota = 6 * hechas / est.length + (tarjetas.length ? primera / tarjetas.length : 0) + (sal ? 3 * resp / sal.preguntas.length : 0);
  return { nota: r1(nota), hechas, total: est.length, primera, tarjetas: tarjetas.length, resp, preguntas: sal ? sal.preguntas.length : 0,
    detalle: `${hechas}/${est.length} estaciones · ${primera}/${tarjetas.length} tarjetas al primer intento · salida ${resp}/${sal ? sal.preguntas.length : 0}` };
}
export const bitacoraCompleta = (R, S) => { if (!R.bitacora) return false; const B = (S && S.bitacora) || {}; return R.bitacora.campos.every(([k]) => palabras(B[k]) >= (k === 'tema' ? 2 : MIN_BITACORA)); };
export const bitacoraAvance = (R, S) => { if (!R.bitacora) return 0; const B = (S && S.bitacora) || {}; return R.bitacora.campos.filter(([k]) => palabras(B[k]) >= (k === 'tema' ? 2 : MIN_BITACORA)).length; };
