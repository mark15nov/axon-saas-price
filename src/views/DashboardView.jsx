import StatsCards from '../components/StatsCards'
import AIInsightBanner from '../components/AIInsightBanner'
import ChartsPanel from '../components/ChartsPanel'
import RecentQuotesTable from '../components/RecentQuotesTable'
import TeamPanel from '../components/TeamPanel'

export default function DashboardView() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <AIInsightBanner />
      <StatsCards />
      <ChartsPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentQuotesTable />
        </div>
        <div className="lg:col-span-1">
          <TeamPanel />
        </div>
      </div>
    </div>
  )
}
