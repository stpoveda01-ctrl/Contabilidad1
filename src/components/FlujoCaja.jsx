import { flatCuentas } from "../data/PUC";
import { fmt, fmtDate } from "../utils/helpers";
import { S } from "../utils/styles";

export default function FlujoCaja({ asientos }) {
  // Entradas: cuentas de ingreso con crédito
  const entradas = asientos.flatMap((a) =>
    a.partidas
      .filter((p) => flatCuentas[p.cuenta]?.tipo === "ingreso" && p.credito > 0)
      .map((p) => ({ ...p, fecha: a.fecha, concepto: a.concepto, asientoId: a.id }))
  );

  // Salidas: cuentas de gasto/costo con débito
  const salidas = asientos.flatMap((a) =>
    a.partidas
      .filter((p) => ["gasto", "costo"].includes(flatCuentas[p.cuenta]?.tipo) && p.debito > 0)
      .map((p) => ({ ...p, fecha: a.fecha, concepto: a.concepto, asientoId: a.id }))
  );

  const totalEntradas = entradas.reduce((s, p) => s + p.credito, 0);
  const totalSalidas = salidas.reduce((s, p) => s + p.debito, 0);
  const flujoNeto = totalEntradas - totalSalidas;

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Estado de Flujo de Caja</h2>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
        {[
          { label: "Total Entradas", valor: fmt(totalEntradas), color: "#1a7a4a", icon: "📥" },
          { label: "Total Salidas", valor: fmt(totalSalidas), color: "#c0392b", icon: "📤" },
          {
            label: "Flujo Neto",
            valor: fmt(Math.abs(flujoNeto)),
            color: flujoNeto >= 0 ? "#1a7a4a" : "#c0392b",
            icon: flujoNeto >= 0 ? "💚" : "🔴",
            prefix: flujoNeto >= 0 ? "+" : "-",
          },
        ].map((k) => (
          <div key={k.label} style={S.kpiCard}>
            <div style={S.kpiIcon}>{k.icon}</div>
            <div style={{ ...S.kpiValue, color: k.color }}>
              {k.prefix || ""}{k.valor}
            </div>
            <div style={S.kpiLabel}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* ENTRADAS */}
      <div style={S.card}>
        <div style={{ ...S.cardTitle, color: "#1a7a4a" }}>📥 Entradas de Efectivo (Ingresos)</div>
        {entradas.length === 0 ? (
          <p style={S.empty}>No hay ingresos registrados.</p>
        ) : (
          entradas.map((p, i) => (
            <div key={i} style={S.flujoRow}>
              <span style={S.flujoDate}>{fmtDate(p.fecha)}</span>
              <span style={{ ...S.flujoDesc }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>#{p.asientoId}</span>{" "}
                {p.concepto} — {flatCuentas[p.cuenta]?.nombre}
              </span>
              <span style={{ ...S.flujoMonto, color: "#1a7a4a" }}>+{fmt(p.credito)}</span>
            </div>
          ))
        )}
        {entradas.length > 0 && (
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 0", borderTop: "2px solid #e2e8f0", fontWeight: 700, color: "#1a7a4a", fontFamily: "monospace" }}>
            Total: {fmt(totalEntradas)}
          </div>
        )}
      </div>

      {/* SALIDAS */}
      <div style={S.card}>
        <div style={{ ...S.cardTitle, color: "#c0392b" }}>📤 Salidas de Efectivo (Gastos y Costos)</div>
        {salidas.length === 0 ? (
          <p style={S.empty}>No hay gastos ni costos registrados.</p>
        ) : (
          salidas.map((p, i) => (
            <div key={i} style={S.flujoRow}>
              <span style={S.flujoDate}>{fmtDate(p.fecha)}</span>
              <span style={S.flujoDesc}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>#{p.asientoId}</span>{" "}
                {p.concepto} — {flatCuentas[p.cuenta]?.nombre}
              </span>
              <span style={{ ...S.flujoMonto, color: "#c0392b" }}>-{fmt(p.debito)}</span>
            </div>
          ))
        )}
        {salidas.length > 0 && (
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 0", borderTop: "2px solid #e2e8f0", fontWeight: 700, color: "#c0392b", fontFamily: "monospace" }}>
            Total: {fmt(totalSalidas)}
          </div>
        )}
      </div>

      {/* Resumen */}
      <div style={{
        ...S.card,
        background: flujoNeto >= 0 ? "#f0fdf4" : "#fff5f5",
        border: `2px solid ${flujoNeto >= 0 ? "#1a7a4a" : "#c0392b"}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, color: flujoNeto >= 0 ? "#1a7a4a" : "#c0392b" }}>
          <span>{flujoNeto >= 0 ? "✅ FLUJO NETO POSITIVO" : "⚠️ FLUJO NETO NEGATIVO"}</span>
          <span style={{ fontFamily: "monospace" }}>
            {flujoNeto >= 0 ? "+" : "-"}{fmt(Math.abs(flujoNeto))}
          </span>
        </div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>
          Entradas ({fmt(totalEntradas)}) − Salidas ({fmt(totalSalidas)})
        </div>
      </div>
    </div>
  );
}
