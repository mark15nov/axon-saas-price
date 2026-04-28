import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import DashboardView from './views/DashboardView'
import QuotesView from './views/QuotesView'
import PricingWorkspace from './components/PricingWorkspace'
import PlaceholderView from './views/PlaceholderView'

const viewMeta = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Resumen de pricing y cotizaciones',
    action: 'Nueva cotización',
  },
  quote: {
    title: 'Análisis de pricing',
    subtitle: 'Cotiza con inteligencia, gana con margen',
  },
  quotes: {
    title: 'Cotizaciones',
    subtitle: 'Todas tus cotizaciones en un solo lugar',
    action: 'Nueva cotización',
  },
  clients: {
    title: 'Clientes',
    subtitle: 'Cartera completa con perfiles de pricing',
  },
  team: {
    title: 'Equipo de ventas',
    subtitle: 'Performance individual y disciplina de pricing',
  },
  insights: {
    title: 'Insights',
    subtitle: 'Análisis profundo de tu portafolio',
  },
  ai: {
    title: 'AXON Brain',
    subtitle: 'Predicciones avanzadas y modelo entrenado',
  },
}

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const meta = viewMeta[activeView]

  const handleAction = () => {
    setActiveView('quote')
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />
      case 'quote':
        return <PricingWorkspace />
      case 'quotes':
        return <QuotesView />
      case 'clients':
        return <PlaceholderView title="Cartera de Clientes" description="Aquí verás todos tus clientes con su perfil de pricing personalizado, elasticidad detectada, histórico de deals y patrones de compra." />
      case 'team':
        return <PlaceholderView title="Equipo de Ventas" description="Performance individual de cada vendedor, disciplina de precio, deals ganados, margen promedio y áreas de mejora detectadas por la IA." />
      case 'insights':
        return <PlaceholderView title="Insights Avanzados" description="Análisis de elasticidad por industria, comportamiento de competencia, patrones estacionales y oportunidades de optimización." />
      case 'ai':
        return <PlaceholderView title="AXON Brain" description="Modelo de IA entrenado con tus datos. Predicciones avanzadas, análisis de cohortes y simulaciones de pricing." />
      default:
        return <DashboardView />
    }
  }

  return (
    <div className="flex min-h-screen bg-axon-gray-50">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 min-w-0">
        <TopBar
          title={meta.title}
          subtitle={meta.subtitle}
          action={meta.action}
          onAction={handleAction}
        />
        {renderView()}
      </main>
    </div>
  )
}

export default App
