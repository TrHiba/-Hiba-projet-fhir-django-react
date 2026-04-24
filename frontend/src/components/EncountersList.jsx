import { useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { getBundleEntries, parseEncounter, formatDate } from '../services/fhirHelpers'

const STATUS_MAP = {
  finished: { label: 'Terminé', cls: 'bg-teal-500/10 text-teal-400' },
  arrived: { label: 'En cours', cls: 'bg-sky-500/10 text-sky-400' },
  cancelled: { label: 'Annulé', cls: 'bg-slate-700 text-slate-400' },
  'in-progress': { label: 'En cours', cls: 'bg-sky-500/10 text-sky-400' },
  planned: { label: 'Planifié', cls: 'bg-amber-500/10 text-amber-400' },
}

const PAGE_SIZE = 5

export default function EncountersList({ bundle }) {
  const [page, setPage] = useState(0)
  const encounters = getBundleEntries(bundle).map(parseEncounter)
  const pages = Math.ceil(encounters.length / PAGE_SIZE)
  const slice = encounters.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  return (
    <div className="card fade-in">
      <h3 className="font-semibold text-white flex items-center gap-2 mb-4">
        <Calendar size={16} className="text-sky-400" /> Visites / Consultations
        <span className="badge bg-slate-700 text-slate-300 ml-1">{encounters.length}</span>
      </h3>

      {encounters.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">Aucune visite enregistrée</p>
      ) : (
        <>
          <div className="space-y-2">
            {slice.map((e) => {
              const s = STATUS_MAP[e.status] || { label: e.status, cls: 'bg-slate-700 text-slate-400' }
              return (
                <div
                  key={e.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-slate-100 truncate">{e.type}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                      <span className="text-xs text-slate-500">{formatDate(e.start)}</span>
                      {e.end && <span className="text-xs text-slate-500">→ {formatDate(e.end)}</span>}
                      {e.reason && <span className="text-xs text-slate-500">· {e.reason}</span>}
                    </div>
                  </div>
                  <span className={`badge shrink-0 ${s.cls}`}>{s.label}</span>
                </div>
              )
            })}
          </div>

          {pages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800">
              <span className="text-xs text-slate-500">
                Page {page + 1} / {pages}
              </span>
              <div className="flex gap-2">
                <button className="btn-ghost py-1 px-2" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
                  <ChevronLeft size={14} />
                </button>
                <button className="btn-ghost py-1 px-2" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page === pages - 1}>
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
