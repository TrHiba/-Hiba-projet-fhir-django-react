import { User, Calendar, Phone, MapPin, Hash, HeartPulse } from 'lucide-react'
import {
  getPatientName, getPatientDOB, getPatientGender,
  getPatientPhone, getPatientAddress, getPatientIdentifiers, calcAge, formatDate
} from '../services/fhirHelpers'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 w-7 h-7 rounded-lg bg-teal-500/10 flex items-center justify-center shrink-0">
        <Icon size={14} className="text-teal-400" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
        <p className="text-sm text-slate-100 break-words">{value}</p>
      </div>
    </div>
  )
}

export default function PatientProfile({ patient }) {
  const name = getPatientName(patient)
  const dob = getPatientDOB(patient)
  const age = calcAge(dob)
  const identifiers = getPatientIdentifiers(patient)

  return (
    <div className="card fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-5 pb-4 border-b border-slate-800">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-bold shrink-0">
          {name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="badge bg-teal-500/10 text-teal-400">{getPatientGender(patient)}</span>
            {age !== null && (
              <span className="badge bg-slate-700 text-slate-300">{age} ans</span>
            )}
            <span className="font-mono text-xs text-slate-600">#{patient.id}</span>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InfoRow icon={Calendar} label="Date de naissance" value={formatDate(dob)} />
        <InfoRow icon={HeartPulse} label="Sexe" value={getPatientGender(patient)} />
        <InfoRow icon={Phone} label="Téléphone" value={getPatientPhone(patient)} />
        <InfoRow icon={MapPin} label="Adresse" value={getPatientAddress(patient)} />
      </div>

      {/* Identifiers */}
      {identifiers.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
            <Hash size={12} /> Identifiants
          </p>
          <div className="flex flex-wrap gap-2">
            {identifiers.map((id, i) => (
              <div key={i} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs">
                <span className="text-slate-500">{id.type} </span>
                <span className="font-mono text-teal-400">{id.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
