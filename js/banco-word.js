// banco-word.js — Descarga en Word el banco de preguntas completo para el docente.
// Cada pregunta de Actividades aparece junto a su gemela del examen (misma idea, otra redacción y
// distractores más fuertes), con la respuesta correcta marcada y su explicación.
// alcance: 'todo' | 'p1' | 'final'. Lo usa el Panel docente (Examen en línea → Banco de preguntas).
import { DocITES, COLORES_ITES as C } from './docx-ites.js?v=2026102708';
import { MATERIA } from './materia.js';

const NTEMAS = 17;
const LETRAS = ['a', 'b', 'c', 'd', 'e', 'f'];
const TIPO = { opcion_multiple: 'Opción múltiple', caso: 'Caso', verdadero_falso: 'Verdadero o falso', relacionar: 'Relacionar', completar: 'Completar', jerarquizar: 'Jerarquizar' };
const json = async u => { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw new Error(u); return r.json(); };

function reactivo(d, r, etiqueta, color) {
  d.p([[`${etiqueta}  `, { b: true, color, tam: 9, caps: true }], [`${TIPO[r.tipo] || r.tipo} · ${r.id} · subtema ${r.subtema}`, { color: C.suave, tam: 9 }]], { despues: 40, keep: true });
  d.p([[r.pregunta, { b: true, tam: 11 }]], { despues: 60, keep: true });
  if (r.tipo === 'relacionar') {
    d.tabla([['Izquierda', 'Derecha'], ...r.pares.map(p => [p.izquierda, p.derecha])], { anchos: [4680, 4680] });
  } else {
    (r.opciones || []).forEach((o, k) => {
      const ok = k === r.correcta;
      d.p([[`${LETRAS[k]})  `, { b: true, color: ok ? '2E7D4F' : C.suave }], [o, ok ? { b: true, color: '2E7D4F' } : {}], ...(ok ? [['   ✓ correcta', { b: true, color: '2E7D4F', tam: 9 }]] : [])], { despues: 20, sangria: 360, keep: true });
    });
  }
  d.p([['Explicación: ', { b: true, color: C.suave, tam: 10 }], [r.explicacion || '', { i: true, color: C.suave, tam: 10 }]], { despues: 160, sangria: 360 });
}

export async function descargarBanco(alcance = 'todo') {
  const temas = await Promise.all(Array.from({ length: NTEMAS }, (_, i) => json(`data/actividades_bloque${i + 1}.json`).then(b => ({ n: i + 1, ...b })).catch(() => null)));
  const vacio = () => ({ reactivos: [] });
  const [p1, p2, fin] = await Promise.all([json('data/examen_p1.json').catch(vacio), json('data/examen_p2.json').catch(vacio), json('data/examen_final.json').catch(vacio)]);
  const gemelaDe = new Map();
  fin.reactivos.forEach(r => gemelaDe.set(r.gemela, { ...r }));
  [[p1, 'idP1'], [p2, 'idP2']].forEach(([ex, k]) => ex.reactivos.forEach(r => { const g = gemelaDe.get(r.gemela); if (g) g[k] = r.id; else gemelaDe.set(r.gemela, { ...r, [k]: r.id }); }));

  const entra = t => alcance === 'todo' || alcance === 'final' || (MATERIA.actividadesParcial[alcance] || []).includes(t.n);
  const lista = temas.filter(Boolean).filter(entra);
  const totalAct = lista.reduce((s, t) => s + t.reactivos.length, 0);

  const d = new DocITES({ carrera: MATERIA.carrera });
  await d.cargarLogo('assets/escudo.png', null);
  const titulos = { todo: 'Banco completo de preguntas', p1: 'Banco de preguntas del Parcial 1', p2: 'Banco de preguntas del Parcial 2', final: 'Banco de preguntas del Examen Final' };
  d.portada({ kicker: 'Material del docente · con respuestas', titulo: titulos[alcance], subtitulo: 'Actividades de aprendizaje y sus gemelas del examen', fecha: new Date() });

  d.h1('Cómo está armado este banco');
  d.p('Cada pregunta de las Actividades de aprendizaje tiene una gemela en el examen. La gemela mide lo mismo, pero con otra redacción o un caso nuevo y distractores más difíciles, para que el examen no se conteste de memoria. La respuesta correcta está marcada en verde; en la plataforma, el orden de las opciones se baraja para cada alumno.', { despues: 160 });
  d.tabla([
    ['Parte', 'Preguntas', 'Cómo se usa'],
    ['Actividades de aprendizaje', String(totalAct), 'Se repiten hasta contestar todo bien; al terminar un tema, la plataforma suma sus puntos.'],
    ['Examen Parcial 1', String(p1.reactivos.length), `${p1.config?.preguntasPorExamen || 30} preguntas al azar por alumno, en ${p1.config?.minutos || 60} minutos, repartidas por subtema.`],
    ...(p2.reactivos.length ? [['Examen Parcial 2', String(p2.reactivos.length), `${p2.config?.preguntasPorExamen || 30} preguntas al azar por alumno, en ${p2.config?.minutos || 60} minutos, repartidas por subtema.`]] : []),
    ['Examen Final', String(fin.reactivos.length), `${fin.config?.preguntasPorExamen || 40} preguntas al azar por alumno: ${fin.config?.reparto || 'de todo el curso'}.`],
  ], { anchos: [2600, 1400, 5360] });
  d.nota(p2.reactivos.length ? 'Las gemelas del Tema uno sirven para el Parcial 1, las del Tema dos para el Parcial 2, y todas entran en el Examen Final.' : 'Las gemelas del Tema uno sirven para el Parcial 1 y también entran en el Examen Final.');
  d.saltoPagina();

  lista.forEach((t, ti) => {
    d.h1(`Tema de actividad ${t.n}`, t.bloque);
    t.reactivos.forEach((r, i) => {
      d.h2(`Pregunta ${i + 1}`, C.azafran, `subtema ${r.subtema}`);
      reactivo(d, r, 'Actividad', '2E6FA8');
      const g = gemelaDe.get(r.id);
      if (g) reactivo(d, { ...g, id: [g.idP1, g.idP2, g.id].filter(Boolean).join(' · ') }, g.idP1 ? 'Examen (Parcial 1 y Final)' : g.idP2 ? 'Examen (Parcial 2 y Final)' : 'Examen Final', 'C0503F');
    });
    if (ti < lista.length - 1) d.saltoPagina();
  });
  const fecha = new Date().toISOString().slice(0, 10);
  d.descargar(`Banco-de-preguntas-${MATERIA.carrera}-${alcance}-${fecha}.docx`);
  return { actividades: totalAct, temas: lista.length };
}
