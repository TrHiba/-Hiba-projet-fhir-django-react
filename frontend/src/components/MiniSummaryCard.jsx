import { Activity, AlertTriangle, Stethoscope, Calendar, HeartPulse } from 'lucide-react'
import { getBundleEntries, getBundleTotal, calcAge, getPatientDOB } from '../services/fhirHelpers'

function StatBox({ icon: Icon, label, value, color = 'teal' }) {
  const colors = {
    teal: 'text-teal-400 bg-teal-500/10',
    amber: 'text-amber-400 bg-amber-500/10',
    sky: 'text-sky-400 bg-sky-500/10',
    rose: 'text-rose-400 bg-rose-500/10',
  }
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-4">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors[color]}`}>
        <Icon size={16} className={colors[color].split(' ')[0]} />
      </div>
      <div className="text-center">
        <p className="text-xl font-bold text-white leading-none">{value}</p>
        <p className="text-xs text-slate-500 mt-1">{label}</p>
      </div>
    </div>
  )
}

export default function MiniSummaryCard({ patient, summary }) {
  const age = calcAge(getPatientDOB(patient))
  const obsCount = getBundleTotal(summary?.observations) ?? getBundleEntries(summary?.observations).length
  const condCount = getBundleEntries(summary?.conditions).length
  const allergyCount = getBundleEntries(summary?.allergies).length
  const encCount = getBundleEntries(summary?.encounters).length

  return (
    <div className="card fade-in">
      <div className="flex flex-wrap divide-x divide-slate-800">
        <div className="flex-1 min-w-[100px]">
          <StatBox icon={HeartPulse} label="Âge" value={age !== null ? `${age} ans` : '—'} color="teal" />
        </div>
        <div className="flex-1 min-w-[100px]">
          <StatBox icon={Activity} label="Observations" value={obsCount} color="sky" />
        </div>
        <div className="flex-1 min-w-[100px]">
          <StatBox icon={Stethoscope} label="Pathologies" value={condCount} color="amber" />
        </div>
        <div className="flex-1 min-w-[100px]">
          <StatBox icon={AlertTriangle} label="Allergies" value={allergyCount} color="rose" />
        </div>
        <div className="flex-1 min-w-[100px]">
          <StatBox icon={Calendar} label="Visites" value={encCount} color="teal" />
        </div>
      </div>
    </div>
  )
}
