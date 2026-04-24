import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { usePatientSummary } from '../hooks/usePatient'
import Spinner from '../components/Spinner'
import MiniSummaryCard from '../components/MiniSummaryCard'
import PatientProfile from '../components/PatientProfile'
import ObservationsList from '../components/ObservationsList'
import ConditionsList from '../components/ConditionsList'
import AllergiesList from '../components/AllergiesList'
import EncountersList from '../components/EncountersList'

export default function PatientPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error } = usePatientSummary(id)

  if (loading) return <Spinner size={32} label="Chargement du dossier patient…" />

  if (error) {
    return (
      <div className="max-w-lg mx-auto mt-16 card text-center fade-in">
        <p className="text-rose-400 font-medium mb-2">Erreur de chargement</p>
        <p className="text-sm text-slate-500 mb-5">{error}</p>
        <div className="flex gap-3 justify-center">
          <button className="btn-ghost" onClick={() => navigate(-1)}>
            <ArrowLeft size={14} /> Retour
          </button>
          <button className="btn-primary" onClick={() => window.location.reload()}>
            <RefreshCw size={14} /> Réessayer
          </button>
        </div>
      </div>
    )
  }

  if (!data) return null

  const { patient, observations, conditions, allergies, encounters } = data

  return (
    <div className="space-y-5 fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="btn-ghost w-fit">
        <ArrowLeft size={14} /> Retour à la recherche
      </button>

      {/* Mini summary stats */}
      <MiniSummaryCard patient={patient} summary={data} />

      {/* 2-column layout on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: Patient info */}
        <div className="lg:col-span-1 space-y-5">
          <PatientProfile patient={patient} />
          <AllergiesList bundle={allergies} />
          <ConditionsList bundle={conditions} />
        </div>

        {/* Right: Clinical data */}
        <div className="lg:col-span-2 space-y-5">
          <ObservationsList bundle={observations} />
          <EncountersList bundle={encounters} />
        </div>
      </div>
    </div>
  )
}
