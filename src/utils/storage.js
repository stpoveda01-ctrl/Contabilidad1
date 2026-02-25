// ============================================================
// Manejo de almacenamiento local (localStorage)
// ============================================================

const STORAGE_KEY = "contabilidad_col_v1";

export const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("Error cargando datos:", e);
    return null;
  }
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Error guardando datos:", e);
  }
};

export const clearData = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const initData = () => ({
  empresa: "Mi Empresa SAS",
  nit: "",
  asientos: [],
  nextId: 1,
});
