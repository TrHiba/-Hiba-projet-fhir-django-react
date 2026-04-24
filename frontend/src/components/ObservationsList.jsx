import { useState } from 'react'
import { Activity, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { getBundleEntries, parseObservation, formatDate } from '../services/fhirHelpers'

const STATUS_COLOR = {
  final: 'bg-teal-500/10 text-teal-400',
  preliminary: 'bg-amber-500/10 text-amber-400',
  amended: 'bg-sky-500/10 text-sky-400',
  default: 'bg-slate-700 text-slate-400',
}

function ObsChart({ observations }) {
  // Try to find numeric observations for chart
  const numeric = observations.filter((o) => typeof o.value === 'number').slice(0, 20).reverse()
  if (numeric.length < 2) return null

  const data = numeric.map((o) => ({
    date: o.date ? new Date(o.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }) : '?',
    value: o.value,
    name: o.code,
  }))

  return (
    <div className="mb-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
        <TrendingUp size={12} /> Évolution — {numeric[0]?.code}
      </p>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} />
          <YAxis tick={{ fill: '#64748b', fontSize: 10 }} width={40} />
          <Tooltip
            contentStyle={{ background: '#1a2235', border: '1px solid #1e293b', borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: '#94a3b8' }}
            itemStyle={{ color: '#14b8a6' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#14b8a6"
            strokeWidth={2}
            dot={{ fill: '#14b8a6', r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

const PAGE_SIZE = 8

export default function ObservationsList({ bundle }) {
  const [page, setPage] = useState(0)
  const entries = getBundleEntries(bundle).map(parseObservation)
  const total = entries.length
  const pages = Math.ceil(total / PAGE_SIZE)
  const slice = entries.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  return (
    <div className="card fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Activity size={16} className="text-teal-400" /> Observations
          <span className="badge bg-slate-700 text-slate-300 ml-1">{total}</span>
        </h3>
      </div>

      <ObsChart observations={entries} />

      {total === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">Aucune observation</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-left">
                  <th className="pb-2 text-xs text-slate-500 font-medium">Code / Type</th>
                  <th className="pb-2 text-xs text-slate-500 font-medium">Valeur</th>
                  <th className="pb-2 text-xs text-slate-500 font-medium">Date</th>
                  <th className="pb-2 text-xs text-slate-500 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {slice.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-2.5 pr-4">
                      <p className="font-medium text-slate-100">{o.code}</p>
                      {o.category && <p className="text-xs text-slate-500">{o.category}</p>}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className="font-mono text-teal-300">{String(o.value)}</span>
                      {o.unit && <span className="text-slate-500 ml-1 text-xs">{o.unit}</span>}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-400 text-xs whitespace-nowrap">
                      {formatDate(o.date)}
                    </td>
                    <td className="py-2.5">
                      <span className={`badge ${STATUS_COLOR[o.status] || STATUS_COLOR.default}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800">
              <span className="text-xs text-slate-500">
                Page {page + 1} / {pages}
              </span>
              <div className="flex gap-2">
                <button
                  className="btn-ghost py-1 px-2"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  className="btn-ghost py-1 px-2"
                  onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
                  disabled={page === pages - 1}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
