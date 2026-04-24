import { Stethoscope } from 'lucide-react'
import { getBundleEntries, parseCondition, formatDate } from '../services/fhirHelpers'

const STATUS_MAP = {
  active: { label: 'Actif', cls: 'bg-rose-500/10 text-rose-400' },
  inactive: { label: 'Inactif', cls: 'bg-slate-700 text-slate-400' },
  resolved: { label: 'Résolu', cls: 'bg-teal-500/10 text-teal-400' },
  recurrence: { label: 'Récidive', cls: 'bg-amber-500/10 text-amber-400' },
}

export default function ConditionsList({ bundle }) {
  const conditions = getBundleEntries(bundle).map(parseCondition)

  return (
    <div className="card fade-in">
      <h3 className="font-semibold text-white flex items-center gap-2 mb-4">
        <Stethoscope size={16} className="text-amber-400" /> Conditions / Pathologies
        <span className="badge bg-slate-700 text-slate-300 ml-1">{conditions.length}</span>
      </h3>

      {conditions.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">Aucune condition enregistrée</p>
      ) : (
        <div className="space-y-2">
          {conditions.map((c) => {
            const s = STATUS_MAP[c.status] || { label: c.status, cls: 'bg-slate-700 text-slate-400' }
            return (
              <div
                key={c.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/40 p-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-slate-100 truncate">{c.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">{formatDate(c.onset)}</span>
                    {c.severity && (
                      <span className="text-xs text-slate-500">· {c.severity}</span>
                    )}
                  </div>
                </div>
                <span className={`badge shrink-0 ${s.cls}`}>{s.label}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
