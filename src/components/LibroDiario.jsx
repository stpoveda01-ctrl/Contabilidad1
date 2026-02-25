import { useState } from "react";
import { flatCuentas, TIPO_COLORS } from "../data/PUC";
import { fmt, fmtDate } from "../utils/helpers";
import { S } from "../utils/styles";

const FILTROS = ["todos", "activo", "pasivo", "patrimonio", "ingreso", "gasto", "costo"];

export default function LibroDiario({ asientos, onEliminar }) {
  const [filterTipo, setFilterTipo] = useState("todos");
  const [busqueda, setBusqueda] = useState("");

  const filtrados = asientos.filter((a) => {
    const tipoOk =
      filterTipo === "todos" ||
      a.partidas.some((p) => flatCuentas[p.cuenta]?.tipo === filterTipo);
    const textoOk =
      !busqueda ||
      a.concepto.toLowerCase().includes(busqueda.toLowerCase()) ||
      String(a.id).includes(busqueda);
    return tipoOk && textoOk;
  });

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Libro Diario</h2>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        <input
          style={{ ...S.input, maxWidth: 240 }}
          placeholder="🔍 Buscar por concepto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {FILTROS.map((t) => (
            <button
              key={t}
              style={{ ...S.filterBtn, ...(filterTipo === t ? S.filterBtnActive : {}) }}
              onClick={() => setFilterTipo(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12 }}>
        {filtrados.length} asiento(s) encontrado(s)
      </div>

      {filtrados.length === 0 ? (
        <p style={S.empty}>No hay asientos que coincidan con el filtro.</p>
      ) : (
        [...filtrados].reverse().map((a) => (
          <div key={a.id} style={S.asientoCard}>
            <div style={S.asientoHeader}>
              <span style={S.asientoNum}>Asiento #{a.id}</span>
              <span style={S.asientoFecha}>{fmtDate(a.fecha)}</span>
              <span style={S.asientoConcepto}>{a.concepto}</span>
              <button
                style={S.deleteBtn}
                onClick={() => onEliminar(a.id)}
                title="Eliminar asiento"
              >
                🗑
              </button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={S.table}>
                <thead>
                  <tr>
                    <th style={S.th}>Código</th>
                    <th style={S.th}>Cuenta</th>
                    <th style={S.th}>Descripción</th>
                    <th style={{ ...S.th, textAlign: "right" }}>Débito</th>
                    <th style={{ ...S.th, textAlign: "right" }}>Crédito</th>
                  </tr>
                </thead>
                <tbody>
                  {a.partidas.map((p, i) => (
                    <tr key={i}>
                      <td style={S.td}>
                        <span
                          style={{
                            ...S.badge,
                            background: TIPO_COLORS[flatCuentas[p.cuenta]?.tipo] || "#94a3b8",
                          }}
                        >
                          {p.cuenta}
                        </span>
                      </td>
                      <td style={S.td}>{flatCuentas[p.cuenta]?.nombre || p.cuenta}</td>
                      <td style={{ ...S.td, color: "#64748b" }}>{p.descripcion}</td>
                      <td style={{ ...S.td, textAlign: "right", fontFamily: "monospace" }}>
                        {p.debito ? fmt(p.debito) : ""}
                      </td>
                      <td style={{ ...S.td, textAlign: "right", fontFamily: "monospace" }}>
                        {p.credito ? fmt(p.credito) : ""}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3} style={{ ...S.td, fontWeight: 700, textAlign: "right", fontSize: 11, color: "#64748b" }}>
                      TOTALES
                    </td>
                    <td style={{ ...S.td, textAlign: "right", fontWeight: 700, fontFamily: "monospace", borderTop: "1px solid #e2e8f0" }}>
                      {fmt(a.partidas.reduce((s, p) => s + p.debito, 0))}
                    </td>
                    <td style={{ ...S.td, textAlign: "right", fontWeight: 700, fontFamily: "monospace", borderTop: "1px solid #e2e8f0" }}>
                      {fmt(a.partidas.reduce((s, p) => s + p.credito, 0))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
