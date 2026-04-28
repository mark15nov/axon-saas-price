# AXON Price — Dashboard Demo

Maqueta funcional del producto **AXON Price**, el SaaS de pricing inteligente para PyMEs B2B en LATAM.

> *"Deja de cotizar al tanteo. La IA te dice exactamente cuánto cobrarle a cada cliente B2B según su perfil, urgencia, historial y mercado — para ganar más deals con mejor margen."*

---

## ☀️ Diseño claro / Light theme

A diferencia de AXON Retain (dark mode), este SaaS usa un diseño **light theme premium** estilo Linear / Notion:

- Fondo blanco/gris muy claro
- Amarillo AXON `#f4c828` como acento principal y CTAs destacados
- Negro tinta `#0a0a0a` para botones primarios y texto
- Sombras sutiles, jerarquía visual fuerte
- Tipografía Inter con feature settings activados

---

## 🚀 Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (paleta light + amarillo AXON)
- **Recharts** para gráficos
- **Lucide React** para iconos

---

## 📦 Instalación

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # producción
npm run preview  # preview del build
```

---

## 🗂️ Estructura

```
axon-price/
├── public/
│   └── favicon.svg              # Logo amarillo
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Nav lateral con CTA destacado
│   │   ├── TopBar.jsx           # Header con búsqueda
│   │   ├── StatsCards.jsx       # KPIs principales
│   │   ├── AIInsightBanner.jsx  # Banner IA del día
│   │   ├── ChartsPanel.jsx      # Win rate + margen por industria
│   │   ├── RecentQuotesTable.jsx # Tabla de cotizaciones
│   │   ├── TeamPanel.jsx        # Top vendedores
│   │   └── PricingWorkspace.jsx # ⭐ FEATURE ESTRELLA
│   ├── views/
│   │   ├── DashboardView.jsx    # Vista principal
│   │   ├── QuotesView.jsx       # Lista de cotizaciones
│   │   └── PlaceholderView.jsx  # Vistas pendientes
│   ├── data/
│   │   └── mockData.js          # Data B2B mexicana realista
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🎨 Sistema de diseño

### Paleta light

| Token | Hex | Uso |
|---|---|---|
| `axon-yellow` | `#f4c828` | CTA secundarios, highlights, recomendado |
| `axon-yellow-bg` | `#fefbe9` | Backgrounds suaves IA |
| `axon-yellow-dark` | `#d4ab18` | Texto sobre fondo claro |
| `axon-ink` | `#0a0a0a` | Texto principal, botones primarios |
| `axon-gray-50` | `#fafafa` | Background general |
| `axon-gray-150` | `#ebebeb` | Bordes sutiles |
| `axon-gray-500` | `#737373` | Texto secundario |

### Niveles de pricing

- 💰 **Piso** (gris): no bajar de aquí — margen mínimo
- ⭐ **Óptimo** (amarillo, recomendado): mejor balance margen/probabilidad
- 🚀 **Agresivo** (verde): cuando hay urgencia confirmada

---

## ⚡ Feature estrella: Pricing Workspace

La vista **"Nueva cotización"** es el corazón del producto:

### Layout 3 columnas:

**1. Inputs del deal (izquierda)**
- Datos del cliente (auto-completado por IA con datos de empresa)
- Datos del producto + cantidad + urgencia
- Datos detectados automáticamente (facturación, empleados, histórico)

**2. Análisis IA (derecha, top)**
- Header con AXON Brain procesando
- Perfil del cliente detectado
- Elasticidad de precio
- Señal de urgencia (confirmada/no)

**3. 3 rangos de precio (cards)**
- **Piso**: prob. 95%, margen 22%
- **Óptimo** ⭐ (highlighted): prob. 78%, margen 31%
- **Agresivo**: prob. 52%, margen 38%

Cada card muestra: precio total, precio unitario, margen, probabilidad, ganancia esperada.

**4. Argumentos de venta**
- 4 argumentos generados por IA, ordenados por peso
- Tags FUERTE para los más persuasivos

**5. Alertas inteligentes**
- ⚠️ Warning si el vendedor quiere descontar abajo del piso
- ℹ️ Info sobre valor de relación (cliente VIP)

**6. Footer de acción (negro)**
- Precio seleccionado destacado
- Botones: Generar PDF / Enviar cotización

### Interactividad incluida:
- Selección de tier de precio (animado)
- Botón Re-analizar con loading state
- Hover states en todas las tablas
- Animaciones slide-up al cargar resultados

---

## 🧠 Vistas implementadas

### ✅ Dashboard
- Banner IA del día con 3 cotizaciones críticas
- 4 KPIs (cotizaciones, win rate, margen, ingreso extra)
- Gráfico Win rate con AXON vs sin AXON (con métricas de impacto)
- Gráfico de margen por industria
- Tabla de cotizaciones recientes
- Panel de Top vendedores

### ✅ Nueva cotización (Pricing Workspace)
- Toda la lógica del producto en una sola vista

### ✅ Cotizaciones (lista)
- Stats summary (total, pendientes, ganadas, win rate)
- Tabs de filtro por estado
- Tabla completa

### 🔜 Pendientes (placeholders)
- Clientes (perfiles de pricing)
- Equipo de ventas (performance individual)
- Insights (análisis avanzados)
- AXON Brain (modelo entrenado)

---

## 💡 Data mock incluida

Todos los datos representan PyMEs B2B mexicanas reales:

- Constructora Vega Hermanos (construcción, Querétaro)
- Distribuidora Industrial del Norte
- Manufactura López
- Logística Express MX
- Agencia Pixel Studio
- Refacciones del Bajío

Cotización activa de ejemplo: **500kg de tornillería estructural M16** para Constructora Vega — con análisis IA completo, 14 deals históricos, 3 competidores detectados, urgencia confirmada.

---

## 🔧 Próximos pasos para Cursor

1. **Backend real** — reemplazar `mockData.js` con API de AXON
2. **Modelo de pricing IA** — pipeline ML con datos del cliente
3. **Integraciones**:
   - HubSpot/Pipedrive/Salesforce CRM
   - ERPs (Contpaqi, Aspel, SAP B1)
   - Email + WhatsApp Business para captura de RFQs
4. **Generador PDF** — output de cotización profesional
5. **Auth multi-tenant** — login por empresa
6. **Onboarding** — flujo para conectar histórico de deals

---

## 🎯 Cliente target

PyMEs B2B con cotización personalizada:
- Tickets entre $10k – $5M MXN/deal
- 20-200 deals/mes
- 3-25 vendedores
- Sectores: distribuidores industriales, construcción, manufactura, servicios profesionales B2B, mayoristas

**Pricing previsto:**
- Starter: $2,499 MXN/mes
- **Pro: $5,999 MXN/mes** ⭐
- Enterprise: $14,999 MXN/mes

---

Construido para Mark Trachtman Goldman · AXON B2B AI
