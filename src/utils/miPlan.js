import { obtenerLugar } from './lugares';

/**
 * «Mi plan» del viajero: `dias` es una lista de días y cada día una lista
 * ordenada de ids de sitios. Un sitio aparece una sola vez en todo el plan.
 * Las funciones no modifican el plan que reciben: devuelven uno nuevo.
 */
export const PLAN_VACIO = { dias: [[]], fecha: '', personas: null };

export const MAX_DIAS = 7;
export const MAX_PERSONAS = 99;

/** Límites para avisar que un día queda muy cargado. No cuentan los traslados. */
export const MAX_PARADAS_DIA = 3;
export const MAX_MINUTOS_DIA = 6 * 60;

const CLAVE = 'veredeando:mi-plan';

/* ---------- Validación ---------- */

function normalizarFecha(fecha) {
  if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return '';
  const d = new Date(`${fecha}T00:00:00Z`);
  // Descarta fechas que no existen, como 2027-02-31.
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(fecha) ? fecha : '';
}

function normalizarPersonas(personas) {
  const n = Number(personas);
  return Number.isInteger(n) && n >= 1 && n <= MAX_PERSONAS ? n : null;
}

/** Plan válido a partir de datos guardados o recibidos por enlace: omite sitios desconocidos o repetidos. */
export function normalizarPlan(datos) {
  const vistos = new Set();
  const dias = (Array.isArray(datos?.dias) ? datos.dias : [])
    .slice(0, MAX_DIAS)
    .map((dia) => (Array.isArray(dia) ? dia : []).filter((id) => {
      if (vistos.has(id) || !obtenerLugar(id)) return false;
      vistos.add(id);
      return true;
    }));
  return {
    dias: dias.length > 0 ? dias : [[]],
    fecha: normalizarFecha(datos?.fecha),
    personas: normalizarPersonas(datos?.personas),
  };
}

/* ---------- Consultas ---------- */

export const contarSitios = (plan) => plan.dias.reduce((total, dia) => total + dia.length, 0);

/** Día (desde 1) en el que está el sitio, o null si no está en el plan. */
export function diaDeSitio(plan, sitioId) {
  const i = plan.dias.findIndex((dia) => dia.includes(sitioId));
  return i === -1 ? null : i + 1;
}

/** "45 min", "2 h", "1 h 30 min". */
export function formatearMinutos(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return [h > 0 && `${h} h`, (m > 0 || h === 0) && `${m} min`].filter(Boolean).join(' ');
}

/** Paradas en orden y numeradas, con la misma forma que las de un plan de empresa. */
export function paradasDeMiPlan(plan) {
  return plan.dias
    .flatMap((dia, i) => dia.map((sitioId) => ({ sitioId, dia: i + 1, sitio: obtenerLugar(sitioId) })))
    .map((parada, i) => ({
      ...parada,
      numero: i + 1,
      duracion: parada.sitio.tiempoVisitaMin ? formatearMinutos(parada.sitio.tiempoVisitaMin) : null,
    }));
}

/**
 * Tiempo de visita de un día y si queda muy cargado. `pendientes` cuenta los
 * sitios sin tiempo confirmado, que no se suman.
 */
export function resumenDia(sitios) {
  const minutos = sitios.reduce((total, s) => total + (s.tiempoVisitaMin ?? 0), 0);
  return {
    minutos,
    pendientes: sitios.filter((s) => !s.tiempoVisitaMin).length,
    cargado: sitios.length > MAX_PARADAS_DIA || minutos > MAX_MINUTOS_DIA,
  };
}

/* ---------- Cambios ---------- */

const conDias = (plan, dias) => ({ ...plan, dias });

/** Agrega el sitio al final del último día. */
export function agregarSitio(plan, sitioId) {
  if (diaDeSitio(plan, sitioId)) return plan;
  const ultimo = plan.dias.length - 1;
  return conDias(plan, plan.dias.map((dia, i) => (i === ultimo ? [...dia, sitioId] : dia)));
}

export function quitarSitio(plan, sitioId) {
  return conDias(plan, plan.dias.map((dia) => dia.filter((id) => id !== sitioId)));
}

/** Sube (-1) o baja (1) un sitio dentro de su día. */
export function moverSitio(plan, sitioId, paso) {
  return conDias(plan, plan.dias.map((dia) => {
    const desde = dia.indexOf(sitioId);
    const hasta = desde + paso;
    if (desde === -1 || hasta < 0 || hasta >= dia.length) return dia;
    const copia = [...dia];
    copia.splice(desde, 1);
    copia.splice(hasta, 0, sitioId);
    return copia;
  }));
}

/** Pasa el sitio al final de otro día (desde 1). */
export function pasarADia(plan, sitioId, dia) {
  if (!plan.dias[dia - 1] || diaDeSitio(plan, sitioId) === dia) return plan;
  const sinSitio = quitarSitio(plan, sitioId);
  return conDias(plan, sinSitio.dias.map((ids, i) => (i === dia - 1 ? [...ids, sitioId] : ids)));
}

export function agregarDia(plan) {
  return plan.dias.length >= MAX_DIAS ? plan : conDias(plan, [...plan.dias, []]);
}

/** Quita un día (desde 1). Solo si está vacío, para no perder sitios. */
export function quitarDia(plan, dia) {
  if (plan.dias.length === 1 || plan.dias[dia - 1]?.length !== 0) return plan;
  return conDias(plan, plan.dias.filter((_, i) => i !== dia - 1));
}

/* ---------- Guardado en el navegador ---------- */

export function leerPlan(almacen) {
  try {
    return normalizarPlan(JSON.parse(almacen.getItem(CLAVE)));
  } catch {
    return PLAN_VACIO;
  }
}

/** Devuelve false si el navegador no deja guardar (modo privado, sin espacio...). */
export function guardarPlan(almacen, plan) {
  try {
    almacen.setItem(CLAVE, JSON.stringify(plan));
    return true;
  } catch {
    return false;
  }
}

/** ¿El evento `storage` de otra pestaña cambió el plan? (`key` es null si se borró todo.) */
export const esCambioDePlan = (evento) => evento.key === CLAVE || evento.key === null;

/* ---------- Enlace para compartir ---------- */

/** Parámetros del enlace: `p=otanche.coscuez_san-martin` son dos días. Los días vacíos no se incluyen. */
export function codificarPlan(plan) {
  const params = new URLSearchParams({
    p: plan.dias.filter((dia) => dia.length > 0).map((dia) => dia.join('.')).join('_'),
  });
  if (plan.fecha) params.set('fecha', plan.fecha);
  if (plan.personas) params.set('personas', plan.personas);
  return params.toString();
}

/** Plan que viene en el enlace, o null si el enlace no trae plan. `omitidos`: sitios que ya no existen. */
export function decodificarPlan(params) {
  const p = params.get('p');
  if (!p) return null;
  const dias = p.split('_').map((dia) => dia.split('.').filter(Boolean));
  const plan = normalizarPlan({ dias, fecha: params.get('fecha'), personas: params.get('personas') });
  const pedidos = new Set(dias.flat()).size;
  return {
    plan: conDias(plan, plan.dias.some((d) => d.length > 0) ? plan.dias.filter((d) => d.length > 0) : [[]]),
    omitidos: pedidos - contarSitios(plan),
  };
}

export function formatearFecha(fecha) {
  return new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(`${fecha}T00:00:00Z`));
}

/** Mensaje para WhatsApp. Numera los días igual que el enlace, sin los vacíos. */
export function mensajePlan(plan, url) {
  const dias = plan.dias.filter((dia) => dia.length > 0);
  const lineas = [`Mi plan en Veredeando (${dias.length === 1 ? '1 día' : `${dias.length} días`})`];
  if (plan.fecha) lineas.push(`Fecha aproximada: ${formatearFecha(plan.fecha)}`);
  if (plan.personas) lineas.push(`Personas: ${plan.personas}`);
  dias.forEach((dia, i) => {
    lineas.push('', `Día ${i + 1}`, ...dia.map((id) => `- ${obtenerLugar(id).nombre}`));
  });
  if (dias.flat().some((id) => obtenerLugar(id).demo)) {
    lineas.push('', 'Incluye sitios de ejemplo, sin verificar.');
  }
  lineas.push('', `Ábrelo aquí: ${url}`);
  return lineas.join('\n');
}
