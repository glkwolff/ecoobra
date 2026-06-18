import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { evolucaoMensal } from '../data/impacto'

const GREEN_BAR = '#15803d'
const GREEN_LINE = '#22c55e'

const fmtKg = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v))

export default function EvolucaoChart() {
  return (
    <div className="w-full h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={evolucaoMensal} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f1" vertical={false} />
          <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
          <YAxis
            yAxisId="left"
            tickFormatter={fmtKg}
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            formatter={(value: number, name) =>
              name === 'Kg reaproveitados'
                ? [`${value.toLocaleString('pt-BR')} kg`, name]
                : [value.toLocaleString('pt-BR'), name]
            }
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} iconType="plainline" />
          <Bar
            yAxisId="left"
            dataKey="kg"
            name="Kg reaproveitados"
            fill={GREEN_BAR}
            radius={[4, 4, 0, 0]}
            barSize={28}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="retiradas"
            name="Retiradas concluídas"
            stroke={GREEN_LINE}
            strokeWidth={2}
            dot={{ r: 4, fill: '#fff', stroke: GREEN_LINE, strokeWidth: 2 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
