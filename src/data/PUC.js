// ============================================================
// PLAN ÚNICO DE CUENTAS (PUC) - COLOMBIA
// Decreto 2650 de 1993 y sus modificaciones
// ============================================================

export const PUC = {
  "1": {
    nombre: "ACTIVO",
    tipo: "activo",
    subcuentas: {
      "11": {
        nombre: "Disponible",
        subcuentas: {
          "1105": "Caja General",
          "1110": "Bancos",
          "1115": "Remesas en tránsito",
          "1120": "Cuentas de ahorro",
        },
      },
      "12": {
        nombre: "Inversiones",
        subcuentas: {
          "1205": "Acciones",
          "1210": "Cuotas o partes de interés social",
          "1225": "Certificados de Depósito a Término (CDT)",
          "1230": "Bonos",
          "1235": "Títulos valores",
        },
      },
      "13": {
        nombre: "Deudores",
        subcuentas: {
          "1305": "Clientes",
          "1310": "Cuentas corrientes comerciales",
          "1315": "Deudores por mercancías",
          "1320": "Deudores varios",
          "1325": "Cuentas por cobrar a trabajadores",
          "1330": "Anticipos y avances",
          "1335": "Depósitos",
          "1340": "Promesas de compraventa",
          "1345": "Ingresos por cobrar",
          "1350": "Reclamaciones",
          "1355": "Anticipo de impuestos y contribuciones",
          "1360": "Retenciones en la fuente",
          "1365": "Retenciones por IVA",
          "1370": "Retenciones por ICA",
        },
      },
      "14": {
        nombre: "Inventarios",
        subcuentas: {
          "1405": "Materias primas",
          "1410": "Productos en proceso",
          "1415": "Obras de construcción en curso",
          "1417": "Obras de urbanismo",
          "1420": "Contratos en ejecución",
          "1425": "Cultivos en desarrollo",
          "1428": "Plantaciones agrícolas",
          "1430": "Productos terminados",
          "1435": "Mercancías no fabricadas por la empresa",
          "1440": "Bienes raíces para la venta",
          "1445": "Semovientes",
          "1450": "Terrenos",
          "1455": "Materiales, repuestos y accesorios",
          "1460": "Envases y empaques",
          "1465": "Inventarios en tránsito",
        },
      },
      "15": {
        nombre: "Propiedades, Planta y Equipo",
        subcuentas: {
          "1504": "Terrenos",
          "1508": "Construcciones y edificaciones",
          "1512": "Maquinaria y equipo",
          "1516": "Equipo de oficina",
          "1520": "Equipo de computación y comunicación",
          "1524": "Equipo médico-científico",
          "1528": "Equipo de hoteles y restaurantes",
          "1532": "Equipo de transporte, tracción y elevación",
          "1536": "Equipo de construcción y maquinaria pesada",
          "1540": "Equipo de molienda",
          "1544": "Acueducto, planta y redes",
          "1548": "Plantas y redes eléctrica",
          "1552": "Vías de comunicación",
          "1556": "Yacimientos",
          "1560": "Minas y canteras",
          "1564": "Plantaciones agrícolas y forestales",
          "1568": "Semovientes",
          "1572": "Propiedades, planta y equipo en tránsito",
          "1576": "Importaciones en curso",
          "1580": "Depreciación acumulada (CR)",
        },
      },
      "16": {
        nombre: "Intangibles",
        subcuentas: {
          "1605": "Crédito mercantil",
          "1610": "Marcas",
          "1615": "Patentes",
          "1620": "Concesiones y franquicias",
          "1625": "Derechos",
          "1630": "Know how",
          "1635": "Licencias",
          "1640": "Plusvalía",
        },
      },
      "17": {
        nombre: "Diferidos",
        subcuentas: {
          "1705": "Gastos pagados por anticipado",
          "1710": "Cargos diferidos",
          "1715": "Costos de exploración por amortizar",
          "1720": "Costos de investigación y desarrollo",
          "1725": "Contribuciones y afiliaciones",
          "1730": "Impuesto diferido (débito)",
        },
      },
      "18": {
        nombre: "Otros Activos",
        subcuentas: {
          "1805": "Bienes de arte y cultura",
          "1810": "Depósitos",
          "1815": "Bienes entregados en garantía",
          "1820": "Bienes en operación leasing",
        },
      },
      "19": {
        nombre: "Valorizaciones",
        subcuentas: {
          "1905": "De inversiones",
          "1910": "De propiedades, planta y equipo",
          "1915": "De otros activos",
        },
      },
    },
  },

  "2": {
    nombre: "PASIVO",
    tipo: "pasivo",
    subcuentas: {
      "21": {
        nombre: "Obligaciones Financieras",
        subcuentas: {
          "2105": "Bancos nacionales",
          "2110": "Bancos del exterior",
          "2115": "Corporaciones financieras",
          "2120": "Compañías de financiamiento",
          "2125": "Créditos de fomento",
          "2130": "Otros organismos de crédito",
          "2135": "Obligaciones en operaciones leasing",
          "2140": "Préstamos de particulares",
          "2145": "Tarjetas de crédito",
        },
      },
      "22": {
        nombre: "Proveedores",
        subcuentas: {
          "2205": "Proveedores nacionales",
          "2210": "Proveedores del exterior",
          "2215": "Proveedores de materia prima",
          "2220": "Proveedores de servicios",
        },
      },
      "23": {
        nombre: "Cuentas por Pagar",
        subcuentas: {
          "2305": "Compañías vinculadas",
          "2310": "Compañías afiliadas",
          "2315": "A contratistas",
          "2320": "A empleados",
          "2325": "Dividendos y participaciones por pagar",
          "2330": "Retención en la fuente",
          "2335": "Retenciones y aportes de nómina",
          "2340": "Retenciones por IVA",
          "2345": "Retenciones por ICA",
          "2350": "Derechos de autor",
          "2355": "Cuotas partes pensiones",
          "2360": "Dividendos por pagar",
          "2365": "Costos y gastos por pagar",
          "2370": "Instalamentos por pagar",
          "2380": "Acreedores varios",
        },
      },
      "24": {
        nombre: "Impuestos, Gravámenes y Tasas",
        subcuentas: {
          "2404": "Impuesto sobre las ventas por pagar (IVA)",
          "2408": "Retención en la fuente",
          "2412": "Retenciones ICA",
          "2416": "Impuesto de renta y complementarios",
          "2420": "Impuesto de industria y comercio",
          "2424": "Impuesto predial unificado",
          "2428": "Impuesto sobre vehículos",
          "2432": "Impuesto de timbre",
          "2436": "Impuesto especial sobre exportaciones",
          "2440": "Impuesto al valor agregado descontable (CR)",
        },
      },
      "25": {
        nombre: "Obligaciones Laborales",
        subcuentas: {
          "2505": "Salarios por pagar",
          "2510": "Cesantías consolidadas",
          "2515": "Intereses sobre las cesantías",
          "2520": "Prima de servicios",
          "2525": "Vacaciones consolidadas",
          "2530": "Prestaciones extralegales",
          "2535": "Pensiones de jubilación",
          "2540": "Pensiones de invalidez",
          "2545": "Otras prestaciones",
        },
      },
      "26": {
        nombre: "Pasivos Estimados y Provisiones",
        subcuentas: {
          "2605": "Para costos y gastos",
          "2610": "Para obligaciones fiscales",
          "2615": "Para prestaciones sociales",
          "2620": "Para obligaciones laborales",
          "2625": "Para pensiones de jubilación",
          "2630": "Para activos desvalorizados",
          "2635": "Para obras de urbanismo",
          "2640": "Para mantenimiento y reparaciones",
          "2695": "Otras provisiones",
        },
      },
      "27": {
        nombre: "Diferidos",
        subcuentas: {
          "2705": "Ingresos recibidos por anticipado",
          "2710": "Abonos diferidos",
          "2715": "Créditos diferidos",
        },
      },
      "28": {
        nombre: "Otros Pasivos",
        subcuentas: {
          "2805": "Anticipos y avances recibidos",
          "2810": "Depósitos recibidos",
          "2815": "Ingresos recibidos para terceros",
          "2820": "Cuentas de operaciones conjuntas",
          "2825": "Bonos y papeles comerciales",
          "2830": "Intereses por pagar",
          "2895": "Otros",
        },
      },
      "29": {
        nombre: "Bonos y Papeles Comerciales",
        subcuentas: {
          "2905": "Bonos en circulación",
          "2910": "Bonos convertibles en acciones",
          "2915": "Papeles comerciales",
        },
      },
    },
  },

  "3": {
    nombre: "PATRIMONIO",
    tipo: "patrimonio",
    subcuentas: {
      "31": {
        nombre: "Capital Social",
        subcuentas: {
          "3105": "Capital suscrito y pagado",
          "3110": "Aportes sociales",
          "3115": "Capital de personas naturales",
          "3120": "Capital asignado",
        },
      },
      "32": {
        nombre: "Superávit de Capital",
        subcuentas: {
          "3205": "Prima en colocación de acciones, cuotas o partes de interés",
          "3210": "Donaciones",
          "3215": "Crédito mercantil",
          "3220": "Know how",
          "3225": "Superávit por fusión",
          "3230": "Superávit método de participación",
        },
      },
      "33": {
        nombre: "Reservas",
        subcuentas: {
          "3305": "Reserva legal",
          "3310": "Reservas estatutarias",
          "3315": "Reservas ocasionales",
          "3320": "Reserva para readquisición de acciones propias",
          "3325": "Reservas por disposiciones fiscales",
        },
      },
      "34": {
        nombre: "Revalorización del Patrimonio",
        subcuentas: {
          "3405": "Revalorización del patrimonio",
        },
      },
      "35": {
        nombre: "Dividendos o Participaciones Decretados",
        subcuentas: {
          "3505": "En acciones, cuotas o partes de interés",
          "3510": "En especie",
          "3515": "En efectivo",
        },
      },
      "36": {
        nombre: "Resultados del Ejercicio",
        subcuentas: {
          "3605": "Utilidad del ejercicio",
          "3610": "Pérdida del ejercicio",
        },
      },
      "37": {
        nombre: "Resultados de Ejercicios Anteriores",
        subcuentas: {
          "3705": "Utilidades acumuladas",
          "3710": "Pérdidas acumuladas",
        },
      },
      "38": {
        nombre: "Superávit por Valorizaciones",
        subcuentas: {
          "3805": "De inversiones",
          "3810": "De propiedades, planta y equipo",
          "3815": "De otros activos",
        },
      },
    },
  },

  "4": {
    nombre: "INGRESOS",
    tipo: "ingreso",
    subcuentas: {
      "41": {
        nombre: "Operacionales",
        subcuentas: {
          "4105": "Industria manufacturera",
          "4110": "Empresas agropecuarias y de pesca",
          "4115": "Empresas mineras",
          "4120": "Empresas de construcción",
          "4125": "Comercio al por mayor y al por menor",
          "4130": "Empresas de servicios",
          "4135": "Honorarios",
          "4140": "Comisiones",
          "4145": "Servicios técnicos",
          "4150": "Actividades de servicios varios",
          "4155": "Intereses de cartera de créditos",
          "4160": "Ingresos en operaciones de leasing",
          "4165": "Descuentos comerciales condicionados",
          "4170": "Regalías",
          "4175": "Dividendos y participaciones",
        },
      },
      "42": {
        nombre: "No Operacionales",
        subcuentas: {
          "4205": "Financieros",
          "4210": "Dividendos y participaciones",
          "4215": "Arrendamientos",
          "4220": "Comisiones",
          "4225": "Honorarios",
          "4230": "Servicios",
          "4235": "Utilidad en venta de inversiones",
          "4240": "Utilidad en venta de propiedades, planta y equipo",
          "4245": "Utilidad en venta de otros activos",
          "4250": "Recuperaciones",
          "4255": "Indemnizaciones",
          "4260": "Ingresos de ejercicios anteriores",
          "4265": "Ingresos no constitutivos de renta",
          "4270": "Participaciones",
          "4275": "Sobrantes en caja",
          "4280": "Donaciones",
          "4295": "Diversos",
        },
      },
    },
  },

  "5": {
    nombre: "GASTOS",
    tipo: "gasto",
    subcuentas: {
      "51": {
        nombre: "Operacionales de Administración",
        subcuentas: {
          "5105": "Gastos de personal",
          "5110": "Honorarios",
          "5115": "Impuestos",
          "5120": "Arrendamientos",
          "5125": "Contribuciones y afiliaciones",
          "5130": "Seguros",
          "5135": "Servicios",
          "5140": "Gastos legales",
          "5145": "Mantenimiento y reparaciones",
          "5150": "Adecuación e instalación",
          "5155": "Gastos de viaje",
          "5160": "Depreciaciones",
          "5165": "Amortizaciones",
          "5170": "Provisiones",
          "5175": "Diversos",
          "5195": "Otros gastos de administración",
        },
      },
      "52": {
        nombre: "Operacionales de Ventas",
        subcuentas: {
          "5205": "Gastos de personal de ventas",
          "5210": "Honorarios",
          "5215": "Impuestos",
          "5220": "Arrendamientos",
          "5225": "Contribuciones y afiliaciones",
          "5230": "Seguros",
          "5235": "Servicios de ventas",
          "5240": "Gastos legales",
          "5245": "Mantenimiento y reparaciones",
          "5250": "Adecuación e instalación",
          "5255": "Gastos de viaje de ventas",
          "5260": "Depreciaciones",
          "5265": "Amortizaciones",
          "5270": "Provisiones",
          "5275": "Publicidad y propaganda",
          "5280": "Relaciones públicas",
          "5285": "Gastos de representación",
          "5295": "Diversos de ventas",
        },
      },
      "53": {
        nombre: "No Operacionales",
        subcuentas: {
          "5305": "Financieros",
          "5310": "Pérdida en venta y retiro de bienes",
          "5315": "Gastos extraordinarios",
          "5320": "Gastos para ejercicios anteriores",
          "5325": "Impuesto de renta y complementarios",
          "5330": "Multas, sanciones y litigios",
          "5335": "Impuesto al patrimonio",
          "5340": "Donaciones",
          "5395": "Otros gastos no operacionales",
        },
      },
    },
  },

  "6": {
    nombre: "COSTOS DE VENTAS",
    tipo: "costo",
    subcuentas: {
      "61": {
        nombre: "Costo de Ventas y de Prestación de Servicios",
        subcuentas: {
          "6105": "De mercancías vendidas",
          "6110": "De productos terminados",
          "6115": "De materias primas consumidas",
          "6120": "De servicios prestados",
          "6125": "De agropecuarios vendidos",
          "6130": "De mineros vendidos",
          "6135": "De contratos terminados y entregados",
          "6145": "De activos en operación de leasing",
        },
      },
    },
  },

  "7": {
    nombre: "COSTOS DE PRODUCCIÓN O DE OPERACIÓN",
    tipo: "costo",
    subcuentas: {
      "71": {
        nombre: "Materia Prima",
        subcuentas: {
          "7105": "Materias primas utilizadas",
          "7110": "Materiales utilizados",
          "7115": "Materiales en transformación",
        },
      },
      "72": {
        nombre: "Mano de Obra Directa",
        subcuentas: {
          "7205": "Sueldos y salarios",
          "7210": "Horas extras y recargos",
          "7215": "Auxilio de transporte",
          "7220": "Comisiones",
          "7225": "Incapacidades",
          "7230": "Bonificaciones",
          "7235": "Auxilio de alimentación",
          "7240": "Prima de servicios",
          "7245": "Vacaciones",
          "7250": "Cesantías",
          "7255": "Intereses sobre cesantías",
          "7260": "Pensiones de jubilación",
          "7265": "Aportes a EPS",
          "7270": "Aportes a ARL",
          "7275": "Aportes a fondos de pensiones",
          "7280": "Aportes a ICBF, SENA y Caja de Compensación",
        },
      },
      "73": {
        nombre: "Costos Indirectos de Fabricación",
        subcuentas: {
          "7305": "Materiales indirectos",
          "7310": "Mano de obra indirecta",
          "7315": "Depreciaciones",
          "7320": "Amortizaciones",
          "7325": "Agotamiento",
          "7330": "Servicios públicos de producción",
          "7335": "Arrendamientos de producción",
          "7340": "Seguros de producción",
          "7345": "Mantenimiento de producción",
          "7395": "Otros costos indirectos",
        },
      },
    },
  },
};

// Aplana el PUC para búsqueda rápida
export const flatCuentas = {};
Object.entries(PUC).forEach(([clase, claseData]) => {
  flatCuentas[clase] = { codigo: clase, nombre: claseData.nombre, tipo: claseData.tipo };
  Object.entries(claseData.subcuentas).forEach(([grupo, grupoData]) => {
    flatCuentas[grupo] = { codigo: grupo, nombre: grupoData.nombre, tipo: claseData.tipo };
    Object.entries(grupoData.subcuentas).forEach(([cuenta, nombre]) => {
      flatCuentas[cuenta] = { codigo: cuenta, nombre, tipo: claseData.tipo };
    });
  });
});

export const TIPO_COLORS = {
  activo: "#1a7a4a",
  pasivo: "#c0392b",
  patrimonio: "#7d3c98",
  ingreso: "#1a5276",
  gasto: "#b7950b",
  costo: "#6e2f1a",
};
