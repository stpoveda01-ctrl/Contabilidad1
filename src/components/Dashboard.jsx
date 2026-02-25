import { fmt, fmtDate } from "../utils/helpers";
import { S } from "../utils/styles";

export default function Dashboard({ estados, utilidad, asientos }) {
  const kpis = [
    { label: "Total Activos", value: fmt(estados.activos), color: "#1a7a4a", icon: "🏦" },
    { label: "Total Pasivos", value: fmt(estados.pasivos), color: "#c0392b", icon: "💳" },
    { label: "Patrimonio", value: fmt(estados.patrimonio), color: "#7d3c98", icon: "🏛️" },
    { label: "Ingresos", value: fmt(estados.ingresos), color: "#1a5276", icon: "📈" },
    { label: "Gastos + Costos", value: fmt(estados.gastos + estados.costos), color: "#b7950b", icon: "📉" },
    {
      label: "Utilidad Neta",
      value: fmt(utilidad),
      color: utilidad >= 0 ? "#1a7a4a" : "#c0392b",
      icon: utilidad >= 0 ? "✅" : "❌",
    },
  ];

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Dashboard Financiero</h2>
      <div style={S.kpiGrid}>
        {kpis.map((k) => (
          <div key={k.label} style={S.kpiCard}>
            <div style={S.kpiIcon}>{k.icon}</div>
            <div style={{ ...S.kpiValue, color: k.color }}>{k.value}</div>
            <div style={S.kpiLabel}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={S.card}>
        <div style={S.cardTitle}>Últimos Movimientos</div>
        {asientos.length === 0 ? (
          <p style={S.empty}>
            No hay asientos registrados. Comience registrando una operación.
          </p>
        ) : (
          [...asientos]
            .reverse()
            .slice(0, 5)
            .map((a) => (
              <div key={a.id} style={S.movRow}>
                <div style={S.movBadge}>#{a.id}</div>
                <div style={{ flex: 1 }}>
                  <div style={S.movConcepto}>{a.concepto}</div>
                  <div style={S.movFecha}>{fmtDate(a.fecha)}</div>
                </div>
                <div style={S.movMonto}>
                  {fmt(a.partidas.reduce((s, p) => s + p.debito, 0))}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
