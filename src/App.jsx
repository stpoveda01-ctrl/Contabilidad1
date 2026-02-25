import { useState, useEffect, useCallback } from "react";
import { loadData, saveData, initData } from "./utils/storage";
import { calcBalance, calcEstados } from "./utils/helpers";
import { S } from "./utils/styles";

import Dashboard from "./components/Dashboard";
import NuevoAsiento from "./components/NuevoAsiento";
import LibroDiario from "./components/LibroDiario";
import BalanceGeneral from "./components/BalanceGeneral";
import EstadoPyG from "./components/EstadoPyG";
import FlujoCaja from "./components/FlujoCaja";

const NAV = [
  { id: "dashboard", label: "📊 Dashboard" },
  { id: "asiento", label: "✏️ Nuevo Asiento" },
  { id: "libro", label: "📒 Libro Diario" },
  { id: "balance", label: "⚖️ Balance General" },
  { id: "pyl", label: "💹 P&G" },
  { id: "flujo", label: "💧 Flujo de Caja" },
];

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [vista, setVista] = useState("dashboard");

  useEffect(() => {
    const stored = loadData();
    setData(stored || initData());
    setLoading(false);
  }, []);

  const persist = useCallback((newData) => {
    setData(newData);
    saveData(newData);
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#f8fafc" }}>
        <div style={{ width: 40, height: 40, border: "4px solid #e2e8f0", borderTopColor: "#1e293b", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      </div>
    );
  }

  const saldos = calcBalance(data.asientos);
  const estados = calcEstados(saldos);
  const utilidad = estados.ingresos - estados.gastos - estados.costos;

  const handleRegistrar = (asientoData) => {
    const nuevoAsiento = { id: data.nextId, ...asientoData };
    persist({ ...data, nextId: data.nextId + 1, asientos: [...data.asientos, nuevoAsiento] });
  };

  const handleEliminar = (id) => {
    if (!window.confirm(`¿Eliminar el asiento #${id}? Esta acción no se puede deshacer.`)) return;
    persist({ ...data, asientos: data.asientos.filter((a) => a.id !== id) });
  };

  const handleLimpiarTodo = () => {
    if (!window.confirm("⚠️ ¿Eliminar TODOS los asientos? Esta acción no se puede deshacer.")) return;
    persist({ ...data, asientos: [], nextId: 1 });
  };

  return (
    <div style={S.app}>
      {/* Sidebar */}
      <aside style={S.sidebar}>
        <div style={S.logo}>
          <div style={S.logoIcon}>📘</div>
          <div>
            <div style={S.logoTitle}>ContaCol</div>
            <div style={S.logoSub}>PLAN PUC COLOMBIA</div>
          </div>
        </div>

        <div style={S.empresaBox}>
          <label style={{ fontSize: 10, color: "#64748b", display: "block", marginBottom: 4, letterSpacing: 1 }}>
            EMPRESA
          </label>
          <input
            style={S.empresaInput}
            value={data.empresa}
            onChange={(e) => persist({ ...data, empresa: e.target.value })}
            placeholder="Nombre de la empresa..."
          />
        </div>

        <nav style={S.nav}>
          {NAV.map((n) => (
            <button
              key={n.id}
              style={{ ...S.navBtn, ...(vista === n.id ? S.navBtnActive : {}) }}
              onClick={() => setVista(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div style={S.sidebarFooter}>
          <div style={{ fontSize: 11, color: "#64748b" }}>Asientos registrados</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9", margin: "4px 0" }}>
            {data.asientos.length}
          </div>
          <button
            style={{ fontSize: 11, color: "#ef4444", background: "transparent", border: "1px solid #ef444440", borderRadius: 5, padding: "4px 10px", cursor: "pointer", marginTop: 8 }}
            onClick={handleLimpiarTodo}
          >
            🗑 Limpiar todo
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main style={S.main}>
        {vista === "dashboard" && (
          <Dashboard estados={estados} utilidad={utilidad} asientos={data.asientos} />
        )}
        {vista === "asiento" && (
          <NuevoAsiento onRegistrar={handleRegistrar} />
        )}
        {vista === "libro" && (
          <LibroDiario asientos={data.asientos} onEliminar={handleEliminar} />
        )}
        {vista === "balance" && (
          <BalanceGeneral saldos={saldos} estados={estados} utilidad={utilidad} />
        )}
        {vista === "pyl" && (
          <EstadoPyG saldos={saldos} estados={estados} />
        )}
        {vista === "flujo" && (
          <FlujoCaja asientos={data.asientos} />
        )}
      </main>
    </div>
  );
}
