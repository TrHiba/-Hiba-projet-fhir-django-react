import { AlertTriangle } from 'lucide-react'
import { getBundleEntries, parseAllergy } from '../services/fhirHelpers'

const CRITICALITY = {
  high: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  low: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'unable-to-assess': 'bg-slate-700 text-slate-400 border-slate-600',
}

export default function AllergiesList({ bundle }) {
  const allergies = getBundleEntries(bundle).map(parseAllergy)

  return (
    <div className="card fade-in">
      <h3 className="font-semibold text-white flex items-center gap-2 mb-4">
        <AlertTriangle size={16} className="text-rose-400" /> Allergies & Intolérances
        <span className="badge bg-slate-700 text-slate-300 ml-1">{allergies.length}</span>
      </h3>

      {allergies.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">Aucune allergie enregistrée</p>
      ) : (
        <div className="space-y-2">
          {allergies.map((a) => {
            const critCls = CRITICALITY[a.criticality] || CRITICALITY['unable-to-assess']
            return (
              <div
                key={a.id}
                className={`rounded-xl border bg-slate-900/40 p-3 ${critCls}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-slate-100">{a.substance}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <span className="text-xs text-slate-500">Catégorie: {a.category}</span>
                      <span className="text-xs text-slate-500">Statut: {a.status}</span>
                    </div>
                  </div>
                  <span className={`badge border ${critCls} shrink-0`}>{a.criticality}</span>
                </div>

                {a.reactions.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-800">
                    <p className="text-xs text-slate-500 mb-1">Réactions :</p>
                    <div className="flex flex-wrap gap-1">
                      {a.reactions.map((r, i) => (
                        <span key={i} className="badge bg-slate-800 text-slate-300 border border-slate-700">
                          {r.manifestation}
                          {r.severity !== '—' && <span className="text-slate-500"> · {r.severity}</span>}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
