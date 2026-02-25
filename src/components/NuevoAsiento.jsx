import { useState } from "react";
import CuentaSelector from "./CuentaSelector";
import { flatCuentas } from "../data/PUC";
import { fmt, hoy } from "../utils/helpers";
import { S } from "../utils/styles";

const PLANTILLAS = [
  {
    label: "💰 Venta de Contado",
    partidas: [
      { cuenta: "1105", descripcion: "Ingreso en caja" },
      { cuenta: "4125", descripcion: "Venta de mercancías" },
    ],
  },
  {
    label: "🧾 Venta con IVA",
    partidas: [
      { cuenta: "1110", descripcion: "Banco - recaudo de venta" },
      { cuenta: "4125", descripcion: "Venta de mercancías" },
      { cuenta: "2404", descripcion: "IVA 19% por pagar" },
    ],
  },
  {
    label: "🛒 Compra de Mercancía",
    partidas: [
      { cuenta: "1435", descripcion: "Mercancía en inventario" },
      { cuenta: "2205", descripcion: "Proveedor nacional" },
    ],
  },
  {
    label: "👷 Pago de Nómina",
    partidas: [
      { cuenta: "5105", descripcion: "Gasto de personal" },
      { cuenta: "1110", descripcion: "Pago por banco" },
    ],
  },
  {
    label: "🏦 Préstamo Bancario",
    partidas: [
      { cuenta: "1110", descripcion: "Ingreso préstamo al banco" },
      { cuenta: "2105", descripcion: "Obligación financiera" },
    ],
  },
  {
    label: "🧮 Pago de Impuestos",
    partidas: [
      { cuenta: "2416", descripcion: "Impuesto de renta por pagar" },
      { cuenta: "1110", descripcion: "Pago por banco" },
    ],
  },
];

export default function NuevoAsiento({ onRegistrar }) {
  const [form, setForm] = useState({
    fecha: hoy(),
    concepto: "",
    partidas: [
      { cuenta: "", descripcion: "", debito: "", credito: "" },
      { cuenta: "", descripcion: "", debito: "", credito: "" },
    ],
  });
  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState("");

  const totalDeb = form.partidas.reduce((s, p) => s + (parseFloat(p.debito) || 0), 0);
  const totalCred = form.partidas.reduce((s, p) => s + (parseFloat(p.credito) || 0), 0);
  const balanced = Math.abs(totalDeb - totalCred) < 0.01 && totalDeb > 0;

  const addPartida = () =>
    setForm((f) => ({
      ...f,
      partidas: [...f.partidas, { cuenta: "", descripcion: "", debito: "", credito: "" }],
    }));

  const removePartida = (i) =>
    setForm((f) => ({ ...f, partidas: f.partidas.filter((_, idx) => idx !== i) }));

  const updatePartida = (i, field, val) =>
    setForm((f) => ({
      ...f,
      partidas: f.partidas.map((p, idx) => (idx === i ? { ...p, [field]: val } : p)),
    }));

  const aplicarPlantilla = (plantilla) => {
    setForm((f) => ({
      ...f,
      partidas: plantilla.partidas.map((p) => ({
        cuenta: p.cuenta,
        descripcion: p.descripcion,
        debito: "",
        credito: "",
      })),
    }));
  };

  const registrar = () => {
    setErrMsg("");
    if (!form.fecha) return setErrMsg("Ingrese la fecha del asiento.");
    if (!form.concepto.trim()) return setErrMsg("Ingrese el concepto de la operación.");
    if (form.partidas.some((p) => !p.cuenta))
      return setErrMsg("Todas las partidas deben tener una cuenta seleccionada.");
    if (!balanced)
      return setErrMsg(
        `La partida NO está balanceada. Diferencia: ${fmt(Math.abs(totalDeb - totalCred))}`
      );

    onRegistrar({
      fecha: form.fecha,
      concepto: form.concepto,
      partidas: form.partidas.map((p) => ({
        cuenta: p.cuenta,
        descripcion: p.descripcion || flatCuentas[p.cuenta]?.nombre || "",
        debito: parseFloat(p.debito) || 0,
        credito: parseFloat(p.credito) || 0,
      })),
    });

    setForm({ fecha: hoy(), concepto: "", partidas: [{ cuenta: "", descripcion: "", debito: "", credito: "" }, { cuenta: "", descripcion: "", debito: "", credito: "" }] });
    setSuccess("✓ Asiento registrado correctamente");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="page-content">
      <h2 style={S.pageTitle}>Registro de Asiento Contable</h2>

      {errMsg && <div style={S.errorBox}>{errMsg}</div>}
      {success && <div style={S.successBox}>{success}</div>}

      <div style={S.card}>
        <div style={S.row2}>
          <div style={{ flex: 1 }}>
            <label style={S.label}>Fecha</label>
            <input
              type="date"
              style={S.input}
              value={form.fecha}
              onChange={(e) => setForm((f) => ({ ...f, fecha: e.target.value }))}
            />
          </div>
          <div style={{ flex: 3 }}>
            <label style={S.label}>Concepto / Descripción de la Operación</label>
            <input
              style={S.input}
              placeholder="Ej: Venta de mercancía de contado al cliente..."
              value={form.concepto}
              onChange={(e) => setForm((f) => ({ ...f, concepto: e.target.value }))}
            />
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={S.tableHeader}>
            <span style={{ flex: 2.5 }}>Cuenta PUC</span>
            <span style={{ flex: 2 }}>Descripción</span>
            <span style={{ flex: 1.5, textAlign: "right" }}>Débito ($)</span>
            <span style={{ flex: 1.5, textAlign: "right" }}>Crédito ($)</span>
            <span style={{ width: 36 }}></span>
          </div>

          {form.partidas.map((p, i) => (
            <div key={i} style={S.partRow}>
              <div style={{ flex: 2.5, paddingRight: 8 }}>
                <CuentaSelector value={p.cuenta} onChange={(v) => updatePartida(i, "cuenta", v)} />
              </div>
              <div style={{ flex: 2, paddingRight: 8 }}>
                <input
                  style={S.input}
                  placeholder="Descripción..."
                  value={p.descripcion}
                  onChange={(e) => updatePartida(i, "descripcion", e.target.value)}
                />
              </div>
              <div style={{ flex: 1.5, paddingRight: 8 }}>
                <input
                  type="number"
                  style={{ ...S.input, textAlign: "right" }}
                  placeholder="0"
                  value={p.debito}
                  onChange={(e) => updatePartida(i, "debito", e.target.value)}
                />
              </div>
              <div style={{ flex: 1.5, paddingRight: 8 }}>
                <input
                  type="number"
                  style={{ ...S.input, textAlign: "right" }}
                  placeholder="0"
                  value={p.credito}
                  onChange={(e) => updatePartida(i, "credito", e.target.value)}
                />
              </div>
              <button
                style={S.removeBtn}
                onClick={() => removePartida(i)}
                disabled={form.partidas.length <= 2}
              >
                ✕
              </button>
            </div>
          ))}

          <div style={S.totalesRow}>
            <span style={{ flex: 4.5, fontSize: 12, color: "#94a3b8" }}>TOTALES</span>
            <span style={{ flex: 1.5, textAlign: "right", fontWeight: 700, fontFamily: "monospace" }}>
              {fmt(totalDeb)}
            </span>
            <span style={{ flex: 1.5, textAlign: "right", fontWeight: 700, fontFamily: "monospace", paddingRight: 8 }}>
              {fmt(totalCred)}
            </span>
            <span style={{ width: 36 }}></span>
          </div>

          <div style={{ padding: "8px 10px", fontSize: 13 }}>
            <span style={{ color: balanced ? "#1a7a4a" : "#c0392b", fontWeight: 600 }}>
              {balanced
                ? "✓ Partida balanceada — Lista para registrar"
                : `⚠ Diferencia: ${fmt(Math.abs(totalDeb - totalCred))} — Los débitos deben ser iguales a los créditos`}
            </span>
          </div>
        </div>

        <div style={S.actionRow}>
          <button style={S.addBtn} onClick={addPartida}>
            + Agregar Partida
          </button>
          <button
            style={{ ...S.primaryBtn, opacity: balanced ? 1 : 0.5 }}
            onClick={registrar}
          >
            💾 Registrar Asiento
          </button>
        </div>
      </div>

      {/* Plantillas */}
      <div style={S.card}>
        <div style={S.cardTitle}>⚡ Plantillas Rápidas</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {PLANTILLAS.map((t) => (
            <button key={t.label} style={S.templateBtn} onClick={() => aplicarPlantilla(t)}>
              {t.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 10 }}>
          Las plantillas pre-seleccionan las cuentas. Solo ingresa los valores de débito y crédito.
        </p>
      </div>
    </div>
  );
}
