import { PUC } from "../data/PUC";
import { fmt } from "../utils/helpers";
import { S } from "../utils/styles";

export default function EstadoPyG({ saldos, estados }) {
  const utilidad = estados.ingresos - estados.gastos - estados.costos;
  const utilidadBruta = estados.ingresos - estados.costos;

  const getSaldoCuenta = (cod) => {
    const sal = saldos[cod];
    if (!sal) return 0;
    return sal.credito - sal.debito;
  };

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Estado de Pérdidas y Ganancias</h2>

      <div style={S.card}>
        {/* INGRESOS */}
        <div style={S.pylSection}>
          <h3 style={{ color: "#1a5276", marginBottom: 10, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>
            Ingresos Operacionales
          </h3>
          {Object.entries(PUC["4"].subcuentas).map(([grupo, g]) =>
            Object.entries(g.subcuentas).map(([cod, nombre]) => {
              const val = getSaldoCuenta(cod);
              if (!val) return null;
              return (
                <div key={cod} style={S.pylRow}>
                  <span>
                    <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }}>{cod} </span>
                    {nombre}
                  </span>
                  <span style={{ color: "#1a5276", fontFamily: "monospace" }}>{fmt(val)}</span>
                </div>
              );
            })
          )}
          <div style={{ ...S.pylTotal, borderColor: "#1a5276", color: "#1a5276" }}>
            <span>TOTAL INGRESOS</span>
            <span>{fmt(estados.ingresos)}</span>
          </div>
        </div>

        {/* COSTOS */}
        <div style={S.pylSection}>
          <h3 style={{ color: "#6e2f1a", marginBottom: 10, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>
            Costos de Ventas
          </h3>
          {[PUC["6"], PUC["7"]].map((clase, ci) =>
            Object.entries(clase.subcuentas).map(([grupo, g]) =>
              Object.entries(g.subcuentas).map(([cod, nombre]) => {
                const sal = saldos[cod];
                const val = sal ? sal.debito - sal.credito : 0;
                if (!val) return null;
                return (
                  <div key={`${ci}-${cod}`} style={S.pylRow}>
                    <span>
                      <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }}>{cod} </span>
                      {nombre}
                    </span>
                    <span style={{ color: "#6e2f1a", fontFamily: "monospace" }}>{fmt(val)}</span>
                  </div>
                );
              })
            )
          )}
          <div style={{ ...S.pylTotal, borderColor: "#6e2f1a", color: "#6e2f1a" }}>
            <span>TOTAL COSTOS</span>
            <span>{fmt(estados.costos)}</span>
          </div>
        </div>

        {/* UTILIDAD BRUTA */}
        <div style={{
          ...S.pylRow,
          fontWeight: 700,
          fontSize: 15,
          padding: "14px 0",
          borderBottom: "2px solid #e2e8f0",
          borderTop: "2px solid #e2e8f0",
          margin: "8px 0",
        }}>
          <span>UTILIDAD BRUTA</span>
          <span style={{ color: utilidadBruta >= 0 ? "#1a7a4a" : "#c0392b", fontFamily: "monospace" }}>
            {fmt(utilidadBruta)}
          </span>
        </div>

        {/* GASTOS */}
        <div style={S.pylSection}>
          <h3 style={{ color: "#b7950b", marginBottom: 10, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>
            Gastos Operacionales
          </h3>
          {Object.entries(PUC["5"].subcuentas).map(([grupo, g]) =>
            Object.entries(g.subcuentas).map(([cod, nombre]) => {
              const sal = saldos[cod];
              const val = sal ? sal.debito - sal.credito : 0;
              if (!val) return null;
              return (
                <div key={cod} style={S.pylRow}>
                  <span>
                    <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }}>{cod} </span>
                    {nombre}
                  </span>
                  <span style={{ color: "#b7950b", fontFamily: "monospace" }}>{fmt(val)}</span>
                </div>
              );
            })
          )}
          <div style={{ ...S.pylTotal, borderColor: "#b7950b", color: "#b7950b" }}>
            <span>TOTAL GASTOS</span>
            <span>{fmt(estados.gastos)}</span>
          </div>
        </div>

        {/* UTILIDAD NETA */}
        <div
          style={{
            padding: "20px",
            background: utilidad >= 0 ? "#f0fdf4" : "#fff5f5",
            borderRadius: 10,
            border: `2px solid ${utilidad >= 0 ? "#1a7a4a" : "#c0392b"}`,
          }}
        >
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            fontWeight: 800,
            color: utilidad >= 0 ? "#1a7a4a" : "#c0392b",
          }}>
            <span>{utilidad >= 0 ? "✅ UTILIDAD NETA DEL EJERCICIO" : "❌ PÉRDIDA NETA DEL EJERCICIO"}</span>
            <span style={{ fontFamily: "monospace" }}>{fmt(Math.abs(utilidad))}</span>
          </div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>
            Ingresos ({fmt(estados.ingresos)}) − Costos ({fmt(estados.costos)}) − Gastos ({fmt(estados.gastos)})
          </div>
        </div>
      </div>
    </div>
  );
}
