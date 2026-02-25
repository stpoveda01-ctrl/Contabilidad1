// ============================================================
// Funciones utilitarias
// ============================================================

import { flatCuentas } from "../data/PUC";

/** Formatea un número como moneda colombiana (COP) */
export const fmt = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n || 0);

/** Formatea una fecha ISO a formato local colombiano */
export const fmtDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

/** Calcula los saldos por cuenta a partir de los asientos */
export const calcBalance = (asientos) => {
  const saldos = {};
  asientos.forEach((a) => {
    a.partidas.forEach((p) => {
      if (!saldos[p.cuenta]) saldos[p.cuenta] = { debito: 0, credito: 0 };
      saldos[p.cuenta].debito += p.debito || 0;
      saldos[p.cuenta].credito += p.credito || 0;
    });
  });
  return saldos;
};

/** Calcula los totales por tipo de cuenta */
export const calcEstados = (saldos) => {
  const result = {
    activos: 0,
    pasivos: 0,
    patrimonio: 0,
    ingresos: 0,
    gastos: 0,
    costos: 0,
  };
  Object.entries(saldos).forEach(([cod, { debito, credito }]) => {
    const info = flatCuentas[cod];
    if (!info) return;
    const neto = debito - credito;
    if (info.tipo === "activo") result.activos += neto;
    if (info.tipo === "pasivo") result.pasivos += Math.abs(neto);
    if (info.tipo === "patrimonio") result.patrimonio += Math.abs(neto);
    if (info.tipo === "ingreso") result.ingresos += Math.abs(neto);
    if (info.tipo === "gasto") result.gastos += neto;
    if (info.tipo === "costo") result.costos += neto;
  });
  return result;
};

/** Hoy en formato YYYY-MM-DD */
export const hoy = () => new Date().toISOString().split("T")[0];
