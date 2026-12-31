import { describe, expect, it } from 'vitest';
import {
  agregarDia, agregarSitio, codificarPlan, contarSitios, decodificarPlan, diaDeSitio, formatearMinutos,
  guardarPlan, leerPlan, MAX_DIAS, mensajePlan, moverSitio, normalizarPlan, paradasDeMiPlan, pasarADia,
  PLAN_VACIO, quitarDia, quitarSitio, resumenDia,
} from './miPlan';

const A = 'otanche';
const B = 'coscuez';
const C = 'san-martin';
const plan = (dias, extra) => ({ ...PLAN_VACIO, dias, ...extra });
const abrir = (enlace) => decodificarPlan(new URLSearchParams(enlace));

const almacenFalso = () => {
  const datos = new Map();
  return { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v) };
};

describe('organizar el plan', () => {
  it('agrega al último día y no repite sitios', () => {
    const p = agregarSitio(plan([[A], []]), B);
    expect(p.dias).toEqual([[A], [B]]);
    expect(agregarSitio(p, A)).toBe(p);
    expect(contarSitios(p)).toBe(2);
    expect(diaDeSitio(p, B)).toBe(2);
    expect(diaDeSitio(p, C)).toBeNull();
  });

  it('cambia el orden dentro del día sin salirse de los extremos', () => {
    const p = plan([[A, B, C]]);
    expect(moverSitio(p, C, -1).dias).toEqual([[A, C, B]]);
    expect(moverSitio(p, A, 1).dias).toEqual([[B, A, C]]);
    expect(moverSitio(p, A, -1).dias).toEqual([[A, B, C]]);
    expect(moverSitio(p, C, 1).dias).toEqual([[A, B, C]]);
    expect(p.dias).toEqual([[A, B, C]]);
  });

  it('pasa un sitio a otro día y lo quita', () => {
    const p = pasarADia(plan([[A, B], [C]]), A, 2);
    expect(p.dias).toEqual([[B], [C, A]]);
    expect(pasarADia(p, A, 2)).toBe(p);
    expect(pasarADia(p, A, 5)).toBe(p);
    expect(quitarSitio(p, C).dias).toEqual([[B], [A]]);
  });

  it('limita los días y solo quita los vacíos', () => {
    let p = PLAN_VACIO;
    for (let i = 0; i < MAX_DIAS + 3; i++) p = agregarDia(p);
    expect(p.dias).toHaveLength(MAX_DIAS);
    expect(quitarDia(plan([[A], [], [B]]), 2).dias).toEqual([[A], [B]]);
    expect(quitarDia(plan([[A], [B]]), 2).dias).toEqual([[A], [B]]);
    expect(quitarDia(PLAN_VACIO, 1)).toBe(PLAN_VACIO);
  });

  it('numera las paradas de corrido entre días', () => {
    const paradas = paradasDeMiPlan(plan([[A], [B, C]]));
    expect(paradas.map((p) => [p.sitio.id, p.dia, p.numero])).toEqual([[A, 1, 1], [B, 2, 2], [C, 2, 3]]);
  });
});

describe('tiempo de visita', () => {
  it('suma los tiempos conocidos y cuenta los pendientes', () => {
    expect(resumenDia([{ tiempoVisitaMin: 90 }, {}])).toEqual({ minutos: 90, pendientes: 1, cargado: false });
  });

  it('avisa por muchas paradas o por muchas horas', () => {
    expect(resumenDia([{}, {}, {}]).cargado).toBe(false);
    expect(resumenDia([{}, {}, {}, {}]).cargado).toBe(true);
    expect(resumenDia([{ tiempoVisitaMin: 360 }]).cargado).toBe(false);
    expect(resumenDia([{ tiempoVisitaMin: 200 }, { tiempoVisitaMin: 200 }]).cargado).toBe(true);
  });

  it('escribe horas y minutos', () => {
    expect([45, 120, 90, 0].map(formatearMinutos)).toEqual(['45 min', '2 h', '1 h 30 min', '0 min']);
  });
});

describe('guardado', () => {
  it('recupera el plan guardado', () => {
    const almacen = almacenFalso();
    const p = plan([[A], [], [B]], { fecha: '2027-02-15', personas: 4 });
    expect(guardarPlan(almacen, p)).toBe(true);
    expect(leerPlan(almacen)).toEqual(p);
  });

  it('empieza vacío si no hay datos, están dañados o el navegador los bloquea', () => {
    expect(leerPlan(almacenFalso())).toEqual(PLAN_VACIO);
    expect(leerPlan({ getItem: () => '{roto' })).toEqual(PLAN_VACIO);
    expect(leerPlan(null)).toEqual(PLAN_VACIO);
    expect(guardarPlan(null, PLAN_VACIO)).toBe(false);
  });

  it('descarta sitios desconocidos o repetidos y datos imposibles', () => {
    expect(normalizarPlan({ dias: [[A, 'no-existe', A], [A, B], 'x'], fecha: '2027-02-31', personas: 0 }))
      .toEqual({ dias: [[A], [B], []], fecha: '', personas: null });
  });
});

describe('enlace para compartir', () => {
  it('conserva días, orden, fecha y personas', () => {
    const p = plan([[A, B], [C]], { fecha: '2027-02-15', personas: 4 });
    expect(abrir(codificarPlan(p))).toEqual({ plan: p, omitidos: 0 });
  });

  it('no incluye los días vacíos', () => {
    expect(abrir(codificarPlan(plan([[], [A], [], [B]]))).plan.dias).toEqual([[A], [B]]);
  });

  it('informa los sitios que ya no existen', () => {
    expect(abrir('p=no-existe_otanche')).toEqual({ plan: plan([[A]]), omitidos: 1 });
    expect(abrir('p=no-existe').plan.dias).toEqual([[]]);
    expect(abrir('')).toBeNull();
  });

  it('escribe el mensaje de WhatsApp con el enlace al final', () => {
    const texto = mensajePlan(plan([[A], [], [B]], { fecha: '2027-02-15', personas: 4 }), 'https://x.co/mi-plan?p=1');
    expect(texto).toContain('(2 días)');
    expect(texto).toContain('15 de febrero de 2027');
    expect(texto).toContain('Personas: 4');
    expect(texto).toContain('Día 1\n- Otanche\n\nDía 2\n- Coscuez');
    expect(texto).toContain('sitios de ejemplo');
    expect(texto.endsWith('https://x.co/mi-plan?p=1')).toBe(true);
  });
});
