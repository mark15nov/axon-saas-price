// AXON Price - Mock data for B2B PyME Mexican context
// All prices in MXN

export const dashboardStats = {
  cotizacionesMes: 187,
  tasaGanada: 64,
  tasaGanadaDelta: +8,
  margenPromedio: 31.4,
  margenDelta: +4.2,
  ingresoExtra: 1240000,
  ingresoExtraDelta: +18,
  margenPerdidoEvitado: 384000,
}

export const cotizacionesRecientes = [
  {
    id: 1,
    cliente: 'Constructora Vega Hermanos',
    industria: 'Construcción',
    contacto: 'Ing. Luis Vega',
    producto: '500 kg de tornillería estructural M16',
    cantidad: 500,
    unidad: 'kg',
    urgencia: 'alta',
    precioOptimo: 187500,
    precioPiso: 165000,
    precioMaximo: 204000,
    margenOptimo: 31,
    probabilidadGanar: 78,
    estado: 'pendiente',
    fechaSolicitud: '2026-04-27',
    historialCompras: 14,
    diasComoCliente: 1460,
  },
  {
    id: 2,
    cliente: 'Distribuidora Industrial del Norte',
    industria: 'Distribución industrial',
    contacto: 'Lic. Carmen Salinas',
    producto: 'Lote de herramientas eléctricas Bosch',
    cantidad: 24,
    unidad: 'piezas',
    urgencia: 'media',
    precioOptimo: 89400,
    precioPiso: 78000,
    precioMaximo: 96500,
    margenOptimo: 27,
    probabilidadGanar: 71,
    estado: 'enviada',
    fechaSolicitud: '2026-04-26',
    historialCompras: 8,
    diasComoCliente: 540,
  },
  {
    id: 3,
    cliente: 'Manufactura López',
    industria: 'Manufactura',
    contacto: 'Sr. Ricardo López',
    producto: 'Refacciones para línea de producción',
    cantidad: 1,
    unidad: 'paquete',
    urgencia: 'critica',
    precioOptimo: 245000,
    precioPiso: 215000,
    precioMaximo: 268000,
    margenOptimo: 35,
    probabilidadGanar: 84,
    estado: 'ganada',
    fechaSolicitud: '2026-04-25',
    historialCompras: 22,
    diasComoCliente: 1095,
  },
  {
    id: 4,
    cliente: 'Logística Express MX',
    industria: 'Logística',
    contacto: 'Ing. Patricia Núñez',
    producto: 'Servicio de mantenimiento anual',
    cantidad: 1,
    unidad: 'contrato',
    urgencia: 'baja',
    precioOptimo: 156000,
    precioPiso: 138000,
    precioMaximo: 172000,
    margenOptimo: 42,
    probabilidadGanar: 65,
    estado: 'pendiente',
    fechaSolicitud: '2026-04-27',
    historialCompras: 3,
    diasComoCliente: 280,
  },
  {
    id: 5,
    cliente: 'Agencia Pixel Studio',
    industria: 'Servicios profesionales',
    contacto: 'Carlos Mendoza',
    producto: 'Retainer mensual de software',
    cantidad: 12,
    unidad: 'meses',
    urgencia: 'media',
    precioOptimo: 264000,
    precioPiso: 234000,
    precioMaximo: 288000,
    margenOptimo: 38,
    probabilidadGanar: 73,
    estado: 'enviada',
    fechaSolicitud: '2026-04-24',
    historialCompras: 6,
    diasComoCliente: 720,
  },
  {
    id: 6,
    cliente: 'Refacciones del Bajío',
    industria: 'Automotriz',
    contacto: 'Sr. Eduardo Ramírez',
    producto: 'Inventario de balatas y filtros',
    cantidad: 200,
    unidad: 'piezas',
    urgencia: 'media',
    precioOptimo: 112000,
    precioPiso: 98000,
    precioMaximo: 124000,
    margenOptimo: 29,
    probabilidadGanar: 69,
    estado: 'perdida',
    fechaSolicitud: '2026-04-22',
    historialCompras: 11,
    diasComoCliente: 820,
  },
]

// Active quote in the workspace - the one being analyzed in detail
export const cotizacionActiva = {
  id: 1,
  cliente: 'Constructora Vega Hermanos',
  industria: 'Construcción',
  contacto: 'Ing. Luis Vega',
  empresa: {
    facturacionAnual: 80000000,
    empleados: 65,
    ubicacion: 'Querétaro, México',
    sector: 'Construcción residencial y comercial',
  },
  producto: 'Tornillería estructural M16 grado 8.8',
  cantidad: 500,
  unidad: 'kg',
  urgencia: 'alta',
  plazoEntrega: '4 días',

  // Histórico con este cliente
  historial: {
    totalDeals: 14,
    deals_ganados: 7,
    deals_perdidos: 7,
    ticketPromedio: 165000,
    ultimaCompra: '2025-10-15',
    ultimaCompraMonto: 178000,
    ultimaCompraPrecioKg: 360,
  },

  // Análisis IA del prospecto
  analisisIA: {
    perfilCliente: 'Cliente recurrente, precio-sensible cuando hay tiempo, paga premium en urgencias',
    elasticidadDetectada: 'Alta tolerancia a +12% sobre precio normal cuando es urgente',
    competencia: ['Acero del Centro', 'Distribuidora Industrial', 'Aceros Bajío'],
    señalUrgencia: 'CONFIRMADA - mencionó "lo necesitamos para esta semana sí o sí"',
  },

  // Rangos de precio sugeridos
  rangos: {
    piso: {
      precio: 165000,
      precioUnitario: 330,
      margen: 22,
      probabilidad: 95,
      ganancia: 36300,
    },
    optimo: {
      precio: 187500,
      precioUnitario: 375,
      margen: 31,
      probabilidad: 78,
      ganancia: 58125,
      recomendado: true,
    },
    agresivo: {
      precio: 204000,
      precioUnitario: 408,
      margen: 38,
      probabilidad: 52,
      ganancia: 77520,
    },
  },

  // Argumentos de venta
  argumentos: [
    {
      titulo: 'Entrega garantizada en 4 días',
      detalle: 'Su mayor dolor actual. Stock confirmado en almacén.',
      peso: 'alto',
    },
    {
      titulo: 'Inflación del acero +8% en 6 meses',
      detalle: 'Última compra fue a $360/kg. Este precio refleja realidad de mercado, no es alza arbitraria.',
      peso: 'alto',
    },
    {
      titulo: 'Calidad certificada grado 8.8',
      detalle: 'Cumple con normas para construcción estructural. Diferenciador vs proveedores baratos.',
      peso: 'medio',
    },
    {
      titulo: 'Crédito a 30 días disponible',
      detalle: 'Patrón de pago histórico: puntual. Podemos extenderle términos.',
      peso: 'medio',
    },
  ],

  // Alertas
  alertas: [
    {
      tipo: 'warning',
      mensaje: 'Si descuentas abajo de $175,000 requieres aprobación del Director Comercial',
    },
    {
      tipo: 'info',
      mensaje: 'Cliente VIP: ha generado $2.3M MXN en 4 años. Considerar valor de relación.',
    },
  ],
}

// Histórico de win rate por mes
export const winRateHistorico = [
  { mes: 'Nov', conIA: 64, sinIA: 48 },
  { mes: 'Dic', conIA: 68, sinIA: 51 },
  { mes: 'Ene', conIA: 71, sinIA: 49 },
  { mes: 'Feb', conIA: 69, sinIA: 52 },
  { mes: 'Mar', conIA: 75, sinIA: 50 },
  { mes: 'Abr', conIA: 78, sinIA: 53 },
]

// Distribución de margen
export const margenPorIndustria = [
  { industria: 'Construcción', margen: 34 },
  { industria: 'Manufactura', margen: 38 },
  { industria: 'Logística', margen: 41 },
  { industria: 'Distribución', margen: 27 },
  { industria: 'Automotriz', margen: 29 },
  { industria: 'Servicios', margen: 42 },
]

export const equipoVentas = [
  { nombre: 'Carlos Méndez', dealsGanados: 23, margenPromedio: 33, disciplinaPrecio: 92 },
  { nombre: 'Andrea Torres', dealsGanados: 19, margenPromedio: 36, disciplinaPrecio: 96 },
  { nombre: 'Luis Hernández', dealsGanados: 17, margenPromedio: 28, disciplinaPrecio: 78 },
  { nombre: 'Mariana Ruiz', dealsGanados: 21, margenPromedio: 31, disciplinaPrecio: 88 },
]

export const formatMXN = (v) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(v)

export const formatNumber = (v) =>
  new Intl.NumberFormat('es-MX').format(v)
