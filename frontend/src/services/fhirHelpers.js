// ── Patient helpers ──────────────────────────────────────
export function getPatientName(patient) {
  const name = patient?.name?.[0]
  if (!name) return 'Inconnu'
  const given = name.given?.join(' ') || ''
  return `${given} ${name.family || ''}`.trim() || name.text || 'Inconnu'
}

export function getPatientDOB(patient) {
  return patient?.birthDate || null
}

export function getPatientGender(patient) {
  const map = { male: 'Homme', female: 'Femme', other: 'Autre', unknown: 'Inconnu' }
  return map[patient?.gender] || patient?.gender || '—'
}

export function getPatientPhone(patient) {
  return patient?.telecom?.find((t) => t.system === 'phone')?.value || '—'
}

export function getPatientAddress(patient) {
  const a = patient?.address?.[0]
  if (!a) return '—'
  return [a.line?.join(', '), a.city, a.postalCode, a.country].filter(Boolean).join(', ')
}

export function getPatientIdentifiers(patient) {
  return (patient?.identifier || []).map((i) => ({
    system: i.system || '—',
    value: i.value || '—',
    type: i.type?.coding?.[0]?.code || i.type?.text || '—',
  }))
}

export function calcAge(dob) {
  if (!dob) return null
  const diff = Date.now() - new Date(dob).getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
}

// ── Observation helpers ──────────────────────────────────
export function parseObservation(obs) {
  const code =
    obs.code?.text ||
    obs.code?.coding?.[0]?.display ||
    obs.code?.coding?.[0]?.code ||
    'Observation'

  let value = '—'
  let unit = ''

  if (obs.valueQuantity) {
    value = obs.valueQuantity.value ?? '—'
    unit = obs.valueQuantity.unit || obs.valueQuantity.code || ''
  } else if (obs.valueCodeableConcept) {
    value = obs.valueCodeableConcept.text || obs.valueCodeableConcept.coding?.[0]?.display || '—'
  } else if (obs.valueString) {
    value = obs.valueString
  } else if (obs.component) {
    // Blood pressure etc.
    value = obs.component
      .map((c) => {
        const v = c.valueQuantity?.value ?? '?'
        const u = c.valueQuantity?.unit || ''
        const n = c.code?.text || c.code?.coding?.[0]?.display || ''
        return `${n}: ${v} ${u}`
      })
      .join(' / ')
  }

  const date = obs.effectiveDateTime || obs.issued || null
  const status = obs.status || '—'
  const category =
    obs.category?.[0]?.coding?.[0]?.display ||
    obs.category?.[0]?.text ||
    obs.category?.[0]?.coding?.[0]?.code ||
    ''

  return { id: obs.id, code, value, unit, date, status, category, raw: obs }
}

// ── Condition helpers ────────────────────────────────────
export function parseCondition(cond) {
  const name =
    cond.code?.text || cond.code?.coding?.[0]?.display || cond.code?.coding?.[0]?.code || '—'
  const onset = cond.onsetDateTime || cond.recordedDate || null
  const status =
    cond.clinicalStatus?.coding?.[0]?.code ||
    cond.clinicalStatus?.text ||
    '—'
  const severity =
    cond.severity?.text || cond.severity?.coding?.[0]?.display || null
  return { id: cond.id, name, onset, status, severity }
}

// ── Allergy helpers ──────────────────────────────────────
export function parseAllergy(allergy) {
  const substance =
    allergy.code?.text ||
    allergy.code?.coding?.[0]?.display ||
    allergy.substance?.text ||
    allergy.substance?.coding?.[0]?.display ||
    '—'
  const status = allergy.clinicalStatus?.coding?.[0]?.code || '—'
  const criticality = allergy.criticality || '—'
  const category = allergy.category?.join(', ') || '—'
  const reactions = (allergy.reaction || []).map((r) => ({
    manifestation: r.manifestation?.[0]?.text || r.manifestation?.[0]?.coding?.[0]?.display || '—',
    severity: r.severity || '—',
  }))
  return { id: allergy.id, substance, status, criticality, category, reactions }
}

// ── Encounter helpers ────────────────────────────────────
export function parseEncounter(enc) {
  const type =
    enc.type?.[0]?.text || enc.type?.[0]?.coding?.[0]?.display || enc.class?.display || '—'
  const status = enc.status || '—'
  const start = enc.period?.start || enc.meta?.lastUpdated || null
  const end = enc.period?.end || null
  const reason =
    enc.reasonCode?.[0]?.text || enc.reasonCode?.[0]?.coding?.[0]?.display || null
  return { id: enc.id, type, status, start, end, reason }
}

// ── Bundle helpers ───────────────────────────────────────
export function getBundleEntries(bundle) {
  return (bundle?.entry || []).map((e) => e.resource).filter(Boolean)
}

export function getBundleTotal(bundle) {
  return bundle?.total ?? null
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}
