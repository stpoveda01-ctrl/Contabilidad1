import { useState } from "react";
import { flatCuentas, TIPO_COLORS } from "../data/PUC";
import { S } from "../utils/styles";

export default function CuentaSelector({ value, onChange, placeholder = "Buscar cuenta por código o nombre..." }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const matches =
    search.length >= 2
      ? Object.entries(flatCuentas)
          .filter(
            ([cod, { nombre }]) =>
              cod.includes(search) ||
              nombre.toLowerCase().includes(search.toLowerCase())
          )
          .filter(([cod]) => cod.length >= 4)
          .slice(0, 12)
      : [];

  const selected = value ? flatCuentas[value] : null;

  return (
    <div style={{ position: "relative" }}>
      <input
        style={S.input}
        placeholder={
          selected ? `${selected.codigo} - ${selected.nombre}` : placeholder
        }
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 180)}
      />
      {open && matches.length > 0 && (
        <div style={S.dropdown}>
          {matches.map(([cod, { nombre, tipo }]) => (
            <div
              key={cod}
              style={S.dropdownItem}
              onMouseDown={() => {
                onChange(cod);
                setSearch("");
                setOpen(false);
              }}
            >
              <span style={{ ...S.badge, background: TIPO_COLORS[tipo] }}>
                {cod}
              </span>
              <span style={{ fontSize: 13 }}>{nombre}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
