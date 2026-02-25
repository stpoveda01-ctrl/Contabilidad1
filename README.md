# 📘 ContaCol - Sistema de Contabilidad Colombia

Sistema de contabilidad con el **Plan Único de Cuentas (PUC)** de Colombia, construido con React + Vite.

## ✨ Funcionalidades

- 📊 **Dashboard** — KPIs financieros en tiempo real
- ✏️ **Registro de asientos** — Partida doble con validación automática
- 🔍 **Buscador de cuentas PUC** — Por código o nombre
- ⚡ **Plantillas rápidas** — Venta, compra, nómina, préstamo, etc.
- 📒 **Libro diario** — Con filtros por tipo de cuenta
- ⚖️ **Balance general** — Verificación automática de ecuación contable
- 💹 **P&G** — Estado de pérdidas y ganancias
- 💧 **Flujo de caja** — Entradas y salidas clasificadas
- 💾 **Almacenamiento local** — Los datos se guardan en el navegador

## 🗂 Plan de Cuentas incluido

Clases 1 al 7 del PUC colombiano (Decreto 2650 de 1993):
- **Clase 1** — Activo
- **Clase 2** — Pasivo
- **Clase 3** — Patrimonio
- **Clase 4** — Ingresos
- **Clase 5** — Gastos
- **Clase 6** — Costos de Ventas
- **Clase 7** — Costos de Producción

## 🚀 Instalación y ejecución

### Prerrequisitos
- Node.js 18 o superior → [nodejs.org](https://nodejs.org)
- npm (viene incluido con Node.js)

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre http://localhost:5173 en tu navegador.

### Otros comandos

```bash
# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## 📤 Subir a GitHub

```bash
# Inicializar repositorio
git init
git add .
git commit -m "feat: sistema de contabilidad PUC Colombia"

# Conectar con GitHub (reemplaza TU_USUARIO y TU_REPO)
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

## 🏗 Estructura del proyecto

```
contabilidad-colombia/
├── src/
│   ├── components/
│   │   ├── CuentaSelector.jsx   # Buscador de cuentas PUC
│   │   ├── Dashboard.jsx         # Vista principal con KPIs
│   │   ├── NuevoAsiento.jsx      # Registro de operaciones
│   │   ├── LibroDiario.jsx       # Historial de asientos
│   │   ├── BalanceGeneral.jsx    # Balance de situación
│   │   ├── EstadoPyG.jsx         # Pérdidas y ganancias
│   │   └── FlujoCaja.jsx         # Flujo de efectivo
│   ├── data/
│   │   └── PUC.js                # Plan Único de Cuentas
│   ├── utils/
│   │   ├── helpers.js            # Funciones utilitarias
│   │   ├── storage.js            # localStorage
│   │   └── styles.js             # Estilos centralizados
│   ├── App.jsx                   # Componente raíz
│   ├── main.jsx                  # Punto de entrada
│   └── index.css                 # Estilos globales
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 📝 Notas

- Los datos se almacenan en **localStorage** del navegador. No se pierden al cerrar el navegador.
- Para respaldar los datos, considera exportar a JSON en futuras versiones.
- Este sistema es para uso educativo y de gestión personal. Para contabilidad formal, consulte un contador.

---

Desarrollado con ❤️ para Colombia 🇨🇴
