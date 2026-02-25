import { PUC } from "../data/PUC";
import { fmt } from "../utils/helpers";
import { S } from "../utils/styles";

export default function BalanceGeneral({ saldos, estados, utilidad }) {
  const getGrupoTotal = (grupoCuentas, tipo) => {
    return Object.keys(grupoCuentas).reduce((sum, cod) => {
      const sal = saldos[cod];
      if (!sal) return sum;
      if (tipo === "activo") return sum + (sal.debito - sal.credito);
      return sum + (sal.credito - sal.debito);
    }, 0);
  };

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Balance General</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* ACTIVOS */}
        <div style={S.card}>
          <div style={{ ...S.cardTitle, color: "#1a7a4a" }}>ACTIVOS</div>
          {Object.entries(PUC["1"].subcuentas).map(([grupo, g]) => {
            const total = getGrupoTotal(g.subcuentas, "activo");
            if (total <= 0) return null;
            return (
              <div key={grupo} style={S.balRow}>
                <span style={S.balNombre}>{g.nombre}</span>
                <span style={{ ...S.balMonto, color: "#1a7a4a" }}>{fmt(total)}</span>
              </div>
            );
          })}
          <div style={S.balTotal}>
            <span>TOTAL ACTIVOS</span>
            <span style={{ color: "#1a7a4a" }}>{fmt(estados.activos)}</span>
          </div>
        </div>

        {/* PASIVOS + PATRIMONIO */}
        <div>
          <div style={S.card}>
            <div style={{ ...S.cardTitle, color: "#c0392b" }}>PASIVOS</div>
            {Object.entries(PUC["2"].subcuentas).map(([grupo, g]) => {
              const total = getGrupoTotal(g.subcuentas, "pasivo");
              if (total <= 0) return null;
              return (
                <div key={grupo} style={S.balRow}>
                  <span style={S.balNombre}>{g.nombre}</span>
                  <span style={{ ...S.balMonto, color: "#c0392b" }}>{fmt(total)}</span>
                </div>
              );
            })}
            <div style={S.balTotal}>
              <span>TOTAL PASIVOS</span>
              <span style={{ color: "#c0392b" }}>{fmt(estados.pasivos)}</span>
            </div>
          </div>

          <div style={S.card}>
            <div style={{ ...S.cardTitle, color: "#7d3c98" }}>PATRIMONIO</div>
            {Object.entries(PUC["3"].subcuentas).map(([grupo, g]) => {
              const total = getGrupoTotal(g.subcuentas, "patrimonio");
              if (total <= 0) return null;
              return (
                <div key={grupo} style={S.balRow}>
                  <span style={S.balNombre}>{g.nombre}</span>
                  <span style={{ ...S.balMonto, color: "#7d3c98" }}>{fmt(total)}</span>
                </div>
              );
            })}
            <div style={S.balRow}>
              <span style={S.balNombre}>Utilidad/Pérdida del Ejercicio</span>
              <span style={{ ...S.balMonto, color: utilidad >= 0 ? "#1a7a4a" : "#c0392b" }}>
                {fmt(utilidad)}
              </span>
            </div>
            <div style={S.balTotal}>
              <span>TOTAL PATRIMONIO</span>
              <span style={{ color: "#7d3c98" }}>{fmt(estados.patrimonio + utilidad)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Verificación ecuación */}
      <div
        style={{
          ...S.card,
          background: Math.abs(estados.activos - estados.pasivos - estados.patrimonio - utilidad) < 1 ? "#f0fdf4" : "#fff5f5",
          border: `2px solid ${Math.abs(estados.activos - estados.pasivos - estados.patrimonio - utilidad) < 1 ? "#1a7a4a" : "#c0392b"}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 15 }}>
          <span>⚖️ Activos = Pasivos + Patrimonio</span>
          <span>
            {fmt(estados.activos)} ={" "}
            {fmt(estados.pasivos + estados.patrimonio + utilidad)}
          </span>
          <span
            style={{
              color: Math.abs(estados.activos - estados.pasivos - estados.patrimonio - utilidad) < 1 ? "#1a7a4a" : "#c0392b",
            }}
          >
            {Math.abs(estados.activos - estados.pasivos - estados.patrimonio - utilidad) < 1
              ? "✓ BALANCEADO"
              : "⚠ DIFERENCIA"}
          </span>
        </div>
      </div>
    </div>
  );
}
