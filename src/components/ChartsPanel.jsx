import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Legend } from 'recharts'
import { winRateHistorico, margenPorIndustria } from '../data/mockData'

export default function ChartsPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
      {/* Win rate */}
      <div className="lg:col-span-2 card p-5">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-base font-bold text-axon-ink">Win rate: con AXON vs sin AXON</h3>
            <p className="text-xs text-axon-gray-500 mt-0.5">Comparación últimos 6 meses · % de cotizaciones ganadas</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-axon-yellow"></span>
              <span className="text-axon-gray-600 font-medium">Con AXON</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-axon-gray-300 border-dashed"></span>
              <span className="text-axon-gray-600 font-medium">Sin AXON</span>
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={winRateHistorico} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
            <XAxis
              dataKey="mes"
              tick={{ fill: '#737373', fontSize: 11, fontWeight: 500 }}
              axisLine={{ stroke: '#e5e5e5' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#737373', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              domain={[40, 85]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              cursor={{ stroke: '#f4c828', strokeWidth: 1, strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e5e5',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)',
              }}
              labelStyle={{ color: '#404040', fontWeight: 600 }}
              formatter={(value) => `${value}%`}
            />
            <Line
              type="monotone"
              dataKey="conIA"
              stroke="#f4c828"
              strokeWidth={3}
              dot={{ fill: '#f4c828', r: 5, strokeWidth: 2, stroke: 'white' }}
              activeDot={{ r: 7 }}
              name="Con AXON"
            />
            <Line
              type="monotone"
              dataKey="sinIA"
              stroke="#a3a3a3"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#a3a3a3', r: 4, strokeWidth: 2, stroke: 'white' }}
              name="Sin AXON"
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-2 pt-4 border-t border-axon-gray-100 flex items-center justify-around text-center">
          <div>
            <div className="text-xs text-axon-gray-500 mb-1">Mejora promedio</div>
            <div className="text-lg font-bold axon-text-gradient">+24%</div>
          </div>
          <div className="w-px h-8 bg-axon-gray-200"></div>
          <div>
            <div className="text-xs text-axon-gray-500 mb-1">Deals extra/mes</div>
            <div className="text-lg font-bold text-axon-ink">+18</div>
          </div>
          <div className="w-px h-8 bg-axon-gray-200"></div>
          <div>
            <div className="text-xs text-axon-gray-500 mb-1">Ingreso adicional</div>
            <div className="text-lg font-bold text-emerald-700">+$1.24M</div>
          </div>
        </div>
      </div>

      {/* Margen por industria */}
      <div className="card p-5">
        <div className="mb-3">
          <h3 className="text-base font-bold text-axon-ink">Margen por industria</h3>
          <p className="text-xs text-axon-gray-500 mt-0.5">% promedio · Tu cartera</p>
        </div>

        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={margenPorIndustria}
            layout="vertical"
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <XAxis
              type="number"
              tick={{ fill: '#737373', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="industria"
              tick={{ fill: '#404040', fontSize: 11, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={90}
            />
            <Tooltip
              cursor={{ fill: '#fefbe9' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e5e5',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)',
              }}
              formatter={(value) => `${value}%`}
            />
            <Bar dataKey="margen" fill="#f4c828" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
