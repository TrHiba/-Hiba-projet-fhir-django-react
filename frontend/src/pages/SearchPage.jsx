import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, User, Calendar, Hash, ChevronRight, AlertCircle } from 'lucide-react'
import { searchPatients } from '../services/fhirApi'
import { getPatientName, getPatientDOB, calcAge, formatDate, getBundleEntries } from '../services/fhirHelpers'
import Spinner from '../components/Spinner'

const SEARCH_TYPES = [
  { key: 'name', label: 'Nom', icon: User, placeholder: 'Ex: Smith, Johnson…' },
  { key: 'identifier', label: 'Identifiant', icon: Hash, placeholder: 'Ex: MRN-12345' },
  { key: 'birthdate', label: 'Date de naissance', icon: Calendar, placeholder: 'YYYY-MM-DD' },
]

export default function SearchPage() {
  const [type, setType] = useState('name')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const navigate = useNavigate()
  const COUNT = 10

  const active = SEARCH_TYPES.find((t) => t.key === type)

  async function doSearch(p = 1) {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    try {
      const params = { [type]: query.trim(), _count: COUNT, _offset: (p - 1) * COUNT }
      const data = await searchPatients(params)
      setResults(data)
      setPage(p)
    } catch (e) {
      setError(e?.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  const entries = getBundleEntries(results)
  const total = results?.total ?? entries.length
  const pages = Math.ceil(total / COUNT)

  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10 fade-in">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          Serveur FHIR public connecté
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">
          Dossier Patient <span className="text-teal-400">FHIR</span>
        </h1>
        <p className="text-slate-400 text-sm">
          Interrogez le serveur HAPI FHIR R4 pour accéder aux données cliniques
        </p>
      </div>

      {/* Search card */}
      <div className="card mb-6">
        {/* Type selector */}
        <div className="flex gap-1 mb-4 p-1 rounded-xl bg-slate-900 border border-slate-800">
          {SEARCH_TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => { setType(t.key); setQuery(''); setResults(null) }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all ${
                type === t.key
                  ? 'bg-teal-500 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <t.icon size={14} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type={type === 'birthdate' ? 'date' : 'text'}
              className="input-field pl-9"
              placeholder={active.placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && doSearch(1)}
            />
          </div>
          <button className="btn-primary" onClick={() => doSearch(1)} disabled={loading || !query.trim()}>
            {loading ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="animate-spin">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.2" />
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <Search size={16} />
            )}
            Rechercher
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 flex items-start gap-3 fade-in">
          <AlertCircle size={16} className="text-rose-400 mt-0.5 shrink-0" />
          <p className="text-sm text-rose-300">{error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && <Spinner label="Recherche en cours…" />}

      {/* Results */}
      {!loading && results && (
        <div className="fade-in">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-400">
              <span className="text-white font-medium">{total}</span> résultat{total !== 1 ? 's' : ''} trouvé{total !== 1 ? 's' : ''}
            </p>
            {pages > 1 && (
              <p className="text-xs text-slate-500">Page {page} / {pages}</p>
            )}
          </div>

          {entries.length === 0 ? (
            <div className="card text-center py-10 text-slate-500">
              <User size={32} className="mx-auto mb-3 opacity-30" />
              <p>Aucun patient trouvé pour cette recherche</p>
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((patient) => {
                const name = getPatientName(patient)
                const dob = getPatientDOB(patient)
                const age = calcAge(dob)
                return (
                  <button
                    key={patient.id}
                    onClick={() => navigate(`/patient/${patient.id}`)}
                    className="w-full card text-left hover:border-teal-500/50 hover:bg-slate-800/60 transition-all flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-700 flex items-center justify-center text-white font-bold shrink-0">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-100 truncate">{name}</p>
                      <div className="flex items-center gap-3 mt-0.5">
                        {dob && (
                          <span className="text-xs text-slate-500">
                            {formatDate(dob)}{age !== null ? ` · ${age} ans` : ''}
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-600">#{patient.id}</span>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-600 group-hover:text-teal-400 transition-colors shrink-0" />
                  </button>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-5">
              <button className="btn-ghost" onClick={() => doSearch(page - 1)} disabled={page <= 1}>
                Précédent
              </button>
              <span className="text-sm text-slate-400">{page} / {pages}</span>
              <button className="btn-ghost" onClick={() => doSearch(page + 1)} disabled={page >= pages}>
                Suivant
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
