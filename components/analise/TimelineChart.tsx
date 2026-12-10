'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { ValueType } from 'recharts/types/component/DefaultTooltipContent'
import type { PontoTimeline } from '@/lib/engine/mes'
import { formatCurrency, formatarMesAbreviado } from '@/lib/engine'

export function TimelineChart({ timeline }: { timeline: PontoTimeline[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={timeline.map(p => ({
          mes: formatarMesAbreviado(p.mes),
          Parcelas: p.parcelas,
          'Fixos com prazo': p.fixosComPrazo,
          'Fixos recorrentes': p.fixosRecorrentes,
        }))}
        margin={{ top: 5, right: 8, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#ece4db" vertical={false} />
        <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={{ stroke: '#ece4db' }} tickLine={false} />
        <YAxis
          tick={{ fontSize: 12, fill: '#6b7280' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => formatCurrency(v).replace('R$', '').replace(/,\d{2}$/, '').trim()}
          width={56}
        />
        <Tooltip
          formatter={(value: ValueType | undefined) => formatCurrency(Number(Array.isArray(value) ? value[0] : (value ?? 0)))}
          contentStyle={{ borderRadius: 12, borderColor: '#ece4db', fontSize: 13 }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="Fixos recorrentes" stackId="a" fill="#d7cfc7" />
        <Bar dataKey="Fixos com prazo" stackId="a" fill="#a5bfa5" />
        <Bar dataKey="Parcelas" stackId="a" fill="#38a3a5" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
